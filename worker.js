const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...CORS_HEADERS,
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

async function hmac(keyBytes, message) {
  const key = await crypto.subtle.importKey(
    "raw",
    keyBytes,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  return new Uint8Array(await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(message)
  ));
}

function toHex(bytes) {
  return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
}

async function verifyTelegramInitData(initData, botToken) {
  if (typeof initData !== "string" || !botToken) return null;

  const params = new URLSearchParams(initData);
  const receivedHash = params.get("hash");
  if (!receivedHash) return null;

  const authDate = Number(params.get("auth_date"));
  const now = Math.floor(Date.now() / 1000);

  // Reject expired or future-dated Telegram launch data.
  if (!Number.isFinite(authDate) || now - authDate > 86400 || authDate > now + 60) {
    return null;
  }

  const checkString = Array.from(params.entries())
    .filter(([key]) => key !== "hash")
    .sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");

  const secretKey = await hmac(
    new TextEncoder().encode("WebAppData"),
    botToken
  );

  const calculatedHash = toHex(await hmac(secretKey, checkString));

  if (calculatedHash.length !== receivedHash.length) return null;

  let diff = 0;
  for (let i = 0; i < calculatedHash.length; i++) {
    diff |= calculatedHash.charCodeAt(i) ^ receivedHash.charCodeAt(i);
  }
  if (diff !== 0) return null;

  try {
    const user = JSON.parse(params.get("user") || "null");
    return user && user.id != null ? user : null;
  } catch {
    return null;
  }
}

async function getTelegramPhotoFileId(userId, botToken) {
  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/getUserProfilePhotos?user_id=${encodeURIComponent(userId)}&limit=1`
    );
    if (!response.ok) return null;
    const data = await response.json();
    if (!data.ok || !data.result?.photos?.length) return null;

    const sizes = data.result.photos[0];
    return sizes[sizes.length - 1]?.file_id || null;
  } catch {
    return null;
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (url.pathname === "/api/health" && request.method === "GET") {
      return json({ ok: true, service: "sapsan-leaderboard" });
    }

    if (url.pathname === "/api/online" && request.method === "GET") {
      try {
        const cutoff = Math.floor(Date.now() / 1000) - 120;
        await env.DB.prepare("DELETE FROM online_players WHERE last_seen < ?").bind(cutoff).run();
        const row = await env.DB.prepare("SELECT COUNT(*) AS count FROM online_players WHERE last_seen >= ?").bind(cutoff).first();
        return json({ online: Number(row?.count) || 0 });
      } catch {
        return json({ error: "Online counter is not initialized" }, 500);
      }
    }

    if (url.pathname === "/api/presence" && request.method === "POST") {
      try {
        const body = await request.json();
        const user = await verifyTelegramInitData(body?.initData, env.BOT_TOKEN);
        if (!user) return json({ error: "Invalid Telegram data" }, 403);
        const now = Math.floor(Date.now() / 1000);
        await env.DB.prepare(
          `INSERT INTO online_players (user_id, last_seen) VALUES (?, ?)
           ON CONFLICT(user_id) DO UPDATE SET last_seen = excluded.last_seen`
        ).bind(String(user.id), now).run();
        return json({ ok: true });
      } catch {
        return json({ error: "Could not update presence" }, 500);
      }
    }

    if (url.pathname === "/api/top" && request.method === "GET") {
      try {
        const result = await env.DB.prepare(
          `SELECT user_id, name, username, photo, score
           FROM leaderboard
           ORDER BY score DESC, updated_at ASC
           LIMIT 100`
        ).all();

        return json((result.results || []).map(player => ({
          id: String(player.user_id),
          name: player.name || "Игрок",
          username: player.username || null,
          photo: player.photo
            ? `${url.origin}/api/avatar/${encodeURIComponent(player.user_id)}`
            : null,
          score: Number(player.score) || 0
        })));
      } catch {
        return json({ error: "Database query failed" }, 500);
      }
    }

    if (url.pathname.startsWith("/api/avatar/") && request.method === "GET") {
      try {
        if (!env.BOT_TOKEN) {
          return new Response("Avatar service is not configured", {
            status: 503,
            headers: CORS_HEADERS
          });
        }

        const userId = decodeURIComponent(url.pathname.slice("/api/avatar/".length));
        const player = await env.DB.prepare(
          "SELECT photo FROM leaderboard WHERE user_id = ?"
        ).bind(userId).first();

        if (!player?.photo) {
          return new Response("Avatar not found", { status: 404, headers: CORS_HEADERS });
        }

        const fileInfoResponse = await fetch(
          `https://api.telegram.org/bot${env.BOT_TOKEN}/getFile?file_id=${encodeURIComponent(player.photo)}`
        );
        if (!fileInfoResponse.ok) {
          return new Response("Telegram file lookup failed", { status: 502, headers: CORS_HEADERS });
        }

        const fileInfo = await fileInfoResponse.json();
        if (!fileInfo.ok || !fileInfo.result?.file_path) {
          return new Response("Telegram avatar unavailable", { status: 404, headers: CORS_HEADERS });
        }

        const imageResponse = await fetch(
          `https://api.telegram.org/file/bot${env.BOT_TOKEN}/${fileInfo.result.file_path}`
        );
        if (!imageResponse.ok) {
          return new Response("Telegram image download failed", { status: 502, headers: CORS_HEADERS });
        }

        return new Response(imageResponse.body, {
          headers: {
            ...CORS_HEADERS,
            "Content-Type": imageResponse.headers.get("Content-Type") || "image/jpeg",
            "Cache-Control": "public, max-age=3600"
          }
        });
      } catch {
        return new Response("Avatar request failed", { status: 500, headers: CORS_HEADERS });
      }
    }

    if (url.pathname === "/api/score" && request.method === "POST") {
      try {
        const body = await request.json();
        const user = await verifyTelegramInitData(body?.initData, env.BOT_TOKEN);
        const score = Number(body?.score);

        if (!user || !Number.isSafeInteger(score) || score < 0 || score > 1000000000) {
          return json({ error: "Invalid Telegram data or score" }, 403);
        }

        const name = [user.first_name, user.last_name].filter(Boolean).join(" ") || "Игрок";
        const username = user.username || null;
        const photo = await getTelegramPhotoFileId(user.id, env.BOT_TOKEN);
        const updatedAt = new Date().toISOString();

        await env.DB.prepare(
          `INSERT INTO leaderboard (user_id, name, username, photo, score, updated_at)
           VALUES (?, ?, ?, ?, ?, ?)
           ON CONFLICT(user_id) DO UPDATE SET
             name = excluded.name,
             username = excluded.username,
             photo = COALESCE(excluded.photo, leaderboard.photo),
             score = MAX(leaderboard.score, excluded.score),
             updated_at = CASE
               WHEN excluded.score > leaderboard.score THEN excluded.updated_at
               ELSE leaderboard.updated_at
             END`
        ).bind(
          String(user.id),
          name,
          username,
          photo,
          score,
          updatedAt
        ).run();

        return json({ ok: true, score });
      } catch {
        return json({ error: "Could not save score" }, 500);
      }
    }

    return json({ error: "Not found" }, 404);
  }
};
