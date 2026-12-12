<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>Сапсан: Безумие Свинок</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <script src="https://sad.adsgram.ai/js/sad.min.js"></script>
  <style>
    * {
      box-sizing: border-box;
      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;
      touch-action: manipulation;
      margin: 0;
      padding: 0;
    }
    body {
      background-color: #0b0914;
      color: #f8fafc;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      display: flex;
      flex-direction: column;
      height: 100vh;
      height: 100dvh;
      overflow: hidden;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      background: rgba(15, 23, 42, 0.95);
      border-bottom: 1px solid rgba(148, 163, 184, 0.2);
      z-index: 10;
    }
    .stats-group {
      display: flex;
      gap: 10px;
      align-items: center;
    }
    .stat-box {
      display: flex;
      flex-direction: column;
    }
    .stat-label {
      font-size: 9px;
      text-transform: uppercase;
      color: #94a3b8;
      letter-spacing: 0.5px;
    }
    .stat-val {
      font-size: 13px;
      font-weight: 800;
      font-variant-numeric: tabular-nums;
      color: #38bdf8;
    }
    .stat-val.gold { color: #facc15; }
    .stat-val.pigs { color: #f472b6; }
    .top-btns {
      display: flex;
      gap: 6px;
    }
    .icon-btn {
      background: rgba(30, 41, 59, 0.9);
      border: 1px solid rgba(148, 163, 184, 0.3);
      color: #fff;
      border-radius: 8px;
      padding: 6px 8px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
    }
    .icon-btn:active {
      transform: scale(0.95);
    }
    .canvas-wrap {
      position: relative;
      flex: 1;
      width: 100%;
      overflow: hidden;
    }
    canvas {
      display: block;
      width: 100%;
      height: 100%;
    }
    .loc-banner {
      position: absolute;
      top: 12px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(15, 23, 42, 0.8);
      border: 1px solid rgba(56, 189, 248, 0.4);
      padding: 4px 14px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 700;
      color: #e2e8f0;
      pointer-events: none;
      white-space: nowrap;
      backdrop-filter: blur(4px);
    }
    .controls {
      background: #0f172a;
      border-top: 1px solid rgba(148, 163, 184, 0.2);
      padding: 10px 12px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      z-index: 10;
    }
    .sliders-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    .slider-box {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .slider-head {
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: #cbd5e1;
      font-weight: 600;
    }
    input[type="range"] {
      width: 100%;
      accent-color: #38bdf8;
      height: 6px;
      border-radius: 4px;
      background: #1e293b;
    }
    .actions-row {
      display: grid;
      grid-template-columns: 1.2fr 1.2fr 1fr;
      gap: 8px;
    }
    .action-btn {
      border: none;
      border-radius: 12px;
      padding: 12px 6px;
      font-size: 13px;
      font-weight: 800;
      color: #fff;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      transition: transform 0.08s, filter 0.15s;
    }
    .action-btn:active:not(:disabled) {
      transform: scale(0.95);
    }
    .btn-duck {
      background: linear-gradient(135deg, #ec4899, #be185d);
      box-shadow: 0 4px 12px rgba(236, 72, 153, 0.35);
    }
    .btn-duck.active {
      background: linear-gradient(135deg, #f43f5e, #881337);
      transform: scale(0.96);
    }
    .btn-grip {
      background: linear-gradient(135deg, #0ea5e9, #0369a1);
      box-shadow: 0 4px 12px rgba(14, 165, 233, 0.35);
    }
    .btn-grip.active {
      background: linear-gradient(135deg, #38bdf8, #1d4ed8);
      transform: scale(0.96);
    }
    .btn-slow {
      background: linear-gradient(135deg, #8b5cf6, #5b21b6);
      box-shadow: 0 4px 12px rgba(139, 92, 246, 0.35);
    }
    .btn-slow:disabled {
      background: #334155;
      color: #94a3b8;
      box-shadow: none;
      cursor: not-allowed;
    }
    .sub-hint {
      font-size: 9px;
      font-weight: 600;
      opacity: 0.85;
    }
    .boost-row {
      display: flex;
      gap: 6px;
    }
    .btn-boost {
      flex: 1;
      background: linear-gradient(90deg, #f59e0b, #ea580c);
      border: none;
      border-radius: 10px;
      padding: 8px 6px;
      color: #fff;
      font-weight: 800;
      font-size: 11px;
      cursor: pointer;
    }
    .btn-boost:active { transform: scale(0.98); }
    .btn-share {
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      border: none;
      border-radius: 10px;
      padding: 8px 10px;
      color: #fff;
      font-weight: 800;
      font-size: 11px;
      cursor: pointer;
      white-space: nowrap;
    }
    .btn-share:active { transform: scale(0.96); }
    .btn-restart {
      background: #1e293b;
      border: 1px solid #475569;
      border-radius: 10px;
      padding: 8px 10px;
      color: #e2e8f0;
      font-weight: 700;
      font-size: 11px;
      cursor: pointer;
      white-space: nowrap;
    }
    .actions-row { grid-template-columns: repeat(4, 1fr); gap: 5px; }
    .action-btn { font-size: 11px; touch-action: none; }
    .btn-jump { background: #15803d; }
    .screen { position: fixed; inset: 0; z-index: 20; background: rgba(11,9,20,.96); display: none; flex-direction: column; align-items: center; gap: 10px; padding: 24px 16px; overflow-y: auto; text-align: center; }
    .screen.show { display: flex; }
    .screen > :first-child { margin-top: auto; }
    .screen > :last-child { margin-bottom: auto; }
    .screen h1 { font-size: 30px; color: #f472b6; }
    .screen button { width: 100%; max-width: 320px; flex-shrink: 0; padding: 13px; border: 1px solid #475569; border-radius: 12px; background: #1e293b; color: #fff; font-weight: 800; font-size: 14px; }
    .screen button.main { background: #be185d; border-color: #f472b6; }
    .screen button:disabled { opacity: .45; }
    /* Цвет всей кнопки по редкости скина */
    .screen button.rarity-rare { background:linear-gradient(110deg,#14532d,#166534); border:1px solid #4ade80; box-shadow:inset 0 0 18px rgba(74,222,128,.13); }
    .screen button.rarity-unusual { background:linear-gradient(110deg,#075985,#0369a1); border:1px solid #38bdf8; box-shadow:inset 0 0 18px rgba(56,189,248,.13); }
    .screen button.rarity-epic { background:linear-gradient(110deg,#581c87,#7e22ce); border:1px solid #c084fc; box-shadow:inset 0 0 18px rgba(192,132,252,.15); }
    .screen button.rarity-legendary { background:linear-gradient(110deg,#9a3412,#c2410c); border:1px solid #fb923c; box-shadow:inset 0 0 18px rgba(251,146,60,.15); }
    .screen button.rarity-super { background:linear-gradient(110deg,#854d0e,#a16207); border:1px solid #facc15; color:#fff7cc; box-shadow:inset 0 0 18px rgba(250,204,21,.18),0 0 10px rgba(250,204,21,.12); }
    .screen button[class*="rarity-"]:active:not(:disabled) { filter:brightness(1.2); transform:scale(.985); }
    .lb-list { width: 100%; max-width: 360px; display: flex; flex-direction: column; gap: 6px; flex-shrink: 0; }
    .lb-row { display: flex; align-items: center; gap: 10px; padding: 7px 10px; background: #1e293b; border: 1px solid #334155; border-radius: 12px; text-align: left; }
    .lb-row.me { border-color: #f472b6; background: #3b1230; }
    .lb-rank { width: 26px; font-weight: 800; color: #94a3b8; text-align: center; flex-shrink: 0; }
    .lb-av { position: relative; width: 38px; height: 38px; border-radius: 50%; overflow: hidden; flex-shrink: 0; background: linear-gradient(135deg, #ec4899, #8b5cf6); display: flex; align-items: center; justify-content: center; font-weight: 800; }
    .lb-av img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .lb-name { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    .lb-name b { font-size: 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .lb-name small { font-size: 11px; color: #94a3b8; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .skin-preview { display:inline-flex; width:30px; height:30px; align-items:center; justify-content:center; font-size:22px; vertical-align:middle; margin-right:5px; filter: drop-shadow(0 0 5px rgba(255,255,255,.25)); }
    .lb-score { font-weight: 800; color: #facc15; font-variant-numeric: tabular-nums; font-size: 13px; }

    .lb-rainbow {
      background: linear-gradient(90deg, #ff3b30, #ff9500, #ffcc00, #34c759, #00c7be, #0a84ff, #bf5af2, #ff3b30);
      background-size: 300% 100%;
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent !important;
      animation: lbRainbow 3s linear infinite;
      font-weight: 900;
      filter: drop-shadow(0 0 5px rgba(180, 90, 255, .28));
    }
    @keyframes lbRainbow { to { background-position: 300% 0; } }
  </style>
</head>
<body>

  <div class="header">
    <div class="stats-group">
      <div class="stat-box">
        <span class="stat-label">Дистанция</span>
        <span class="stat-val" id="distVal">0 км</span>
      </div>
      <div class="stat-box">
        <span class="stat-label">Рекорд</span>
        <span class="stat-val gold" id="bestVal">0 км</span>
      </div>
      <div class="stat-box">
        <span class="stat-label">Свинки</span>
        <span class="stat-val pigs" id="pigsVal">10 / 10</span>
      </div>
    </div>
    <div class="top-btns">
      <button class="icon-btn" id="topBtn">🏆</button>
      <button class="icon-btn" id="menuBtn">☰ 🪙 0</button>
      <button class="icon-btn" id="soundBtn">🔊</button>
    </div>
  </div>

  <div class="canvas-wrap">
    <div class="loc-banner" id="locBanner">Ур. 1 • Ночной мегаполис</div>
    <canvas id="gameCanvas"></canvas>
  </div>

  <div class="controls">
    <div class="actions-row">
      <button class="action-btn btn-duck" id="duckBtn">
        <span>🦆 ПРИГНУТЬСЯ</span>
        <span class="sub-hint">Удерживай (Пробел)</span>
      </button>
      <button class="action-btn btn-grip" id="gripBtn">
        <span>✊ ДЕРЖАТЬСЯ!</span>
        <span class="sub-hint">Усиливает хватку</span>
      </button>
      <button class="action-btn btn-jump" id="jumpBtn">
        <span>⬆ ПРЫЖОК</span>
        <span class="sub-hint">Стрелка вверх</span>
      </button>
      <button class="action-btn btn-slow" id="slowBtn">
        <span>⏳ СЛОУ-МО</span>
        <span class="sub-hint" id="slowHint">Готово</span>
      </button>
    </div>

    <div class="boost-row">
      <button class="btn-boost" id="boostBtn">⚡ УСКОРЕНИЕ</button>
      <button class="btn-share" id="shareBtn">📤 В ЧАТ</button>
      <button class="btn-restart" id="restartBtn">↻ Заново</button>
    </div>
  </div>

<div class="screen" id="screen"></div>

<script>
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg) {
    tg.ready();
    tg.expand();
    if (tg.setHeaderColor) tg.setHeaderColor('#0f172a');
    if (tg.setBackgroundColor) tg.setBackgroundColor('#0b0914');
  }

  function haptic(type) {
    if (!tg || !tg.HapticFeedback) return;
    if (type === 'light') tg.HapticFeedback.impactOccurred('light');
    else if (type === 'medium') tg.HapticFeedback.impactOccurred('medium');
    else if (type === 'heavy') tg.HapticFeedback.impactOccurred('heavy');
    else if (type === 'success') tg.HapticFeedback.notificationOccurred('success');
    else if (type === 'error') tg.HapticFeedback.notificationOccurred('error');
  }

  let soundEnabled = true;
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
  }

  function playTone(freq, type, duration, vol = 0.15, slideFreq = null) {
    if (!soundEnabled) return;
    initAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    if (slideFreq) {
      osc.frequency.exponentialRampToValueAtTime(slideFreq, audioCtx.currentTime + duration);
    }
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }

  const sfx = {
    golda: () => {
      playTone(520, 'sawtooth', 0.14, 0.14, 340);
      setTimeout(() => playTone(380, 'square', 0.22, 0.12, 180), 90);
    },
    bonus: () => {
      playTone(660, 'sine', 0.1, 0.15);
      setTimeout(() => playTone(990, 'sine', 0.18, 0.15), 80);
    },
    boost: () => playTone(140, 'sawtooth', 0.55, 0.18, 680),
    slowmo: () => playTone(700, 'sine', 0.6, 0.16, 160),
    duck: () => playTone(260, 'triangle', 0.08, 0.1, 160)
  };

  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  let W = 800, H = 450;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    W = canvas.width = rect.width;
    H = canvas.height = rect.height;
  }
  window.addEventListener('resize', resize);
  resize();

  const LOCATIONS = [
    { name: 'Ночной мегаполис', sky1: '#120d24', sky2: '#281d45', city: '#1c1433', accent: '#38bdf8', ground: '#141622' },
    { name: 'Киберпанк-неон', sky1: '#091426', sky2: '#162c46', city: '#0f2238', accent: '#00f5d4', ground: '#0b1320' },
    { name: 'Огненная пустошь', sky1: '#240b0b', sky2: '#4a1812', city: '#33100c', accent: '#fb923c', ground: '#1c0c0a' },
    { name: 'Космический тоннель', sky1: '#050510', sky2: '#140c2e', city: '#0d0821', accent: '#c084fc', ground: '#090917' }
  ];

  const SKINS = [
    { id: 'classic', label: 'Обычный' },
    { id: 'cyber', label: 'Кибер-очки' },
    { id: 'crown', label: 'Корона' },
    { id: 'astro', label: 'Космонавт' },
    { id: 'ninja', label: 'Ниндзя' },
    { id: 'pirate', label: 'Пират' },
    { id: 'headphones', label: 'Диджей' },
    { id: 'cat', label: 'Кошка 🐱' },
    { id: 'pug', label: 'Мопс 🐶' },
    { id: 'arctic', label: 'Арктический 🧊' },
    { id: 'dj_frost', label: 'DJ Холод ❄️' },
    { id: 'samurai', label: 'Самурай ⚔️' },
    { id: 'street', label: 'Уличный стиль 🧢' }
  ];
  let save = { coins: 0, owned: ['classic'], skin: 'classic', grip: 0, dmg: 0, hp: 0, trainOwned: ['sapsan'], trainSkin: 'sapsan', freeSpinAt: 0, adShieldReady: false };
  try { Object.assign(save, JSON.parse(localStorage.getItem('sapsan_save') || '{}')); } catch (e) {}
  save.owned = Array.isArray(save.owned) ? save.owned : ['classic'];
  save.trainOwned = Array.isArray(save.trainOwned) ? save.trainOwned : ['sapsan'];
  save.trainSkin = save.trainSkin || 'sapsan';
  save.freeSpinAt = Number(save.freeSpinAt) || 0;
  save.adShieldReady = save.adShieldReady === true;
  save.pity = Number(save.pity) || 0;
  save.streak = Number(save.streak) || 0;
  save.lastLogin = typeof save.lastLogin === 'string' ? save.lastLogin : '';
  save.newItems = Array.isArray(save.newItems) ? save.newItems : [];
  save.carOwned = Array.isArray(save.carOwned) ? save.carOwned : ['car_red'];
  if (!save.carOwned.includes('car_red')) save.carOwned.push('car_red');
  save.carSkin = save.carSkin || 'car_red';
  save.stats = (save.stats && typeof save.stats === 'object') ? save.stats : {};
  save.ach = (save.ach && typeof save.ach === 'object') ? save.ach : {};
  save.quests = (save.quests && typeof save.quests === 'object') ? save.quests : null;
  ['grip','dmg','hp','luck','boostlvl'].forEach(function(k) { save[k] = Number(save[k]) || 0; });
  function persist() {
    try { localStorage.setItem('sapsan_save', JSON.stringify(save)); } catch (e) {}
    document.getElementById('menuBtn').textContent = '☰ 🪙 ' + save.coins;
  }
  let skinIdx = Math.max(0, SKINS.findIndex(k => k.id === save.skin));

  // Экономика и баланс — менять здесь
  // Экономика за дистанцию: чем дальше, тем дороже каждый отрезок
  const TRAIN_STEP_KM = 10000, TRAIN_BASE = 5, TRAIN_GROW_KM = 250000, TRAIN_GROW = 1, TRAIN_MAX = 10;
  const BIG_STEP_KM = 500000, BIG_BONUS = 50;
  const CAR_STEP_M = 100, CAR_BASE = 2, CAR_GROW_M = 1000, CAR_GROW = 1, CAR_MAX = 4;
  const BOSS_REWARD = 50, FIRST_BOSS_KM = 1000000, BOSS_EVERY_KM = 1000000;
  const KM_PER_LEVEL = 50000, MAX_HARD_LEVEL = 5;
  const fmt = n => Math.floor(n).toLocaleString('ru-RU');
  let obsV = 400, jumpDur = 0.7;
  const gap = () => W * 0.068, pigScale = () => Math.min(1.25, gap() / 30);
  const OBS_TYPES = ['beam', 'low', 'pole', 'sign', 'crate', 'hurdle', 'gate', 'puddle'], OBS_HALF = {
    beam: 26, low: 30, pole: 28, sign: 18, crate: 25, hurdle: 32, gate: 30, puddle: 34
  };
  // Под низкой балкой и низкой аркой нужно пригнуться.
  // Остальные препятствия проходятся прыжком.
  const isDuckType = t => t === 'beam' || t === 'gate';
  const isJumpType = t => !isDuckType(t);
  const TRAIN_H = 44, JUMP_MAX = 48, JUMP_CLEAR = 30;
  const roofY = () => H * 0.76 - 4 - TRAIN_H;
  function jumpLift() { return jumpTimer > 0 ? Math.min(1, Math.sin(Math.PI * jumpTimer / jumpDur) * 2.5) * JUMP_MAX : 0; }
  const SKIN_ICON = { classic:'🐷', cyber:'🕶️', crown:'👑', astro:'🚀', ninja:'🥷', pirate:'🏴‍☠️', headphones:'🎧', cat:'🐱', pug:'🐶', arctic:'🧊', dj_frost:'❄️', samurai:'⚔️', street:'🧢' };
  const SKIN_PRICE = { classic: 0, headphones: 100, pirate: 150, ninja: 200, cyber: 300, astro: 450, crown: 600, cat: 800, pug: 950, arctic: 1200, dj_frost: 1500, samurai: 1700, street: 1100 };
  const RARITY = { classic:'обычная', headphones:'редкая', pirate:'редкая', ninja:'необычная', cyber:'необычная', astro:'эпическая', crown:'эпическая', cat:'супермего', pug:'супермего', arctic:'легендарная', dj_frost:'легендарная', samurai:'легендарная', street:'эпическая' };
  const RARITY_CHANCE = [
    { id:'rare', label:'Редкая', chance:42, rarity:'редкая' },
    { id:'unusual', label:'Необычная', chance:30, rarity:'необычная' },
    { id:'epic', label:'Эпическая', chance:18, rarity:'эпическая' },
    { id:'legendary', label:'Легендарная', chance:8, rarity:'легендарная' },
    { id:'super', label:'Супермего', chance:2, rarity:'супермего' }
  ];
  const DUP_REFUND = { 'редкая':60, 'необычная':120, 'эпическая':200, 'легендарная':350, 'супермего':600 };
  const PITY_LIMIT = 30;
  const DAILY_REWARD = [25, 40, 60, 80, 100, 130, 200];
  const DEAL_DISCOUNT = 0.3;
  const TRAIN_SKINS = [
    {id:'sapsan',label:'Сапсан',rarity:'редкая',color:'#e2e8f0',dark:'#1e3a8a',stripe:'#dc2626',window:'#0f172a'},
    {id:'metro',label:'Старый вагон метро',rarity:'необычная',color:'#64748b',dark:'#334155',stripe:'#facc15',window:'#111827'},
    {id:'red',label:'Красный экспресс',rarity:'эпическая',color:'#ef4444',dark:'#7f1d1d',stripe:'#fbbf24',window:'#172554'},
    {id:'neon',label:'Неоновый поезд',rarity:'легендарная',color:'#a855f7',dark:'#312e81',stripe:'#22d3ee',window:'#111827'},
    {id:'gold',label:'Золотой поезд',rarity:'супермего',color:'#fbbf24',dark:'#92400e',stripe:'#fff7ed',window:'#422006'},
    {id:'cargo',label:'Грузовой состав',rarity:'редкая',color:'#78716c',dark:'#292524',stripe:'#f97316',window:'#1c1917'},
    {id:'tsc',label:'Чёрный Сапсан ТЦК',rarity:'легендарная',color:'#171717',dark:'#050505',stripe:'#facc15',window:'#020617'}
  ];
  const TRAIN_BY_ID = Object.fromEntries(TRAIN_SKINS.map(x=>[x.id,x]));
  const CAR_SKINS = [
    {id:'car_red',label:'Красная машина',rarity:'обычная',body:'#991b1b',roof:'#dc2626',fx:''},
    {id:'car_taxi',label:'Такси',rarity:'редкая',body:'#ca8a04',roof:'#facc15',fx:'taxi'},
    {id:'car_green',label:'Зелёный седан',rarity:'редкая',body:'#166534',roof:'#16a34a',fx:''},
    {id:'car_police',label:'Полицейская',rarity:'необычная',body:'#1e3a8a',roof:'#2563eb',fx:'police'},
    {id:'car_ambulance',label:'Скорая',rarity:'необычная',body:'#e5e7eb',roof:'#f8fafc',glass:'#7dd3fc',fx:'ambulance'},
    {id:'car_sport',label:'Спорткар',rarity:'эпическая',body:'#c2410c',roof:'#fb923c',fx:'sport'},
    {id:'car_limo',label:'Лимузин',rarity:'эпическая',body:'#0f766e',roof:'#14b8a6',glass:'#1e293b',fx:'limo'},
    {id:'car_neon',label:'Неон-гонщик',rarity:'легендарная',body:'#4c1d95',roof:'#7c3aed',glass:'#a5f3fc',accent:'#22d3ee',fx:'neon'},
    {id:'car_fire',label:'Огненная',rarity:'легендарная',body:'#7f1d1d',roof:'#ea580c',fx:'fire'},
    {id:'car_ghost',label:'Призрак',rarity:'легендарная',body:'#93c5fd',roof:'#bfdbfe',glass:'#1e3a8a',fx:'ghost'},
    {id:'car_gold',label:'Золотая',rarity:'супермего',body:'#b45309',roof:'#fbbf24',glass:'#fff7ed',fx:'gold'},
    {id:'car_armor',label:'Бронемашина',rarity:'супермего',body:'#3f3f46',roof:'#52525b',glass:'#22d3ee',fx:'armor'}
  ];
  const CAR_BY_ID = Object.fromEntries(CAR_SKINS.map(x=>[x.id,x]));
  const BOSS_SKINS = [
    {id:'boss_red',label:'Красный громила',rarity:'обычная',price:0,body:'#7f1d1d',eye:'#facc15'},
    {id:'boss_swamp',label:'Болотный',rarity:'редкая',price:200,body:'#3f6212',eye:'#fef08a'},
    {id:'boss_ice',label:'Ледяной',rarity:'редкая',price:250,body:'#0369a1',eye:'#e0f2fe'},
    {id:'boss_robot',label:'Робот',rarity:'необычная',price:450,body:'#64748b',eye:'#ef4444',fx:'antenna'},
    {id:'boss_demon',label:'Демон',rarity:'эпическая',price:800,body:'#581c87',eye:'#f0abfc',fx:'horns'},
    {id:'boss_lava',label:'Лавовый',rarity:'легендарная',price:1500,body:'#c2410c',eye:'#fef9c3',fx:'horns',glow:'#fb923c'},
    {id:'boss_king',label:'Золотой король',rarity:'супермего',price:3000,body:'#b45309',eye:'#ffffff',fx:'crown',glow:'#fde047'}
  ];
  const BOSS_BY_ID = Object.fromEntries(BOSS_SKINS.map(x=>[x.id,x]));
  save.bossOwned = Array.isArray(save.bossOwned) ? save.bossOwned : ['boss_red'];
  if (!BOSS_BY_ID[save.bossSkin]) save.bossSkin = 'boss_red';
  let skinTab = 'shop';
  function skinTabs(cur) {
    skinTab = cur;
    return '<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:340px">' +
      [['shop','🐷 Свинки'],['trains','🚆 Сапсан'],['cars','🚗 Машины'],['bosses','👹 Босс']].map(t =>
        '<button data-act="' + t[0] + '" class="' + (t[0] === cur ? 'main' : '') + '" style="width:auto;max-width:none;padding:8px 12px;font-size:13px">' + t[1] + '</button>').join('') + '</div>';
  }
  function bossSwatch(b) {
    const eye = '<i style="width:7px;height:4px;background:' + b.eye + '"></i>';
    return '<span style="display:inline-flex;gap:4px;justify-content:center;align-items:center;width:24px;height:30px;border-radius:7px;vertical-align:middle;margin-right:6px;background:' + b.body + ';border:1px solid #fff">' + eye + eye + '</span>';
  }
  function showBosses(msg) {
    let h = '<h1>👹 Босс</h1>' + skinTabs('bosses') + '<p>🪙 ' + save.coins + ' · Выбран: ' + BOSS_BY_ID[save.bossSkin].label + '</p>';
    BOSS_SKINS.forEach(b => {
      const own = save.bossOwned.includes(b.id);
      h += btn('boss:' + b.id, bossSwatch(b) + b.label + ' · ' + rarityTag(b.rarity) + ' · ' + (save.bossSkin === b.id ? 'выбран' : own ? 'выбрать' : '🪙 ' + b.price) + (save.newItems.includes('boss:' + b.id) ? newTag() : ''), rarityClass(b.rarity), !own && save.coins < b.price);
    });
    show(h + btn('roulette', '🎰 Рулетка') + btn('collection', '📖 Коллекция') + btn('back', 'Назад', 'main'));
    clearNew('boss');
  }
  function pickBoss(id) {
    const b = BOSS_BY_ID[id];
    if (!b) return;
    if (!save.bossOwned.includes(id)) {
      if (save.coins < b.price) return;
      save.coins -= b.price; save.bossOwned.push(id);
    }
    save.bossSkin = id; persist(); showBosses();
  }
  const BONUS_TIME = { x2: 20, magnet: 12 };
  const QUEST_TIERS = [
    [ {stat:'jumps',target:20,text:'Прыгни {n} раз',reward:40}, {stat:'bonuses',target:3,text:'Собери {n} бонуса на трассе',reward:40}, {stat:'runs',target:2,text:'Сыграй {n} забега',reward:40}, {stat:'coins',target:60,text:'Заработай {n} монет',reward:40} ],
    [ {stat:'trainKm',target:200000,text:'Проедь {n} км на поезде',reward:80}, {stat:'escapeM',target:600,text:'Пробеги {n} м в побеге от машины',reward:80}, {stat:'ducks',target:20,text:'Пригнись {n} раз',reward:80}, {stat:'bonuses',target:6,text:'Собери {n} бонусов на трассе',reward:80} ],
    [ {stat:'coins',target:250,text:'Заработай {n} монет',reward:150}, {stat:'escapeM',target:1500,text:'Пробеги {n} м в побеге от машины',reward:150}, {stat:'trainKm',target:600000,text:'Проедь {n} км на поезде',reward:150}, {stat:'bosses',target:1,text:'Победи босса',reward:150} ]
  ];

  const UPGRADES = {
    grip: { name: 'Крепкие копытца (+5 хватки)', prices: [150, 350, 700] },
    dmg: { name: 'Заточка (+25% урона боссу)', prices: [200, 450, 900] },
    hp: { name: 'Сало-броня (+25 здоровья)', prices: [200, 450, 900] },
    luck: { name: 'Золотой нюх (+10% монет)', prices: [250, 500, 900] },
    boostlvl: { name: 'Реактивные копытца (ускорение дольше)', prices: [200, 450, 800] }
  };
  let mode = 'menu', started = false, paid = 0, earned = 0, overTimer = 0;
  let jumpTimer = 0, stamina = 2.5, tired = false, boostCd = 0;
  let turnTimer = 20, warnTimer = 0, turning = 0, flyOff = 0, turnLossResolved = false;
  let boss = null, bossAt = FIRST_BOSS_KM, bossCount = 0, items = [], itemTimer = 0;

  let distance = 0;
  let bestDistance = Number(localStorage.getItem('sapsan_best_km') || 0);
  let bestEscapeDistance = Number(localStorage.getItem('sapsan_best_escape_m') || 0);
  document.getElementById('bestVal').textContent = fmt(bestDistance) + ' км';

  let thrust = 55;
  const BASE_GRIP = 85;
  let isDucking = false;
  let isGripping = false;
  let boostTimer = 0;
  let slowmoTimer = 0;
  let slowmoCooldown = 0;
  let shieldTimer = 0;
  let doubleTimer = 0, magnetTimer = 0, wasDucking = false;
  let floaters = [];
  let shakeTime = 0;

  let cityOffset = 0;
  let railOffset = 0;
  let pigs = [];
  let flyingPigs = [];
  let obstacles = [];
  let bonuses = [];
  let particles = [];
  const dronePhrases = ['ну что, погнали 😎', 'сапсан на стиле', 'свиньи, держимся!', 'кто тут главный?', 'полет нормальный 🚁', 'не зевай, брат!', 'ща будет движ'];
  let droneReactionTimer = 0;
  let drones = [
    { xRatio: 0.22, phase: 0, text: 'полет нормальный', chatter: 2.5 },
    { xRatio: 0.48, phase: 2.1, text: 'держись бро', chatter: 4.0 },
    { xRatio: 0.74, phase: 4.2, text: 'все под контролем', chatter: 3.2 }
  ];

  let nextObstacleTimer = 2.0;
  let nextBonusTimer = 3.5;

  // Отдельный режим: побег свинок от машины.
  let escapeRun = { distance: 0, speed: 330, spawn: 1.2, obstacles: [], hit: 0, carPulse: 0, coinsPaid: 0, boostTimer: 0, boostCooldown: 0 };
  const ESCAPE_OBS = ['crate', 'hurdle', 'puddle', 'gate', 'spikes', 'barrel'];

  function initPigs() {
    pigs = [];
    for (let i = 0; i < 10; i++) {
      pigs.push({
        alive: true,
        slot: i,
        wobble: Math.random() * Math.PI * 2,
        risk: 0
      });
    }
    flyingPigs = [];
    obstacles = [];
    bonuses = [];
    particles = [];
    distance = 0;
    boostTimer = 0;
    shieldTimer = 0;
    doubleTimer = magnetTimer = 0; floaters = [];
    nextObstacleTimer = 1.35;
    nextBonusTimer = 3.0;
    slowmoTimer = slowmoCooldown = shakeTime = jumpTimer = boostCd = 0;
    stamina = 2.5; tired = false;
    paid = earned = overTimer = bossCount = 0;
    turnTimer = 20; warnTimer = turning = 0;
    boss = null; bossAt = FIRST_BOSS_KM; items = [];
  }
  initPigs();

  function spawnParticles(x, y, color, count, speedScale = 1) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = (40 + Math.random() * 140) * speedScale;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 30,
        life: 0.4 + Math.random() * 0.4,
        maxLife: 0.8,
        color: color,
        size: 2 + Math.random() * 3.5
      });
    }
  }

  function ejectPig(pig, reasonText) {
    if (!reasonText) reasonText = 'ГОЛДА!';
    if (!pig.alive) return;
    pig.alive = false;
    droneReactionTimer = 2.8;
    drones.forEach(function(d) { d.text = 'коч братан(('; });
    const startX = pigX(pig), startY = roofY() - 9 - jumpLift();
    flyingPigs.push({
      x: startX,
      y: startY,
      vx: -180 - Math.random() * 140,
      vy: -190 - Math.random() * 110,
      rot: 0,
      vrot: -6 - Math.random() * 6,
      text: reasonText
    });
    spawnParticles(startX, startY, '#f472b6', 14, 1.2);
    shakeTime = 0.22;
    sfx.golda();
    haptic('error');
  }

  const duckBtn = document.getElementById('duckBtn');
  const gripBtn = document.getElementById('gripBtn');
  const slowBtn = document.getElementById('slowBtn');
  const slowHint = document.getElementById('slowHint');
  const boostBtn = document.getElementById('boostBtn');
  const shareBtn = document.getElementById('shareBtn');
  const restartBtn = document.getElementById('restartBtn');
  const skinBtn = document.getElementById('skinBtn');
  const soundBtn = document.getElementById('soundBtn');

  let duckHeld = false;
  function setDuck(state) {
    // Прыжок и пригибание взаимоисключающие: пока свинка в воздухе,
    // удержание кнопки пригибания не включается и не помогает проходить барьеры.
    const allowed = !!state && jumpTimer <= 0 && !tired;
    if (allowed && !duckHeld) { sfx.duck(); haptic('light'); }
    duckHeld = allowed;
    isDucking = allowed;
    duckBtn.classList.toggle('active', isDucking);
  }

  function setGrip(state) {
    if (state && !isGripping) haptic('light');
    isGripping = state;
    gripBtn.classList.toggle('active', state);
  }

  const jumpBtn = document.getElementById('jumpBtn');
  function jump() {
    if (jumpTimer > 0 || tired || stamina < 0.45 || (mode !== 'play' && mode !== 'boss' && mode !== 'escape')) return;
    stamina = Math.max(0, stamina - 0.45);
    if (stamina <= 0) tired = true;
    setDuck(false);
    jumpDur = Math.max(0.7, Math.min(2.2, gap() * 9 / Math.max(1, obsV) + 0.45));
    jumpTimer = jumpDur; track('jumps');
    sfx.duck(); haptic('light');
  }
  function hold(btn, set) {
    let id = null; // держит только тот палец, который нажал именно эту кнопку
    btn.addEventListener('pointerdown', function(e) {
      e.preventDefault();
      if (id !== null) return;
      id = e.pointerId;
      try { btn.setPointerCapture(id); } catch (err) {}
      set(true);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => btn.addEventListener(n, function(e) {
      if (e.pointerId !== id) return;
      id = null; set(false);
    }));
  }
  hold(duckBtn, setDuck);
  hold(gripBtn, setGrip);
  jumpBtn.addEventListener('pointerdown', function(e) { e.preventDefault(); jump(); });

  window.addEventListener('keydown', function(e) {
    if (e.code === 'Space' || e.code === 'ArrowDown') { e.preventDefault(); setDuck(true); }
    if (e.code === 'ShiftLeft') { e.preventDefault(); setGrip(true); }
    if (e.code === 'ArrowUp') { e.preventDefault(); jump(); }
  });
  window.addEventListener('keyup', function(e) {
    if (e.code === 'Space' || e.code === 'ArrowDown') setDuck(false);
    if (e.code === 'ShiftLeft') setGrip(false);
  });

  slowBtn.addEventListener('pointerdown', function() {
    if (slowmoCooldown > 0 || slowmoTimer > 0) return;
    slowmoTimer = 5.0;
    slowmoCooldown = 60.0;
    sfx.slowmo();
    haptic('medium');
    spawnParticles(W * 0.5, H * 0.5, '#c084fc', 25, 1.4);
  });

  boostBtn.addEventListener('pointerdown', function() {
    if (mode === 'escape') {
      if (escapeRun.boostCooldown > 0 || escapeRun.boostTimer > 0) return;
      escapeRun.boostTimer = 5 + (save.boostlvl || 0); escapeRun.boostCooldown = 120;
      shakeTime = 0.45; sfx.boost(); haptic('heavy');
      spawnParticles(W * 0.29, H * 0.72, '#38bdf8', 42, 2.0);
      spawnParticles(W * 0.29, H * 0.72, '#facc15', 22, 1.5);
      return;
    }
    if (boostCd > 0 || mode !== 'play') return;
    boostCd = 120; boostTimer = 1.5 + 0.5 * (save.boostlvl || 0); shakeTime = 0.35; sfx.boost(); haptic('heavy');
    spawnParticles(W * 0.1, H * 0.72, '#38bdf8', 30, 1.6);
  });

  shareBtn.addEventListener('click', function() {
    const scoreToShare = Math.floor(Math.max(distance, bestDistance));
    const shareText = 'Мой рекорд в «Сапсан: Безумие Свинок» — ' + fmt(scoreToShare) + ' км! Попробуй удержать всех 10 свинок!';
    const link = location.href.split('#')[0];
    haptic('medium');
    function copyIt() {
      const done = function() { shareBtn.textContent = '✔ Скопировано'; setTimeout(function() { shareBtn.textContent = '📤 В ЧАТ'; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareText + ' ' + link).then(done).catch(function() {});
    }
    // switchInlineQuery не используем: он требует inline-режим у бота и падает с ошибкой
    if (tg && tg.initData && typeof tg.openTelegramLink === 'function' && /^https:/.test(link)) {
      try { tg.openTelegramLink('https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(shareText)); }
      catch (e) { copyIt(); }
    } else if (navigator.share) {
      navigator.share({ title: 'Сапсан: Безумие Свинок', text: shareText, url: link }).catch(function() {});
    } else {
      copyIt();
    }
  });

  restartBtn.addEventListener('click', function() { if (mode === 'escape') startEscape(); else startGame(); haptic('medium'); });

  const screen = document.getElementById('screen');
  function show(html) { if (!show._keep) cancelSpin(); try { checkAchievements(); } catch (e) {} screen.innerHTML = html; screen.classList.add('show'); setDuck(false); setGrip(false); }
  function btn(act, text, cls, off) { return '<button data-act="' + act + '" class="' + (cls || '') + '"' + (off ? ' disabled' : '') + '>' + text + '</button>'; }
  const RARITY_STYLE = {
    'редкая': { color:'#e5e7eb', bg:'rgba(156,163,175,.18)', border:'#d1d5db' },
    'необычная': { color:'#39f56b', bg:'rgba(34,197,94,.16)', border:'#22c55e' },
    'эпическая': { color:'#38a5ff', bg:'rgba(14,165,233,.17)', border:'#0ea5e9' },
    'легендарная': { color:'#d946ef', bg:'rgba(168,85,247,.18)', border:'#a855f7' },
    'супермего': { color:'#fbbf24', bg:'rgba(245,158,11,.18)', border:'#f59e0b' },
    'обычная': { color:'#cbd5e1', bg:'rgba(100,116,139,.18)', border:'#64748b' }
  };
  function rarityClass(rarity) { return ({'редкая':'rarity-rare','необычная':'rarity-unusual','эпическая':'rarity-epic','легендарная':'rarity-legendary','супермего':'rarity-super'})[rarity] || 'rarity-rare'; }
  function rarityTag(rarity) {
    const s = RARITY_STYLE[rarity] || RARITY_STYLE['редкая'];
    return '<span style="display:inline-block;color:'+s.color+';background:'+s.bg+';border:1px solid '+s.border+';border-radius:7px;padding:2px 7px;font-weight:900;text-shadow:0 0 9px '+s.color+'">'+rarity+'</span>';
  }
  function startGame() { initPigs(); track('runs'); if (save.adShieldReady) { shieldTimer = 10; save.adShieldReady = false; persist(); } started = true; mode = 'play'; gripBtn.style.display = ''; boostBtn.style.display = ''; boostBtn.textContent = '⚡ ГИПЕРРАЗГОН'; screen.classList.remove('show'); }
  let backTo = 'menu', resumeMode = 'play';
  function adRewardPanel() {
    if (save.adShieldReady) {
      return '<div style="margin:12px 0;padding:12px;border:2px solid #22c55e;border-radius:12px;background:rgba(34,197,94,.12);text-align:center"><b style="color:#86efac">🛡️ Щит уже получен!</b><p style="margin:6px 0 0;font-size:13px">Он включится автоматически в начале следующего забега на поезде и даст усиленную защиту на 10 секунд.</p></div>';
    }
    return '<div style="margin:12px 0;padding:12px;border:2px solid #38bdf8;border-radius:12px;background:rgba(14,165,233,.12);text-align:center"><b style="color:#7dd3fc">📺 Награда за просмотр рекламы</b><p style="margin:6px 0 10px;font-size:13px;line-height:1.4">Посмотри рекламу до конца и получи <b>1 щит на следующий забег на поезде</b>: усиленная защита на первые <b>10 секунд</b>. Кошки и мопсы за рекламу не выдаются.</p>' + btn('ad-reward','📺 Смотреть рекламу и получить щит','main') + '</div>';
  }
  function showMenu() {
    if (mode === 'play' || mode === 'boss' || mode === 'escape') resumeMode = mode;
    mode = 'menu'; backTo = 'menu';
    show('<h1>Сапсан:<br>Безумие Свинок</h1><p>🪙 ' + save.coins + ' · Рекорд ' + fmt(bestDistance) + ' км</p>' + dailyPanel() +
      (started ? btn('resume', 'Продолжить', 'main') : '') +
      btn('start', started ? 'Новая игра: крыша поезда' : '🐷 Игра 1: Побег на поезде', started ? '' : 'main') +
      btn('escape-start', '🚗 Игра 2: Побег от машины', 'main') +
      btn('top', '🏆 Таблица лидеров') + btn('skins', '🎨 Скины') + btn('collection', '📖 Коллекция') + btn('quests', questMenuText()) + btn('achievements', '🎖️ Достижения') + btn('roulette', '🎰 Рулетка') + btn('gym', '💪 Зал') + '<p id="onlineCount" style="font-size:12px;color:#94a3b8">Онлайн: …</p>' + adRewardPanel());
    refreshOnlineCount();
  }
  function startEscape() {
    initPigs(); track('runs');
    mode = 'escape'; started = true;
    escapeRun = { distance: 0, speed: 330, spawn: 1.0, obstacles: [], hit: 0, carPulse: 0, coinsPaid: 0, boostTimer: 0, boostCooldown: 0 };
    gripBtn.style.display = 'none'; boostBtn.style.display = ''; boostBtn.textContent = '⚡ УСКОРЕНИЕ (' + (5 + (save.boostlvl || 0)) + ' СЕК)';
    jumpTimer = 0; isDucking = false; setDuck(false); setGrip(false); gripBtn.style.display = 'none';
    document.getElementById('locBanner').textContent = 'ПОБЕГ ОТ МАШИНЫ';
    screen.classList.remove('show');
  }
  function showEscapeOver() {
    bestEscapeDistance = Math.max(bestEscapeDistance, Math.floor(escapeRun.distance));
    localStorage.setItem('sapsan_best_escape_m', String(bestEscapeDistance));
    submitScore(); persist();
    mode = 'over-screen';
    gripBtn.style.display = ''; boostBtn.style.display = ''; boostBtn.textContent = '⚡ ГИПЕРРАЗГОН'; started = false; backTo = 'escape-over';
    show('<h1>Машина догнала свинок!</h1><p>Пробег: ' + fmt(escapeRun.distance) + ' м<br>Рекорд машинки: ' + fmt(bestEscapeDistance) + ' м<br>Собрано монет: 🪙 ' + earned + '<br>Осталось свинок: ' + pigs.filter(p => p.alive).length + '</p>' +
      btn('escape-start', '🚗 Ещё раз', 'main') + btn('menu', 'В меню'));
  }
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); }
  function dailyDeal() {
    const ids = SKINS.map(k => k.id).filter(id => SKIN_PRICE[id] > 0);
    let h = 0; const key = dayKey();
    for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    return ids[h % ids.length];
  }
  function skinPrice(id) { return id === dailyDeal() ? Math.round(SKIN_PRICE[id] * (1 - DEAL_DISCOUNT)) : SKIN_PRICE[id]; }
  function newTag() { return '<span style="display:inline-block;background:#ef4444;color:#fff;border-radius:6px;padding:1px 5px;font-size:10px;font-weight:900;margin-left:4px;vertical-align:middle">NEW</span>'; }
  function clearNew(type) { const n = save.newItems.filter(x => x.indexOf(type + ':') !== 0); if (n.length !== save.newItems.length) { save.newItems = n; persist(); } }
function allItems() {
    const a = [];
    SKINS.forEach(k => a.push({ type:'pig', id:k.id, label:k.label, rarity:RARITY[k.id] || 'редкая', owned:save.owned.includes(k.id) }));
    TRAIN_SKINS.forEach(t => a.push({ type:'train', id:t.id, label:t.label, rarity:t.rarity, owned:save.trainOwned.includes(t.id) }));
    CAR_SKINS.forEach(c => a.push({ type:'car', id:c.id, label:c.label, rarity:c.rarity, owned:save.carOwned.includes(c.id) }));
    BOSS_SKINS.forEach(b => a.push({ type:'boss', id:b.id, label:b.label, rarity:b.rarity, owned:save.bossOwned.includes(b.id) }));
    return a;
  }
  function carSwatch(c) { return '<span style="display:inline-block;width:30px;height:16px;border-radius:5px;border:1px solid #0f172a;background:linear-gradient(' + c.roof + ' 42%,' + c.body + ' 42%);vertical-align:middle;margin-right:5px"></span>'; }
  function itemIcon(type, id) {
    if (type === 'pig') return SKIN_ICON[id] || '🐷';
    if (type === 'train') return '🚆';
    if (type === 'boss') return bossSwatch(BOSS_BY_ID[id] || BOSS_SKINS[0]);
    return carSwatch(CAR_BY_ID[id] || CAR_SKINS[0]);
  }
  let _dayCache = { t: 0, k: '' };
  function todayKey() { const n = Date.now(); if (n - _dayCache.t > 5000) _dayCache = { t: n, k: dayKey() }; return _dayCache.k; }
  function seedRand(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619) >>> 0;
    return function() { h = (h + 0x6D2B79F5) >>> 0; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function ensureQuests() {
    const today = todayKey(), q = save.quests;
    if (q && q.day === today && Array.isArray(q.list)) return q;
    const rnd = seedRand('quests' + today), used = {};
    const list = QUEST_TIERS.map(function(tier) {
      const pool = tier.filter(x => !used[x.stat]), pick = pool[Math.floor(rnd() * pool.length)];
      used[pick.stat] = 1;
      return { stat: pick.stat, target: pick.target, text: pick.text, reward: pick.reward };
    });
    save.quests = { day: today, list: list, prog: {}, claimed: {}, bonus: false };
    return save.quests;
  }
  function track(stat, n) {
    n = (n === undefined) ? 1 : n;
    if (!(n > 0)) return;
    save.stats[stat] = (save.stats[stat] || 0) + n;
    const q = ensureQuests(); q.prog[stat] = (q.prog[stat] || 0) + n;
  }
  function giveCoins(raw) {
    let n = Math.round(raw * (1 + 0.1 * (save.luck || 0)));
    if (doubleTimer > 0 && mode !== 'escape') n *= 2;
    save.coins += n; earned += n; track('coins', n); persist();
    return n;
  }
  function toast(text) {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div'); el.id = 'toast';
      el.style.cssText = 'position:fixed;top:12px;left:50%;transform:translate(-50%,-120px);z-index:60;background:#1e293b;border:2px solid #facc15;color:#fff;padding:10px 14px;border-radius:12px;font-weight:800;font-size:13px;transition:transform .35s;max-width:90%;text-align:center;pointer-events:none;box-shadow:0 4px 18px rgba(0,0,0,.5)';
      document.body.appendChild(el);
    }
    el.textContent = text;
    requestAnimationFrame(function() { el.style.transform = 'translate(-50%,0)'; });
    clearTimeout(toast._t); toast._t = setTimeout(function() { el.style.transform = 'translate(-50%,-120px)'; }, 3400);
  }
  function itemsOf(rarity) { const a = allItems().filter(x => x.rarity === rarity); return [a.filter(x => x.owned).length, a.length]; }
  const ACHIEVEMENTS = [
    { id:'runs10', icon:'🏁', name:'Заядлый бегун', desc:'Сыграй 10 забегов', reward:50, prog:() => [save.stats.runs || 0, 10] },
    { id:'flawless', icon:'🐷', name:'Ни одной потерянной', desc:'Проедь 300 000 км, не потеряв ни одной свинки', reward:150, prog:() => [save.stats.flawless ? 1 : 0, 1] },
    { id:'train500k', icon:'🚆', name:'Машинист', desc:'500 000 км за один забег', reward:100, prog:() => [Math.floor(bestDistance), 500000] },
    { id:'train1m', icon:'🚄', name:'Сапсан-мастер', desc:'1 000 000 км за один забег', reward:200, prog:() => [Math.floor(bestDistance), 1000000] },
    { id:'escape1000', icon:'🚗', name:'Ушли от погони', desc:'1000 м в побеге от машины', reward:100, prog:() => [Math.floor(bestEscapeDistance), 1000] },
    { id:'escape3000', icon:'💨', name:'Неуловимые', desc:'3000 м в побеге от машины', reward:250, prog:() => [Math.floor(bestEscapeDistance), 3000] },
    { id:'boss1', icon:'👹', name:'Победитель босса', desc:'Победи босса', reward:150, prog:() => [save.stats.bosses || 0, 1] },
    { id:'boss5', icon:'☠️', name:'Гроза боссов', desc:'Победи 5 боссов', reward:300, prog:() => [save.stats.bosses || 0, 5] },
    { id:'bonus25', icon:'🎁', name:'Собиратель', desc:'Собери 25 бонусов на трассе', reward:80, prog:() => [save.stats.bonuses || 0, 25] },
    { id:'bonus100', icon:'🧲', name:'Магнат бонусов', desc:'Собери 100 бонусов на трассе', reward:200, prog:() => [save.stats.bonuses || 0, 100] },
    { id:'coins1000', icon:'🪙', name:'Копилка', desc:'Заработай 1000 монет за всё время', reward:100, prog:() => [save.stats.coins || 0, 1000] },
    { id:'coins10000', icon:'💰', name:'Свино-миллионер', desc:'Заработай 10 000 монет за всё время', reward:300, prog:() => [save.stats.coins || 0, 10000] },
    { id:'skins5', icon:'👑', name:'Модник', desc:'Собери 5 скинов свинок', reward:100, prog:() => [save.owned.length, 5] },
    { id:'half', icon:'📖', name:'Коллекционер', desc:'Собери половину коллекции', reward:150, prog:() => { const a = allItems(); return [a.filter(x => x.owned).length, Math.ceil(a.length / 2)]; } },
    { id:'legend', icon:'🔮', name:'Легенда', desc:'Открой все легендарные предметы', reward:300, prog:() => itemsOf('легендарная') },
    { id:'streak7', icon:'📅', name:'Неделя подряд', desc:'Забери ежедневную награду 7 дней подряд', reward:150, prog:() => [save.streak, 7] },
    { id:'spin10', icon:'🎰', name:'Азартный', desc:'Сделай 10 прокрутов рулетки', reward:80, prog:() => [save.stats.spins || 0, 10] },
    { id:'spin50', icon:'🎲', name:'Король рулетки', desc:'Сделай 50 прокрутов рулетки', reward:200, prog:() => [save.stats.spins || 0, 50] },
    { id:'quests10', icon:'📋', name:'Трудяга', desc:'Выполни 10 ежедневных заданий', reward:120, prog:() => [save.stats.questsDone || 0, 10] }
  ];
  function checkAchievements() {
    const got = [];
    ACHIEVEMENTS.forEach(function(a) {
      if (save.ach[a.id]) return;
      const pr = a.prog();
      if (pr[0] >= pr[1]) { save.ach[a.id] = 1; save.coins += a.reward; got.push(a); }
    });
    if (got.length) {
      persist(); haptic('success');
      toast('🎖️ ' + got.map(a => a.name + ' +' + a.reward + ' 🪙').join(' · '));
    }
  }
  function showAchievements() {
    const done = ACHIEVEMENTS.filter(a => save.ach[a.id]).length;
    let h = '<h1>🎖️ Достижения</h1><p style="font-weight:800">Получено ' + done + '/' + ACHIEVEMENTS.length + '</p>';
    ACHIEVEMENTS.forEach(function(a) {
      const ok = !!save.ach[a.id], pr = a.prog(), cur = Math.min(pr[0], pr[1]), pct = Math.round(cur / pr[1] * 100);
      h += '<div style="width:100%;max-width:320px;text-align:left;padding:9px 11px;border:2px solid ' + (ok ? '#4ade80' : '#334155') + ';border-radius:12px;background:' + (ok ? 'rgba(34,197,94,.12)' : 'rgba(30,41,59,.6)') + '">' +
        '<div style="display:flex;justify-content:space-between;gap:8px;font-weight:900;font-size:13px"><span>' + a.icon + ' ' + a.name + '</span><span style="color:#facc15">' + (ok ? '✓' : '🪙 ' + a.reward) + '</span></div>' +
        '<div style="font-size:11px;color:#cbd5e1;margin:3px 0 6px">' + a.desc + '</div>' +
        (ok ? '' : '<div style="height:7px;border-radius:5px;background:#0f172a;overflow:hidden"><div style="height:100%;width:' + pct + '%;background:linear-gradient(90deg,#f472b6,#facc15)"></div></div><div style="font-size:10px;color:#94a3b8;margin-top:3px">' + fmt(cur) + ' / ' + fmt(pr[1]) + '</div>') + '</div>';
    });
    show(h + btn('back', 'Назад', 'main'));
  }
  function questReady() { const q = ensureQuests(); return q.list.filter((x, i) => !q.claimed[i] && (q.prog[x.stat] || 0) >= x.target).length; }
  function questMenuText() { const r = questReady(); return '📋 Задания' + (r ? ' · готово: ' + r : ''); }
  function showQuests() {
    const q = ensureQuests();
    let h = '<h1>📋 Задания</h1><p style="font-size:12px;color:#94a3b8">Обновляются каждый день. Выполни все три — получишь бесплатный прокрут рулетки!</p>';
    q.list.forEach(function(x, i) {
      const cur = Math.min(x.target, Math.floor(q.prog[x.stat] || 0)), done = cur >= x.target, claimed = !!q.claimed[i];
      h += '<div style="width:100%;max-width:320px;text-align:left;padding:10px 12px;border:2px solid ' + (claimed ? '#4ade80' : done ? '#facc15' : '#334155') + ';border-radius:12px;background:rgba(30,41,59,.6);display:flex;flex-direction:column;gap:6px">' +
        '<b style="font-size:13px">' + x.text.replace('{n}', fmt(x.target)) + '</b>' +
        '<div style="height:8px;border-radius:5px;background:#0f172a;overflow:hidden"><div style="height:100%;width:' + Math.round(cur / x.target * 100) + '%;background:linear-gradient(90deg,#38bdf8,#4ade80)"></div></div>' +
        '<div style="font-size:11px;color:#94a3b8">' + fmt(cur) + ' / ' + fmt(x.target) + '</div>' +
        (claimed ? '<div style="font-weight:900;color:#86efac;text-align:center">✅ Получено</div>' : btn('quest-claim:' + i, done ? 'Забрать · 🪙 ' + x.reward : 'Награда 🪙 ' + x.reward, done ? 'main' : '', !done)) + '</div>';
    });
    if (q.bonus) h += '<p style="color:#fbbf24;font-weight:800">🎁 Бонус за все задания получен — бесплатный прокрут!</p>';
    show(h + btn('back', 'Назад', 'main'));
  }
  function claimQuest(i) {
    const q = ensureQuests(), x = q.list[i];
    if (!x || q.claimed[i] || (q.prog[x.stat] || 0) < x.target) return;
    q.claimed[i] = true; save.coins += x.reward; track('questsDone');
    if (q.list.every((_, k) => q.claimed[k]) && !q.bonus) { q.bonus = true; save.freeSpinAt = 0; toast('🎁 Все задания выполнены — бесплатный прокрут!'); }
    persist(); haptic('success'); playTone(660, 'triangle', 0.15, 0.18);
  }
  function showCars() {
    const nw = save.newItems;
    let h = '<h1>🚗 Машины</h1>' + skinTabs('cars') + '<p>Выбрана: ' + (CAR_BY_ID[save.carSkin] || CAR_SKINS[0]).label + '</p><p style="font-size:12px;color:#94a3b8">Эта машина гонится за свинками во второй игре. Новые модели выпадают из рулетки.</p>';
    CAR_SKINS.forEach(function(c) {
      const own = save.carOwned.includes(c.id);
      h += btn('car:' + c.id, carSwatch(c) + c.label + ' · ' + rarityTag(c.rarity) + ' · ' + (save.carSkin === c.id ? 'выбрана' : own ? 'выбрать' : 'только из рулетки') + (nw.includes('car:' + c.id) ? newTag() : ''), rarityClass(c.rarity), !own);
    });
    show(h + btn('collection', '📖 Коллекция') + btn('roulette', '🎰 Рулетка') + btn('back', 'Назад', 'main'));
    clearNew('car');
  }
  
  let shopFilter = 'all';
  function showShop() {
    const deal = dailyDeal(), newSet = save.newItems;
    let h = '<h1>🐷 Скины для свинок</h1>' + skinTabs('shop') + '<p>🪙 ' + save.coins + ' · от ' + TRAIN_BASE + ' монет за каждые ' + fmt(TRAIN_STEP_KM) + ' км, дальше больше</p>';
    if (!save.owned.includes(deal)) {
      const dk = SKINS.find(k => k.id === deal);
      h += '<p style="font-size:13px;color:#fbbf24;font-weight:800">🔥 Скидка дня −' + Math.round(DEAL_DISCOUNT * 100) + '%: ' + (SKIN_ICON[deal] || '🐷') + ' ' + dk.label + '</p>';
    }
    h += '<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:340px">';
    const chipStyle = 'width:auto;max-width:none;padding:6px 10px;font-size:12px;';
    h += '<button data-act="sfilter:all" style="' + chipStyle + (shopFilter === 'all' ? 'outline:2px solid #fff;' : '') + '">Все</button>';
    RARITY_CHANCE.forEach(function(r) {
      h += '<button data-act="sfilter:' + r.id + '" class="' + rarityClass(r.rarity) + '" style="' + chipStyle + (shopFilter === r.id ? 'outline:2px solid #fff;' : '') + '">' + r.label + '</button>';
    });
    h += '</div>';
    const fr = shopFilter === 'all' ? null : (RARITY_CHANCE.find(r => r.id === shopFilter) || {}).rarity;
    const list = SKINS.filter(k => !fr || (RARITY[k.id] || 'редкая') === fr);
    if (!list.length) h += '<p style="color:#94a3b8">В этой редкости пока нет скинов.</p>';
    list.forEach(function(k) {
      const own = save.owned.includes(k.id), base = SKIN_PRICE[k.id], price = skinPrice(k.id);
      const priceTxt = price !== base ? '<s style="opacity:.6">' + base + '</s> 🪙 ' + price : '🪙 ' + price;
      h += btn('skin:' + k.id, '<span class="skin-preview">' + (SKIN_ICON[k.id] || '🐷') + '</span> ' + k.label + ' · ' + rarityTag(RARITY[k.id] || 'редкая') + ' · ' + (save.skin === k.id ? 'надет' : own ? 'надеть' : priceTxt) + (newSet.includes('pig:' + k.id) ? newTag() : ''), rarityClass(RARITY[k.id] || 'редкая'), !own && save.coins < price);
    });
    show(h + btn('collection','📖 Коллекция') + btn('roulette','🎰 Рулетка') + btn('gym','💪 Зал') + btn('back','Назад','main') + adRewardPanel());
    clearNew('pig');
  }
  function showGym() {
    const defs = [
      ['grip','💪 Крепкие копытца','Меньше риска потерять свинок на поворотах'],
      ['luck','🍀 Золотой нюх','+10% монет за каждый уровень (поезд, побег, боссы, бонусы)'],
      ['boostlvl','⚡ Реактивные копытца','Ускорение длится дольше: +0.5 с в поезде и +1 с в побеге за уровень'],
      ['dmg','🗡️ Заточка','+25% урона боссу за каждый уровень'],
      ['hp','🛡️ Сало-броня','+25 здоровья свинкам в бою с боссом за уровень']
    ];
    let h = '<h1>💪 Зал</h1><p>🪙 ' + save.coins + '</p>';
    defs.forEach(function(d) {
      const lv = Number(save[d[0]]) || 0, price = UPGRADES[d[0]].prices[lv];
      h += '<div style="width:100%;max-width:320px;text-align:left;font-size:12px;color:#cbd5e1;margin-top:4px"><b style="color:#fff;font-size:13px">' + d[1] + ' · ' + lv + '/3</b><br>' + d[2] + '</div>' +
        btn('gym-buy:' + d[0], price ? 'Улучшить · 🪙 ' + price : 'МАКСИМУМ', 'main', !price || save.coins < price);
    });
    show(h + btn('back','Назад','main'));
  }
  
function showTrains() {
    const newSet = save.newItems;
    let h='<h1>🚆 Сапсан</h1>'+skinTabs('trains')+'<p>Выбран: '+(TRAIN_BY_ID[save.trainSkin]?.label || 'Сапсан')+'</p><p>Открытые модели:</p>';
    TRAIN_SKINS.forEach(t=>{ const own=save.trainOwned.includes(t.id); h+=btn('train:'+t.id, t.label+' · '+rarityTag(t.rarity)+' · '+(save.trainSkin===t.id?'выбран':own?'выбрать':'только из рулетки')+(newSet.includes('train:'+t.id)?newTag():''), rarityClass(t.rarity), !own); });
    show(h+btn('collection','📖 Коллекция')+btn('roulette','🎰 Рулетка')+btn('back','Назад','main'));
    clearNew('train');
  }
  function pickWeighted(items) {
    const total=items.reduce((a,x)=>a+x.weight,0); let roll=Math.random()*total;
    for (const x of items) { roll-=x.weight; if (roll<=0) return x; }
    return items[items.length-1];
  }
  function rouletteDrop() {
    const rarity=pickWeighted(RARITY_CHANCE.map(x=>({rarity:x.rarity,weight:x.chance})));
    const candidates=[];
    SKINS.filter(x=>(RARITY[x.id]||'редкая')===rarity.rarity && !save.owned.includes(x.id)).forEach(x=>candidates.push({type:'pig',id:x.id,label:x.label,weight:1}));
    TRAIN_SKINS.filter(x=>x.rarity===rarity.rarity && !save.trainOwned.includes(x.id)).forEach(x=>candidates.push({type:'train',id:x.id,label:x.label,weight:1}));
    if (!candidates.length) {
      SKINS.filter(x=>!save.owned.includes(x.id)).forEach(x=>candidates.push({type:'pig',id:x.id,label:x.label,weight:1}));
      TRAIN_SKINS.filter(x=>!save.trainOwned.includes(x.id)).forEach(x=>candidates.push({type:'train',id:x.id,label:x.label,weight:1}));
    }
    if (!candidates.length) return null;
    return pickWeighted(candidates);
  }
  function dropRarity(drop) {
    if (drop.type === 'pig') return RARITY[drop.id] || 'редкая';
    if (drop.type === 'train') return (TRAIN_BY_ID[drop.id] || {}).rarity || 'редкая';
    if (drop.type === 'boss') return (BOSS_BY_ID[drop.id] || {}).rarity || 'редкая';
    return (CAR_BY_ID[drop.id] || {}).rarity || 'редкая';
  }
  function rouletteDrop(forceHigh) {
    const table = RARITY_CHANCE.filter(x => !forceHigh || x.id === 'legendary' || x.id === 'super');
    const rarity = pickWeighted(table.map(x => ({ rarity: x.rarity, weight: x.chance })));
    const candidates = allItems().filter(x => x.rarity === rarity.rarity).map(x => ({ type:x.type, id:x.id, label:x.label, weight:1, dup:x.owned }));
    if (!candidates.length) return null;
    return pickWeighted(candidates);
  }
  function showRoulette(message, dropHtml) {
    const wait=Math.max(0,save.freeSpinAt-Date.now()), hours=Math.floor(wait/3600000), mins=Math.ceil((wait%3600000)/60000);
    const freeText=wait ? 'Бесплатный прокрут через '+hours+' ч '+mins+' мин' : 'Бесплатный прокрут доступен!';
    show('<h1>🎰 Рулетка</h1><p>🪙 '+save.coins+'</p><p>'+freeText+'</p>'+
      (message?'<p style="color:#fbbf24;font-weight:bold">'+message+'</p>':'')+(dropHtml||'')+
      '<p style="font-size:12px;line-height:2">Шансы редкости: '+rarityTag('редкая')+' 42% · '+rarityTag('необычная')+' 30% · '+rarityTag('эпическая')+' 18% · '+rarityTag('легендарная')+' 8% · '+rarityTag('супермего')+' 2%</p>'+
      '<p style="font-size:12px;color:#cbd5e1">🎯 Гарантия легендарной или выше на прокруте №'+PITY_LIMIT+' (сейчас '+save.pity+'/'+PITY_LIMIT+')<br>♻️ Повтор превращается в монеты — чем реже, тем больше</p>'+
      btn('spin-free','🎁 Бесплатно', 'main', !!wait)+btn('spin-paid','Прокрут за 450 🪙','',save.coins<450)+btn('collection','📖 Коллекция')+btn('back','Назад','main'));
  }
    // AdsGram Reward: за полный просмотр выдаётся один щит на следующий забег на поезде.
  let rewardAdController = null;
  let rewardAdBusy = false;
  async function watchRewardAd() {
    if (rewardAdBusy || save.adShieldReady) return showShop();
    if (!window.Adsgram || typeof window.Adsgram.init !== 'function') {
      showShop();
      return;
    }
    rewardAdBusy = true;
    try {
      if (!rewardAdController) {
        rewardAdController = window.Adsgram.init({ blockId: '64985', debug: false });
      }
      const result = await rewardAdController.show();
      if (!result || result.done !== true || result.error === true) {
        throw new Error('Reward ad was not completed');
      }
      save.adShieldReady = true;
      persist();
      showShop();
    } catch (error) {
      showShop();
    } finally {
      rewardAdBusy = false;
    }
  }

  let spinTimers = [], spinFinish = null;
  function cancelSpin() { spinTimers.forEach(clearTimeout); spinTimers = []; spinFinish = null; }
  function rarityTone(rar) { return rar === 'супермего' || rar === 'легендарная'; }
  function dropResultHtml(drop, rar, refund) {
    const rs = RARITY_STYLE[rar] || RARITY_STYLE['редкая'];
    const head = drop.dup ? '♻️ Повтор!' : '✨ Новый предмет!';
    const sub = drop.dup ? '<div style="margin-top:6px;font-weight:900;color:#facc15">+' + refund + ' 🪙 вернулось монетами</div>' : '<div style="margin-top:6px;font-size:12px;color:#cbd5e1">' + (drop.type === 'pig' ? 'Скин сразу надет' : drop.type === 'train' ? 'Поезд сразу выбран' : 'Машина сразу выбрана') + '</div>';
    return '<div style="margin:10px 0;padding:14px;border:2px solid '+rs.border+';border-radius:14px;background:'+rs.bg+';box-shadow:0 0 18px '+rs.border+'55;text-align:center;width:100%;max-width:320px">'+
      '<div style="font-size:13px;color:#cbd5e1">'+head+'</div>'+
      '<div style="font-size:20px;font-weight:900;margin:6px 0">'+(drop.type==='pig'?'<span class="skin-preview">'+itemIcon(drop.type,drop.id)+'</span>':itemIcon(drop.type,drop.id)+' ')+drop.label+'</div>'+
      '<div style="font-size:15px">Редкость: '+rarityTag(rar)+'</div>'+sub+'</div>';
  }
  function playRoulette(drop, rar, refund) {
    cancelSpin();
    const pool = allItems().filter(x => x.id !== 'classic' && x.id !== 'car_red' && x.id !== 'boss_red').map(x => ({ icon: itemIcon(x.type, x.id), rarity: x.rarity, label: x.label }));
    const byR = {}; pool.forEach(x => (byR[x.rarity] = byR[x.rarity] || []).push(x));
    const N = 38, WIN = 32, CARD = 84, GAP = 6, STEP = CARD + GAP;
    const winCard = { icon: itemIcon(drop.type, drop.id), rarity: rar, label: drop.label };
    const cards = [];
    for (let i = 0; i < N; i++) {
      if (i === WIN) { cards.push(winCard); continue; }
      const r = pickWeighted(RARITY_CHANCE.map(x => ({ rarity: x.rarity, weight: x.chance }))).rarity;
      const list = byR[r] || pool; cards.push(list[Math.floor(Math.random() * list.length)]);
    }
    const cardHtml = c => { const st = RARITY_STYLE[c.rarity] || RARITY_STYLE['редкая'];
      return '<div style="flex:0 0 '+CARD+'px;height:'+CARD+'px;border:2px solid '+st.border+';border-radius:10px;background:'+st.bg+';display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-size:24px;line-height:1.1;overflow:hidden"><span>'+c.icon+'</span><span style="font-size:9px;line-height:1.1;color:'+st.color+';font-weight:800;padding:0 3px">'+c.label+'</span></div>'; };
    show._keep = true;
    show('<h1>🎰 Рулетка</h1><p style="color:#cbd5e1">Крутим…</p>'+
      '<div id="rWin" style="position:relative;width:100%;max-width:340px;height:'+(CARD+12)+'px;overflow:hidden;border:2px solid #475569;border-radius:12px;background:#0f172a">'+
      '<div id="rStrip" style="display:flex;gap:'+GAP+'px;padding:'+GAP+'px;width:max-content;will-change:transform">'+cards.map(cardHtml).join('')+'</div>'+
      '<div style="position:absolute;left:50%;top:0;bottom:0;width:3px;margin-left:-1px;background:#facc15;box-shadow:0 0 8px #facc15"></div></div>'+
      btn('spin-skip','⏩ Пропустить'));
    show._keep = false;
    const strip = document.getElementById('rStrip'), win = document.getElementById('rWin');
    const target = -(GAP + WIN * STEP + CARD / 2 - win.clientWidth / 2 + (Math.random() - 0.5) * 50);
    const DUR = 4400;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      strip.style.transition = 'transform ' + DUR + 'ms cubic-bezier(.15,.65,.12,1)';
      strip.style.transform = 'translateX(' + target + 'px)';
    }));
    for (let i = 1; i <= WIN; i++) {
      const t = DUR * (1 - Math.pow(1 - i / WIN, 1 / 3));
      spinTimers.push(setTimeout(() => { playTone(700 + (i % 2) * 120, 'square', 0.03, 0.05); if (i > WIN - 8) haptic('light'); }, t));
    }
    spinFinish = function() {
      cancelSpin();
      if (rarityTone(rar)) {
        haptic('success'); haptic('heavy');
        [523, 659, 784, 1047].forEach((f, k) => setTimeout(() => playTone(f, 'triangle', 0.22, 0.2), k * 130));
      } else if (!drop.dup) { haptic('medium'); playTone(660, 'triangle', 0.18, 0.15); }
      else haptic('light');
      showRoulette('', dropResultHtml(drop, rar, refund));
    };
    spinTimers.push(setTimeout(spinFinish, DUR + 250));
  }
  function doSpin(free) {
    if (spinFinish) return;
    if (free) { if (Date.now()<save.freeSpinAt) return showRoulette(); save.freeSpinAt=Date.now()+30*60*60*1000; }
    else { if (save.coins<450) return showRoulette('Не хватает монет.'); save.coins-=450; }
    save.pity = (save.pity || 0) + 1;
    const drop = rouletteDrop(save.pity >= PITY_LIMIT);
    if (!drop) { save.coins += free ? 0 : 450; save.pity--; return showRoulette('Что-то пошло не так, попробуй ещё раз.'); }
    const rar = dropRarity(drop);
    let refund = 0;
    if (drop.dup) { refund = DUP_REFUND[rar] || 0; save.coins += refund; }
    else if (drop.type === 'pig') { save.owned.push(drop.id); save.skin = drop.id; skinIdx = SKINS.findIndex(x => x.id === drop.id); save.newItems.push('pig:' + drop.id); }
    else if (drop.type === 'train') { save.trainOwned.push(drop.id); save.trainSkin = drop.id; save.newItems.push('train:' + drop.id); }
    else if (drop.type === 'boss') { save.bossOwned.push(drop.id); save.bossSkin = drop.id; save.newItems.push('boss:' + drop.id); }
    else { save.carOwned.push(drop.id); save.carSkin = drop.id; save.newItems.push('car:' + drop.id); }
    if (rarityTone(rar)) save.pity = 0;
    track('spins');
    persist();
    playRoulette(drop, rar, refund);
  }
function showCollection() {
    const nw = save.newItems, items = allItems();
    const total = items.length, got = items.filter(x => x.owned).length;
    function cell(x) {
      const st = RARITY_STYLE[x.rarity] || RARITY_STYLE['редкая'], owned = x.owned, isNew = nw.includes(x.type + ':' + x.id);
      return '<div style="position:relative;border:2px solid '+(owned?st.border:'#334155')+';border-radius:10px;background:'+(owned?st.bg:'rgba(30,41,59,.6)')+';padding:8px 4px;display:flex;flex-direction:column;align-items:center;gap:3px;min-height:86px;justify-content:center">'+
        (isNew?'<span style="position:absolute;top:-6px;right:-4px;background:#ef4444;color:#fff;border-radius:6px;padding:1px 4px;font-size:9px;font-weight:900">NEW</span>':'')+
        '<span style="font-size:26px;line-height:1.2;'+(owned?'':'filter:brightness(0) opacity(.5)')+'">'+itemIcon(x.type,x.id)+'</span>'+
        '<span style="font-size:10px;line-height:1.1;font-weight:800;color:'+(owned?'#fff':'#64748b')+'">'+(owned?x.label:'???')+'</span>'+
        '<span style="font-size:9px;font-weight:900;color:'+st.color+'">'+x.rarity+'</span></div>';
    }
    const grid = '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;max-width:340px">';
    let h = '<h1>📖 Коллекция</h1><p style="font-weight:800">Собрано '+got+'/'+total+'</p>';
    h += '<div style="width:100%;max-width:340px;height:10px;border-radius:6px;background:#1e293b;overflow:hidden"><div style="height:100%;width:'+Math.round(got/total*100)+'%;background:linear-gradient(90deg,#f472b6,#facc15)"></div></div>';
    h += '<p style="font-size:12px;line-height:2">';
    RARITY_CHANCE.forEach(function(r) { const c = itemsOf(r.rarity); h += rarityTag(r.rarity) + ' ' + c[0] + '/' + c[1] + ' &nbsp; '; });
    h += '</p>';
    [['pig','🐷 Свинки'],['train','🚆 Поезда'],['car','🚗 Машины'],['boss','👹 Боссы']].forEach(function(sec) {
      const list = items.filter(x => x.type === sec[0]);
      h += '<h3>' + sec[1] + ' · ' + list.filter(x => x.owned).length + '/' + list.length + '</h3>' + grid + list.map(cell).join('') + '</div>';
    });
    show(h + btn('shop','🎨 Скины') + btn('roulette','🎰 Рулетка') + btn('back','Назад','main'));
    clearNew('pig'); clearNew('train'); clearNew('car'); clearNew('boss');
  }
  
function dailyInfo() {
    const today = dayKey(), y = new Date(); y.setDate(y.getDate() - 1);
    const claimed = save.lastLogin === today, cont = save.lastLogin === dayKey(y);
    const nextStreak = claimed ? save.streak : (cont ? save.streak + 1 : 1);
    return { claimed: claimed, streak: nextStreak, day: ((nextStreak - 1) % 7) + 1 };
  }
  function dailyPanel() {
    const d = dailyInfo();
    let dots = '';
    for (let i = 1; i <= 7; i++) {
      const done = d.claimed ? i <= d.day : i < d.day, cur = !d.claimed && i === d.day;
      dots += '<div style="width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:'+(i===7?'16':'11')+'px;font-weight:900;'+
        (done?'background:#16a34a;border:2px solid #4ade80;':cur?'background:#854d0e;border:2px solid #facc15;box-shadow:0 0 10px rgba(250,204,21,.5);':'background:#1e293b;border:2px solid #334155;color:#94a3b8;')+'">'+(done?'✓':(i===7?'🎁':DAILY_REWARD[i-1]))+'</div>';
    }
    const title = d.claimed ? '✅ Награда за сегодня получена' : '🎁 Ежедневная награда';
    const sub = d.claimed ? 'Серия: '+save.streak+' дн. Возвращайся завтра!' : 'Серия: '+d.streak+' дн. · сегодня '+(d.day===7?'<b>'+DAILY_REWARD[6]+' 🪙 + бесплатный прокрут!</b>':'<b>🪙 '+DAILY_REWARD[d.day-1]+'</b>');
    return '<div style="width:100%;max-width:320px;padding:10px;border:2px solid '+(d.claimed?'#334155':'#facc15')+';border-radius:12px;background:rgba(250,204,21,.07)"><b style="color:#fde68a">'+title+'</b><p style="font-size:12px;margin:5px 0 8px;color:#cbd5e1">'+sub+'</p><div style="display:flex;gap:4px;justify-content:center;margin-bottom:'+(d.claimed?'0':'8px')+'">'+dots+'</div>'+(d.claimed?'':btn('daily-claim','Забрать награду','main'))+'</div>';
  }
  function claimDaily() {
    const d = dailyInfo(); if (d.claimed) return;
    save.streak = d.streak; save.lastLogin = dayKey();
    save.coins += DAILY_REWARD[d.day - 1];
    if (d.day === 7) save.freeSpinAt = 0;
    persist(); haptic('success'); playTone(660, 'triangle', 0.15, 0.18); setTimeout(() => playTone(880, 'triangle', 0.2, 0.18), 120);
  }
  function showOver() {
    mode = 'over-screen'; started = false; backTo = 'over'; submitScore(); persist();
    show('<h1>Поезд опустел</h1><p>Дистанция: ' + fmt(distance) + ' км<br>Заработано: 🪙 ' + earned + '<br>Рекорд: ' + fmt(bestDistance) + ' км</p>' +
      btn('start', 'Играть снова', 'main') + btn('top', '🏆 Таблица лидеров') + btn('shop', '🎨 Скины') + btn('menu', 'В меню'));
  }
  // ===== Таблица лидеров =====
  // Пусто = тот же сервер, что отдаёт эту страницу (server.js). Если игра лежит на другом хосте: 'https://твой-сервер.com'
  const API_BASE = 'https://sapsan-game-api.nzabolotnev351.workers.dev';
  const tgUser = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
  let lastSubmittedTrain = 0, lastSubmittedEscape = 0, topToken = 0;
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function submitScore() {
    const trainScore = Math.floor(bestDistance);
    const escapeScore = Math.floor(bestEscapeDistance);
    if (!tg || !tg.initData || (trainScore <= lastSubmittedTrain && escapeScore <= lastSubmittedEscape)) return Promise.resolve();
    const prevTrain = lastSubmittedTrain, prevEscape = lastSubmittedEscape;
    lastSubmittedTrain = Math.max(lastSubmittedTrain, trainScore);
    lastSubmittedEscape = Math.max(lastSubmittedEscape, escapeScore);
    return fetch(API_BASE + '/api/score', {
      method: 'POST', keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ initData: tg.initData, score: trainScore, escapeScore: escapeScore })
    }).then(function(r) { if (!r.ok) throw new Error('bad'); }).catch(function() { lastSubmittedTrain = prevTrain; lastSubmittedEscape = prevEscape; });
  }

  function lbRow(r, rank, me) {
    const name = r.name || r.username || 'Игрок';
    return '<div class="lb-row' + (me ? ' me' : '') + '"><div class="lb-rank">' + rank + '</div>' +
      '<div class="lb-av">' + esc(name.trim().charAt(0).toUpperCase()) +
      (r.photo ? '<img src="' + esc(r.photo) + '" alt="" referrerpolicy="no-referrer" onerror="this.remove()">' : '') + '</div>' +
      '<div class="lb-name"><b' + (r.rainbow || r.nameColor === 'rainbow' ? ' class="lb-rainbow"' : /^#[0-9a-f]{6}$/i.test(r.nameColor || '') ? ' style="color:' + r.nameColor + '"' : '') + '>' + esc(name) + '</b>' + (r.username ? '<small>@' + esc(r.username) + '</small>' : '') + '</div>' +
      '<div class="lb-score"><small>🚆 ' + fmt(r.score || 0) + ' км</small><br><small>🚗 ' + fmt(r.escapeScore || 0) + ' м</small><br><b>★ ' + fmt(r.bestScore || Math.max(r.score || 0, r.escapeScore || 0)) + '</b></div></div>';
  }

  function showTop() {
    if (mode === 'play' || mode === 'boss' || mode === 'escape') { resumeMode = mode; backTo = 'menu'; }
    mode = 'menu';
    const token = ++topToken, myId = tgUser ? tgUser.id : null;
    const meRow = { name: tgUser ? ((tgUser.first_name || '') + ' ' + (tgUser.last_name || '')).trim() : 'Ты', username: tgUser && tgUser.username, photo: tgUser && tgUser.photo_url, score: Math.floor(bestDistance), escapeScore: Math.floor(bestEscapeDistance), bestScore: Math.max(Math.floor(bestDistance), Math.floor(bestEscapeDistance)) };
    show('<h1>🏆 Лидеры двух игр</h1><p>Загрузка…</p>' + btn('back', 'Назад', 'main'));
    submitScore().then(function() { return fetch(API_BASE + '/api/top'); })
      .then(function(r) { if (!r.ok) throw new Error('bad'); return r.json(); })
      .then(function(list) {
        if (token !== topToken || mode !== 'menu') return;
        let h = '<h1>🏆 Лидеры двух игр</h1><p>Сортировка по самому большому рекорду: 🚆 поезд (км) или 🚗 машинка (м).</p><div class="lb-list">';
        list.forEach(function(r, i) { h += lbRow(r, i + 1, myId != null && String(r.id) === String(myId)); });
        if (!list.length) h += '<p>Пока никого нет. Стань первым!</p>';
        if (myId != null && !list.some(function(r) { return String(r.id) === String(myId); })) h += lbRow(meRow, '—', true);
        h += '</div>';
        if (!tg || !tg.initData) h += '<p style="font-size:12px;color:#94a3b8">Открой игру в Telegram, чтобы попасть в таблицу</p>';
        show(h + btn('back', 'Назад', 'main'));
      })
      .catch(function() {
        if (token !== topToken || mode !== 'menu') return;
        show('<h1>🏆 Лидеры</h1><p>Таблица пока недоступна — нет связи с сервером.</p><div class="lb-list">' + lbRow(meRow, '—', true) + '</div>' + btn('back', 'Назад', 'main'));
      });
  }
  setTimeout(submitScore, 1500);

  function refreshOnlineCount() {
    fetch(API_BASE + '/api/online').then(r=>r.ok?r.json():Promise.reject()).then(d=>{
      const el=document.getElementById('onlineCount'); if(el) el.textContent='Сейчас в игре: '+(Number(d.online)||0);
    }).catch(()=>{ const el=document.getElementById('onlineCount'); if(el) el.textContent='Онлайн: недоступен'; });
  }
  function sendPresence() {
    if (!tg || !tg.initData) return;
    fetch(API_BASE + '/api/presence',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:tg.initData})}).catch(()=>{});
  }
  sendPresence(); setInterval(sendPresence,60000);


  screen.addEventListener('click', function(e) {
    const b = e.target.closest('button');
    if (!b) return;
    const [act, id] = b.dataset.act.split(':');
    if (act === 'start') startGame();
    else if (act === 'escape-start') startEscape();
    else if (act === 'resume') { mode = resumeMode; screen.classList.remove('show'); }
    else if (act === 'top') showTop();
    else if (act === 'menu') showMenu();
    else if (act === 'shop') showShop();
    else if (act === 'skins') ({shop:showShop, trains:showTrains, cars:showCars, bosses:showBosses})[skinTab]();
    else if (act === 'bosses') showBosses();
    else if (act === 'boss') pickBoss(id);
    else if (act === 'roulette') showRoulette();
    else if (act === 'gym') showGym();
    else if (act === 'trains') showTrains();
    else if (act === 'collection') showCollection();
    else if (act === 'cars') showCars();
    else if (act === 'car') { if (save.carOwned.includes(id)) save.carSkin = id; persist(); showCars(); }
    else if (act === 'quests') showQuests();
    else if (act === 'quest-claim') { claimQuest(Number(id)); showQuests(); }
    else if (act === 'achievements') showAchievements();
    else if (act === 'sfilter') { shopFilter = id || 'all'; showShop(); }
    else if (act === 'daily-claim') { claimDaily(); showMenu(); }
    else if (act === 'spin-skip') { if (spinFinish) spinFinish(); }
    else if (act === 'spin-free') doSpin(true);
    else if (act === 'spin-paid') doSpin(false);
    else if (act === 'ad-reward') watchRewardAd();
    else if (act === 'gym-buy') { const up = UPGRADES[id]; if (up) { const lv = Number(save[id]) || 0, cost = up.prices[lv]; if (cost && save.coins >= cost) { save.coins -= cost; save[id] = lv + 1; persist(); haptic('medium'); } } showGym(); }
    else if (act === 'train') { if (save.trainOwned.includes(id)) save.trainSkin=id; persist(); showTrains(); }
    else if (act === 'back') { if (backTo === 'over') showOver(); else if (backTo === 'escape-over') showEscapeOver(); else { mode = 'menu'; showMenu(); } }
    else {
      if (act === 'up') { const p = UPGRADES[id].prices[save[id]]; if (p && save.coins >= p) { save.coins -= p; save[id]++; } }
      if (act === 'skin') {
        if (!save.owned.includes(id) && save.coins >= skinPrice(id)) { save.coins -= skinPrice(id); save.owned.push(id); }
        if (save.owned.includes(id)) { save.skin = id; skinIdx = SKINS.findIndex(k => k.id === id); }
      }
      persist(); showShop();
    }
  });
  document.getElementById('menuBtn').addEventListener('click', showMenu);
  document.getElementById('topBtn').addEventListener('click', showTop);

  soundBtn.addEventListener('click', function() {
    soundEnabled = !soundEnabled;
    soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
    if (soundEnabled) initAudio();
  });

  let lastTime = performance.now();

  function updateDroneChatter(dt) {
    if (droneReactionTimer > 0) {
      droneReactionTimer = Math.max(0, droneReactionTimer - dt);
      if (droneReactionTimer === 0) drones.forEach(function(d) { d.chatter = 0.2 + Math.random() * 1.2; });
      return;
    }
    drones.forEach(function(d) {
      d.chatter -= dt;
      if (d.chatter <= 0) {
        d.text = dronePhrases[Math.floor(Math.random() * dronePhrases.length)];
        d.chatter = 2.8 + Math.random() * 3.8;
      }
    });
  }

  function update(dt) {
    updateDroneChatter(dt);
    if (isDucking && !wasDucking) track('ducks');
    wasDucking = isDucking;
    if (doubleTimer > 0) doubleTimer = Math.max(0, doubleTimer - dt);
    if (magnetTimer > 0) magnetTimer = Math.max(0, magnetTimer - dt);
    if (mode === 'escape') { updateEscape(dt); return; }
    if (slowmoCooldown > 0) {
      slowmoCooldown = Math.max(0, slowmoCooldown - dt);
      slowBtn.disabled = true;
      slowHint.textContent = Math.ceil(slowmoCooldown) + ' сек';
    } else if (slowmoTimer > 0) {
      slowBtn.disabled = true;
      slowHint.textContent = 'Активно!';
    } else {
      slowBtn.disabled = false;
      slowHint.textContent = 'Готово';
    }

    const timeScale = slowmoTimer > 0 ? 0.38 : 1.0;
    if (slowmoTimer > 0) slowmoTimer = Math.max(0, slowmoTimer - dt);
    if (boostTimer > 0) boostTimer = Math.max(0, boostTimer - dt);
    if (shieldTimer > 0) shieldTimer = Math.max(0, shieldTimer - dt);
    if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);

    const effDt = dt * timeScale;
    jumpTimer = Math.max(0, jumpTimer - effDt);
    boostCd = Math.max(0, boostCd - dt);
    boostBtn.textContent = boostCd > 0 ? '⚡ ' + Math.floor(Math.ceil(boostCd) / 60) + ':' + String(Math.ceil(boostCd) % 60).padStart(2, '0') : '⚡ ГИПЕРРАЗГОН';
    stamina = isDucking ? Math.max(0, stamina - dt) : Math.min(2.5, stamina + dt * 0.7);
    if (stamina <= 0) tired = true;
    if (stamina > 1) tired = false;
    isDucking = duckHeld && !tired && jumpTimer <= 0;
    duckBtn.classList.toggle('active', isDucking);
    duckBtn.style.opacity = tired ? 0.4 : 0.5 + stamina / 5;

    const level = Math.floor(distance / KM_PER_LEVEL) + 1;
    const loc = LOCATIONS[(level - 1) % LOCATIONS.length];
    document.getElementById('locBanner').textContent = 'Ур. ' + level + ' • ' + loc.name;

    thrust = Math.min(100, 55 + distance / 5000);
    const speedMultiplier = 1 + (boostTimer > 0 ? 0.75 : 0);
    const currentSpeed = mode === 'boss' ? 0 : (thrust * 3.0) * speedMultiplier;
    const aliveCount = pigs.filter(function(p) { return p.alive; }).length;

    if (aliveCount > 0 && mode === 'play') {
      const d0 = distance; distance += (currentSpeed * effDt) * 18; track('trainKm', distance - d0);
      if (aliveCount === 10 && distance >= 300000 && !save.stats.flawless) save.stats.flawless = 1;
      if (distance > bestDistance) {
        bestDistance = distance;
        localStorage.setItem('sapsan_best_km', Math.floor(bestDistance));
        document.getElementById('bestVal').textContent = fmt(bestDistance) + ' км';
      }
    }

    while (paid < Math.floor(distance / TRAIN_STEP_KM)) {
      const km = ++paid * TRAIN_STEP_KM;
      giveCoins(Math.min(TRAIN_MAX, TRAIN_BASE + TRAIN_GROW * Math.floor(km / TRAIN_GROW_KM)));
      if (km % BIG_STEP_KM === 0) toast('🏁 ' + fmt(km) + ' км: +' + giveCoins(BIG_BONUS) + ' 🪙');
    }
    if (mode === 'play') {
      if (distance >= bossAt && aliveCount > 0) startBoss();
      else updateTurn(effDt);
    }
    if (mode === 'boss') updateBoss(effDt);
    if ((mode === 'play' || mode === 'boss') && !pigs.some(p => p.alive)) { mode = 'over'; overTimer = 1.2; bonuses = []; obstacles = []; }
    if (mode === 'over' && (overTimer -= dt) <= 0) showOver();
    document.getElementById('distVal').textContent = fmt(distance) + ' км';
    document.getElementById('pigsVal').textContent = aliveCount + ' / 10';

    cityOffset = (cityOffset + currentSpeed * 0.45 * effDt) % 600;
    railOffset = (railOffset + currentSpeed * 2.4 * effDt) % 60;

    if (mode === 'play' && turning > 0 && Math.random() < 0.8) spawnParticles(W * 0.18 + Math.random() * W * 0.5, roofY() + TRAIN_H, '#fbbf24', 2, 0.7);
    if (mode === 'play' && boostTimer > 0 && Math.random() < 0.75) spawnParticles(W * 0.12, roofY() + TRAIN_H, '#38bdf8', 3, 1.2);
    if (mode === 'play' && Math.random() < (boostTimer > 0 ? 0.9 : 0.45)) {
      spawnParticles(W * 0.15 + Math.random() * W * 0.55, H * 0.76, boostTimer > 0 ? '#38bdf8' : '#facc15', 1, 0.7);
    }

    const windForce = mode === 'boss' ? 0 : (thrust * 0.85) + (boostTimer > 0 ? 28 : 0);
    // Ветер влияет только на покачивание. Потеря свинок проверяется отдельно,
    // один раз за поворот, а не накапливается постоянно во время поездки.
    pigs.forEach(function(pig) {
      if (!pig.alive) return;
      pig.wobble += effDt * (8 + windForce * 0.15);
      pig.risk = 0;
    });

    nextObstacleTimer -= effDt;
    if (mode === 'play' && !warnTimer && !turning && nextObstacleTimer <= 0 && aliveCount > 0) {
      const types = OBS_TYPES;
      const type = types[Math.floor(Math.random() * types.length)];
      obstacles.push({
        x: W + Math.max(180, W * 0.42),
        type: type,
        hit: {}
      });
      const minGap = Math.max(1.25, 2.5 - (Math.min(level, MAX_HARD_LEVEL) - 1) * 0.18);
      nextObstacleTimer = Math.max(1.05, minGap - 0.25) + Math.random() * 0.8;
    }

    nextBonusTimer -= effDt;
    if (mode === 'play' && nextBonusTimer <= 0 && aliveCount > 0) {
      const bTypes = ['pig', 'shield', 'gold', 'coin', 'coin', 'x2', 'magnet'];
      const bType = bTypes[Math.floor(Math.random() * bTypes.length)];
      bonuses.push({
        x: W + 40,
        y: H * 0.74 - 42,
        type: bType,
        phase: Math.random() * Math.PI * 2
      });
      nextBonusTimer = 4.2 + Math.random() * 2.5;
    }

    const obsSpeed = (mode === 'boss' ? 230 : currentSpeed * 1.95) * W / 400;
    obsV = obsSpeed;
    const trainLeft = W * 0.07;
    const trainRight = W * 0.74;

    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obs = obstacles[i];
      const prevX = obs.x;
      obs.x -= obsSpeed * effDt;
      // У каждой свинки свой хитбокс: препятствие задевает только тех, над кем проехало,
      // пока игрок не успел пригнуться/прыгнуть. Каждая свинка получает удар не больше одного раза.
      if (shieldTimer <= 0) {
        const reach = OBS_HALF[obs.type] + 15 * pigScale();
        pigs.forEach(function(p) {
          if (!p.alive || obs.hit[p.slot]) return;
          const px = pigX(p);
          // Проверяем пересечение за весь кадр, а не только положение препятствия
          // после перемещения. Это особенно важно в слоу-мо и на высокой скорости.
          if (px < Math.min(obs.x, prevX) - reach || px > Math.max(obs.x, prevX) + reach) return;
          const span = prevX - obs.x;
          const crossing = span > 0 ? Math.max(0, Math.min(1, (prevX - px) / span)) : 1;
          // Если свинка не прыгала, остаток прыжка строго равен нулю.
          // Иначе формула ошибочно считала её «ещё в прыжке» почти весь кадр,
          // из-за чего пригибание никогда не засчитывалось.
          const jumpRemainingAtCrossing = jumpTimer > 0
            ? Math.min(jumpDur, jumpTimer + effDt * (1 - crossing))
            : 0;
          const liftAtCrossing = jumpRemainingAtCrossing > 0
            ? Math.min(1, Math.sin(Math.PI * jumpRemainingAtCrossing / jumpDur) * 2.5) * JUMP_MAX : 0;
          // Низкую балку можно пройти только пригнувшись на земле.
          // Если прыжок ещё активен в момент пересечения — пригибание не засчитывается.
          const duckingAtCrossing = duckHeld && !tired && jumpRemainingAtCrossing <= 0;
          const avoided = isJumpType(obs.type) ? liftAtCrossing >= JUMP_CLEAR : (isDuckType(obs.type) && duckingAtCrossing);
          if (avoided) return;
          obs.hit[p.slot] = true;
          if (mode === 'boss') hurt(p, 35); else ejectPig(p, 'ГОЛДА!');
        });
      }

      if (obs.x < -80) obstacles.splice(i, 1);
    }

    const near = obstacles.find(o => o.x > W * 0.09 && o.x - pigX({ slot: 9 }) < Math.max(obsSpeed * 2.0, W * 0.58));
    duckBtn.style.outline = near && !isJumpType(near.type) ? '3px solid #fff' : '';
    jumpBtn.style.outline = near && isJumpType(near.type) ? '3px solid #fff' : '';
    gripBtn.style.outline = warnTimer > 0 || turning > 0 ? '3px solid #fff' : '';

    for (let i = bonuses.length - 1; i >= 0; i--) {
      const b = bonuses[i];
      b.x -= obsSpeed * 0.85 * effDt * (magnetTimer > 0 && b.x < W * 0.95 ? 2.6 : 1);
      b.phase += effDt * 5;

      if ((magnetTimer > 0 || !isDucking) && b.x > trainLeft && b.x < trainRight + 20) {
        if (b.type === 'pig') {
          const deadPig = pigs.find(function(p) { return !p.alive; });
          if (deadPig) {
            deadPig.alive = true;
            deadPig.risk = 0;
            deadPig.hp = maxHp(); deadPig.weapon = null;
          } else {
            distance += 5000;
          }
          spawnParticles(b.x, b.y, '#f472b6', 16);
        } else if (b.type === 'shield') {
          shieldTimer = 3.5;
          spawnParticles(b.x, b.y, '#38bdf8', 16);
        } else if (b.type === 'gold') {
          distance += 10000;
          spawnParticles(b.x, b.y, '#facc15', 20);
        } else if (b.type === 'coin') {
          const got = giveCoins(10);
          floaters.push({ x: b.x, y: b.y, text: '+' + got + ' 🪙', life: 1.1 });
          spawnParticles(b.x, b.y, '#fbbf24', 12);
        } else if (b.type === 'x2') {
          doubleTimer = BONUS_TIME.x2;
          floaters.push({ x: b.x, y: b.y, text: '×2 монеты!', life: 1.4 });
          spawnParticles(b.x, b.y, '#4ade80', 18);
        } else if (b.type === 'magnet') {
          magnetTimer = BONUS_TIME.magnet;
          floaters.push({ x: b.x, y: b.y, text: '🧲 магнит!', life: 1.4 });
          spawnParticles(b.x, b.y, '#f87171', 18);
        }
        track('bonuses');
        sfx.bonus();
        haptic('success');
        bonuses.splice(i, 1);
        continue;
      }

      if (b.x < -50) bonuses.splice(i, 1);
    }

    for (let i = floaters.length - 1; i >= 0; i--) { floaters[i].life -= dt; floaters[i].y -= 34 * dt; if (floaters[i].life <= 0) floaters.splice(i, 1); }
    for (let i = flyingPigs.length - 1; i >= 0; i--) {
      const fp = flyingPigs[i];
      fp.x += fp.vx * effDt;
      fp.y += fp.vy * effDt;
      fp.vy += 420 * effDt;
      fp.rot += fp.vrot * effDt;
      if (fp.y > H + 100 || fp.x < -150) flyingPigs.splice(i, 1);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * effDt;
      p.y += p.vy * effDt;
      p.life -= effDt;
      if (p.life <= 0) particles.splice(i, 1);
    }
  }

  function updateEscape(dt) {
    const alive = pigs.filter(p => p.alive);
    escapeRun.boostTimer = Math.max(0, escapeRun.boostTimer - dt);
    escapeRun.boostCooldown = Math.max(0, escapeRun.boostCooldown - dt);
    escapeRun.speed = Math.min(560, 330 + escapeRun.distance * 0.012) * (escapeRun.boostTimer > 0 ? 1.75 : 1);
    boostBtn.textContent = escapeRun.boostTimer > 0 ? '⚡ УСКОРЕНИЕ ' + Math.ceil(escapeRun.boostTimer) + 'с' : escapeRun.boostCooldown > 0 ? '⏳ ' + Math.ceil(escapeRun.boostCooldown) + 'с' : '⚡ УСКОРЕНИЕ (' + (5 + (save.boostlvl || 0)) + ' СЕК)';
    boostBtn.disabled = escapeRun.boostCooldown > 0;
    { const e0 = escapeRun.distance; escapeRun.distance += escapeRun.speed * dt * 0.1; track('escapeM', escapeRun.distance - e0); }
    escapeRun.carPulse += dt * 5;
    escapeRun.spawn -= dt;
    jumpTimer = Math.max(0, jumpTimer - dt);
    isDucking = duckHeld && jumpTimer <= 0;
    duckBtn.classList.toggle('active', isDucking);
    if (escapeRun.spawn <= 0) {
      const type = ESCAPE_OBS[Math.floor(Math.random() * ESCAPE_OBS.length)];
      escapeRun.obstacles.push({ x: W + Math.max(180, W * 0.42), type: type, hit: false });
      escapeRun.spawn = Math.max(0.82, 1.55 - escapeRun.distance / 5000) + Math.random() * 0.55;
    }
    for (let i = escapeRun.obstacles.length - 1; i >= 0; i--) {
      const ob = escapeRun.obstacles[i], prev = ob.x;
      ob.x -= escapeRun.speed * dt;
      if (!ob.hit && prev >= W * 0.29 && ob.x <= W * 0.29 + 24) {
        const needsJump = ob.type !== 'gate';
        const lift = jumpTimer > 0 ? Math.sin(Math.PI * jumpTimer / jumpDur) * 2.5 * JUMP_MAX : 0;
        const avoided = needsJump ? lift >= JUMP_CLEAR : isDucking;
        if (!avoided) {
          ob.hit = true;
          const victim = pigs.slice().reverse().find(p => p.alive);
          if (victim) { victim.alive = false; escapeRun.hit++; haptic('error'); shakeTime = 0.32; spawnParticles(W * 0.29, H * 0.72, '#fb7185', 30, 1.8); spawnParticles(W * 0.29, H * 0.72, '#facc15', 18, 1.4); }
        }
      }
      if (ob.x < -90) escapeRun.obstacles.splice(i, 1);
    }
    while (escapeRun.coinsPaid < Math.floor(escapeRun.distance / CAR_STEP_M)) {
      const m = ++escapeRun.coinsPaid * CAR_STEP_M;
      giveCoins(Math.min(CAR_MAX, CAR_BASE + CAR_GROW * Math.floor(m / CAR_GROW_M)));
    }
    document.getElementById('distVal').textContent = fmt(escapeRun.distance) + ' м';
    document.getElementById('pigsVal').textContent = alive.length + ' / 10';
    document.getElementById('locBanner').textContent = '🚗 МАШИНА ПОЗАДИ • ' + fmt(escapeRun.distance) + ' м';
    if (!alive.length) { showEscapeOver(); }
  }

  function maxHp() { return 100 + save.hp * 25; }
  function hurt(pig, n) {
    pig.hp -= n; shakeTime = 0.2; haptic('medium');
    if (pig.hp <= 0) ejectPig(pig, 'ОЙ!');
  }
  function pigX(p) { return W * 0.09 + p.slot * gap(); }

  function updateTurn(dt) {
    if (turning > 0) {
      // Риск потери проверяется только один раз за поворот:
      // без прокачанной хватки — 10% на потерю 1–2 свинок.
      if (!turnLossResolved) {
        turnLossResolved = true;
        if ((Number(save.grip) || 0) === 0 && !isGripping && shieldTimer <= 0 && Math.random() < 0.10) {
          const alive = pigs.filter(p => p.alive);
          const count = Math.min(alive.length, Math.random() < 0.5 ? 1 : 2);
          alive.sort(() => Math.random() - 0.5).slice(0, count).forEach(p => ejectPig(p, 'УЛЕТЕЛ!'));
        }
      }
      turning = Math.max(0, turning - dt);
    } else if (warnTimer > 0) {
      warnTimer = Math.max(0, warnTimer - dt);
      if (!warnTimer) { turning = 2.2; turnLossResolved = false; }
    } else if ((turnTimer -= dt) <= 0) {
      warnTimer = 2.5; obstacles = []; turnTimer = 18 + Math.random() * 10;
      haptic('heavy'); playTone(880, 'square', 0.3);
    }
  }

  function startBoss() {
    mode = 'boss'; bossCount++;
    const hp = 600 + bossCount * 300;
    boss = { hp: hp, max: hp, attack: 2.5 };
    obstacles = []; bonuses = []; items = []; itemTimer = 0.5;
    boostTimer = warnTimer = turning = 0;
    pigs.forEach(p => { p.hp = maxHp(); p.weapon = null; p.cd = Math.random(); p.risk = 0; });
    playTone(90, 'sawtooth', 0.8, 0.2);
  }

  function updateBoss(dt) {
    const alive = pigs.filter(p => p.alive);
    if (!alive.length) return;
    if ((itemTimer -= dt) <= 0) {
      const target = alive.find(p => !p.weapon) || alive[Math.floor(Math.random() * alive.length)];
      items.push({ pig: target, y: 0, type: Math.random() < 0.2 ? 'heart' : Math.random() < 0.5 ? 'sword' : 'gun' });
      itemTimer = 1.1;
    }
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      it.y += 220 * dt;
      if (it.y >= H * 0.76 - 60) {
        if (it.pig.alive) {
          if (it.type === 'heart') it.pig.hp = Math.min(maxHp(), it.pig.hp + 40);
          else it.pig.weapon = it.type;
          sfx.bonus();
        }
        items.splice(i, 1);
      }
    }
    alive.forEach(p => {
      if ((p.cd -= dt) > 0) return;
      p.cd = 1;
      boss.hp -= (p.weapon === 'gun' ? 12 : p.weapon === 'sword' ? 9 : 2) * (1 + save.dmg * 0.25);
      spawnParticles(W * 0.84, H * 0.36, p.weapon ? '#facc15' : '#f472b6', 4, 0.6);
    });
    if ((boss.attack -= dt) <= 0) {
      obstacles.push({ x: W + 20, type: OBS_TYPES[Math.floor(Math.random() * OBS_TYPES.length)], hit: {} });
      boss.attack = Math.max(1.4, 2.4 - bossCount * 0.2);
    }
    if (boss.hp <= 0) {
      giveCoins(BOSS_REWARD); track('bosses'); checkAchievements();
      spawnParticles(W * 0.84, H * 0.36, '#fb923c', 60, 1.8);
      sfx.boost(); haptic('success');
      boss = null; items = []; obstacles = [];
      mode = 'play'; bossAt = distance + BOSS_EVERY_KM; turnTimer = 12;
    }
  }

  function drawExtras(trainY) {
    ctx.textAlign = 'center';
    if (boss) {
      const x = W * 0.84, y = H * 0.36;
      const bs = BOSS_BY_ID[save.bossSkin] || BOSS_SKINS[0];
      ctx.save();
      if (bs.glow) { ctx.shadowColor = bs.glow; ctx.shadowBlur = 24; }
      ctx.fillStyle = bs.body;
      ctx.beginPath(); ctx.roundRect(x - 36, y - 40, 72, 90, 20); ctx.fill();
      ctx.shadowBlur = 0;
      const tri = (ax, ay, bx, by, cx, cy) => { ctx.beginPath(); ctx.moveTo(x + ax, y + ay); ctx.lineTo(x + bx, y + by); ctx.lineTo(x + cx, y + cy); ctx.fill(); };
      if (bs.fx === 'horns') { ctx.fillStyle = '#f8fafc'; tri(-30, -30, -34, -62, -14, -39); tri(30, -30, 34, -62, 14, -39); }
      if (bs.fx === 'crown') { ctx.fillStyle = '#fde047'; tri(-26, -40, -24, -66, -6, -40); tri(-14, -40, 0, -72, 14, -40); tri(6, -40, 24, -66, 26, -40); }
      if (bs.fx === 'antenna') { ctx.fillStyle = '#cbd5e1'; ctx.fillRect(x - 2, y - 60, 4, 21); ctx.fillStyle = bs.eye; ctx.fillRect(x - 5, y - 66, 10, 8); }
      ctx.fillStyle = bs.eye;
      ctx.fillRect(x - 22, y - 18, 14, 7); ctx.fillRect(x + 8, y - 18, 14, 7);
      ctx.fillRect(x - 20, y + 14, 40, 5);
      ctx.restore();
      ctx.fillStyle = '#334155'; ctx.fillRect(W * 0.15, 44, W * 0.7, 10);
      ctx.fillStyle = '#ef4444'; ctx.fillRect(W * 0.15, 44, W * 0.7 * Math.max(0, boss.hp / boss.max), 10);
      pigs.forEach(p => {
        if (!p.alive) return;
        const x = pigX(p), top = trainY - 66 - (p.slot % 2) * 8;
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(x - 8, top, 16 * Math.max(0, p.hp / maxHp()), 4);
        ctx.font = '13px sans-serif';
        if (p.weapon) ctx.fillText(p.weapon === 'gun' ? '🔫' : '🗡️', x, top - 3);
      });
      ctx.font = '22px sans-serif';
      items.forEach(it => ctx.fillText(it.type === 'heart' ? '❤️' : it.type === 'gun' ? '🔫' : '🗡️', pigX(it.pig), it.y));
    }
    if (warnTimer > 0 || turning > 0) {
      ctx.fillStyle = turning > 0 ? '#ef4444' : '#facc15';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(turning > 0 ? '↪ ДЕРЖИСЬ!' : '⚠ Скоро поворот, держись!', W / 2, 70);
    }
  }

  function drawPig(x, y, scale, ducking, risk, wobble) {
    ctx.save();
    ctx.translate(x, y + (ducking ? 10 : Math.sin(wobble) * (1.5 + risk * 4)));
    ctx.scale(scale, ducking ? scale * 0.62 : scale);

    const skin = SKINS[skinIdx].id;
    const pigCoat = skin === 'pug' ? '#c99a62' : skin === 'arctic' || skin === 'dj_frost' ? '#bfdbfe' : skin === 'samurai' ? '#991b1b' : skin === 'street' ? '#a78bfa' : '#f472b6';
    ctx.fillStyle = skin === 'pug' ? '#7c4a28' : pigCoat;
    ctx.fillRect(-9, 6, 5, 6); ctx.fillRect(5, 6, 5, 6);
    ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(-17, -2, 3.5, -1.2, 2.2); ctx.stroke();
    ctx.fillStyle = skin === 'pug' ? '#c99a62' : skin === 'arctic' || skin === 'dj_frost' ? '#dbeafe' : skin === 'samurai' ? '#b91c1c' : skin === 'street' ? '#8b5cf6' : (risk > 0.65 ? '#fb7185' : '#f472b6');
    ctx.beginPath();
    ctx.ellipse(0, 0, 15, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#500724';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = skin === 'pug' ? '#3f2a22' : skin === 'arctic' || skin === 'dj_frost' ? '#93c5fd' : '#f9a8d4';
    ctx.beginPath();
    ctx.arc(13, -1, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#831843';
    ctx.beginPath();
    ctx.arc(14, -2, 1.1, 0, Math.PI * 2);
    ctx.arc(14, 1, 1.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ec4899';
    ctx.beginPath();
    ctx.moveTo(1, -9);
    ctx.lineTo(5, -15);
    ctx.lineTo(8, -8);
    ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(8, -4, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(8.6, -4, 1.1, 0, Math.PI * 2);
    ctx.fill();

    if (skin === 'pug') {
      // Мопс: тёмная маска, складки на морде и висячие ушки.
      ctx.fillStyle = '#4b3027'; ctx.beginPath(); ctx.ellipse(10, -1, 5.5, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1f2937'; ctx.beginPath(); ctx.ellipse(15, -1, 3.2, 2.4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6b3f2b'; ctx.beginPath(); ctx.ellipse(-5, -8, 4, 6, -.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef3c7'; ctx.font = 'bold 7px sans-serif'; ctx.fillText('૮', -1, 12);
    } else if (skin === 'arctic') {
      // Арктический комплект: меховая шапка, шарф и ледяные очки.
      ctx.fillStyle = '#e0f2fe'; ctx.beginPath(); ctx.arc(6, -12, 8, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(-7, 3, 22, 3); ctx.fillRect(-8, 5, 5, 8);
      ctx.fillStyle = '#0f172a'; ctx.fillRect(4, -6, 10, 3);
      ctx.fillStyle = '#7dd3fc'; ctx.fillRect(1, -20, 12, 2);
    } else if (skin === 'dj_frost') {
      // DJ Холод: большие наушники, ледяные очки и цепь.
      ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(5, -4, 12, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(-7, -5, 4, 8); ctx.fillRect(13, -5, 4, 8);
      ctx.fillStyle = '#0f172a'; ctx.fillRect(3, -6, 11, 3);
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(2, 5, 8, .2, 2.8); ctx.stroke();
      ctx.fillStyle = '#bae6fd'; ctx.font = 'bold 7px sans-serif'; ctx.fillText('DJ', -1, -17);
    } else if (skin === 'samurai') {
      ctx.fillStyle = '#7f1d1d'; ctx.fillRect(-5, -16, 20, 4);
      ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(7, -24); ctx.lineTo(14, -16); ctx.fill();
      ctx.fillStyle = '#111827'; ctx.fillRect(3, -6, 12, 3);
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-5, 5); ctx.lineTo(15, 5); ctx.stroke();
    } else if (skin === 'street') {
      ctx.fillStyle = '#7c3aed'; ctx.beginPath(); ctx.ellipse(6, -13, 11, 4, 0, Math.PI, Math.PI * 2); ctx.fill(); ctx.fillRect(5, -14, 3, 7);
      ctx.fillStyle = '#facc15'; ctx.fillRect(2, 3, 13, 3);
      ctx.fillStyle = '#111827'; ctx.fillRect(4, -6, 10, 3);
    } else if (skin === 'cyber') {
      ctx.fillStyle = '#00f5d4';
      ctx.fillRect(4, -6, 9, 3.5);
    } else if (skin === 'crown') {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(2, -11);
      ctx.lineTo(4, -17);
      ctx.lineTo(7, -13);
      ctx.lineTo(10, -17);
      ctx.lineTo(12, -11);
      ctx.fill();
    } else if (skin === 'astro') {
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(7, -2, 11, 0, Math.PI * 2);
      ctx.stroke();
    } else if (skin === 'ninja') {
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-3, -6, 15, 2.5);
    } else if (skin === 'pirate') {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(8, -4, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (skin === 'cat') {
      // Кошачьи ушки, мордочка и усы поверх базовой свинки.
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.moveTo(-2, -8); ctx.lineTo(0, -19); ctx.lineTo(8, -9);
      ctx.moveTo(7, -9); ctx.lineTo(17, -19); ctx.lineTo(18, -5);
      ctx.fill();
      ctx.fillStyle = '#fda4af';
      ctx.beginPath();
      ctx.moveTo(1, -10); ctx.lineTo(2, -16); ctx.lineTo(6, -10);
      ctx.moveTo(11, -10); ctx.lineTo(16, -16); ctx.lineTo(16, -8);
      ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(17, 0); ctx.lineTo(25, -2); ctx.moveTo(17, 2); ctx.lineTo(25, 4);
      ctx.moveTo(10, 0); ctx.lineTo(3, -2); ctx.moveTo(10, 2); ctx.lineTo(3, 4);
      ctx.stroke();
    } else if (skin === 'headphones') {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(4, -3, 8, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(3, -2, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    if (risk > 0.55) {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(-6, -12 - (risk * 4), 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

function drawCar(carX, carY, st) {
    const w = W * 0.19, h = H * 0.12, t = escapeRun.carPulse, fx = st.fx;
    ctx.save();
    if (fx === 'ghost') ctx.globalAlpha = 0.72;
    if (fx === 'fire') {
      for (let i = 0; i < 5; i++) {
        const fl = 14 + Math.random() * 18 + i * 4;
        ctx.fillStyle = i % 2 ? '#fde047' : '#f97316';
        ctx.beginPath(); ctx.moveTo(carX, carY + 10 + i * 10); ctx.lineTo(carX - fl, carY + 16 + i * 10); ctx.lineTo(carX, carY + 24 + i * 10); ctx.fill();
      }
    }
    if (fx === 'neon') {
      ctx.fillStyle = st.accent; ctx.globalAlpha = 0.35;
      ctx.beginPath(); ctx.ellipse(carX + w / 2, carY + h + 6, w * 0.55, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1; ctx.shadowColor = st.accent; ctx.shadowBlur = 16 + Math.sin(t * 2) * 6;
    }
    ctx.fillStyle = st.body; ctx.beginPath(); ctx.roundRect(carX, carY, w, h, 12); ctx.fill();
    ctx.fillStyle = st.roof; ctx.beginPath(); ctx.moveTo(carX + 12, carY); ctx.lineTo(carX + 30, carY - 24); ctx.lineTo(carX + W * 0.15, carY - 24); ctx.lineTo(carX + W * 0.17, carY); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = st.glass || '#bae6fd'; ctx.fillRect(carX + 38, carY - 19, W * 0.075, 14);
    // отделка по типу машины
    if (fx === 'taxi') {
      for (let k = 0; k < Math.floor((w - 20) / 10); k++) { ctx.fillStyle = k % 2 ? '#fff' : '#111827'; ctx.fillRect(carX + 10 + k * 10, carY + h * 0.5, 10, 6); }
      ctx.fillStyle = '#fef08a'; ctx.fillRect(carX + W * 0.06, carY - 32, 30, 9);
      ctx.fillStyle = '#111827'; ctx.font = 'bold 7px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('TAXI', carX + W * 0.06 + 15, carY - 25);
    } else if (fx === 'police' || fx === 'ambulance') {
      ctx.fillStyle = fx === 'police' ? '#f8fafc' : '#dc2626'; ctx.fillRect(carX + 10, carY + h * 0.45, w - 20, 6);
      const on = Math.floor(t * 2) % 2 === 0;
      ctx.fillStyle = on ? '#ef4444' : (fx === 'police' ? '#3b82f6' : '#fca5a5'); ctx.fillRect(carX + W * 0.07, carY - 32, 15, 8);
      ctx.fillStyle = on ? (fx === 'police' ? '#3b82f6' : '#fca5a5') : '#ef4444'; ctx.fillRect(carX + W * 0.07 + 17, carY - 32, 15, 8);
      if (fx === 'ambulance') { ctx.fillStyle = '#dc2626'; ctx.fillRect(carX + w * 0.45, carY + 12, 7, 22); ctx.fillRect(carX + w * 0.45 - 7, carY + 19, 21, 8); }
    } else if (fx === 'sport') {
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(carX + 10, carY + h * 0.38, w - 20, 5);
      ctx.fillStyle = '#111827'; ctx.fillRect(carX + 2, carY - 12, 6, 14); ctx.fillRect(carX - 6, carY - 15, 30, 5);
    } else if (fx === 'limo') {
      ctx.fillStyle = '#facc15'; ctx.fillRect(carX + 8, carY + h * 0.5, w - 16, 4);
    } else if (fx === 'neon') {
      ctx.fillStyle = st.accent; ctx.fillRect(carX + 8, carY + h * 0.55, w - 16, 3);
    } else if (fx === 'fire') {
      ctx.fillStyle = '#fde047'; ctx.fillRect(carX + 10, carY + h * 0.45, w - 20, 5);
    } else if (fx === 'gold') {
      ctx.fillStyle = '#fff7ed'; ctx.fillRect(carX + 10, carY + h * 0.5, w - 20, 3);
      const sx = carX + ((t * 40) % w), sy = carY + 8 + Math.abs(Math.sin(t)) * 10;
      ctx.fillStyle = '#fff'; ctx.fillRect(sx - 5, sy, 10, 2); ctx.fillRect(sx - 1, sy - 4, 2, 10);
    } else if (fx === 'armor') {
      ctx.fillStyle = '#71717a';
      for (let k = 0; k < Math.floor((w - 16) / 14); k++) { ctx.beginPath(); ctx.arc(carX + 12 + k * 14, carY + h * 0.35, 2.2, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = '#facc15'; ctx.fillRect(carX + 8, carY + h * 0.6, w - 16, 4);
    }
    ctx.fillStyle = '#111827';
    [carX + 28, carX + W * 0.15].forEach(x => {
      ctx.fillStyle = '#111827'; ctx.beginPath(); ctx.arc(x, carY + H * 0.115, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.arc(x, carY + H * 0.115, 4, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = '#fef08a'; ctx.fillRect(carX + W * 0.17, carY + 10, 8, 8);
    ctx.restore();
  }
  
function renderEscape() {
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#0f172a'); sky.addColorStop(0.48, '#1e3a8a'); sky.addColorStop(1, '#7c3aed');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    // Дальний горизонт, силуэты домов, трубы и огни города.
    const horizon = H * 0.53;
    ctx.fillStyle = '#111827';
    for (let i = 0; i < 12; i++) {
      const x = ((i * 113 - escapeRun.distance * 1.15) % (W + 130) + W + 130) % (W + 130) - 65;
      const bh = H * (0.13 + (i % 4) * 0.035);
      ctx.fillRect(x, horizon - bh, 54 + (i % 3) * 9, bh);
      ctx.fillStyle = '#fbbf24';
      for (let wy = horizon - bh + 10; wy < horizon - 7; wy += 16) {
        ctx.fillRect(x + 9, wy, 5, 6); ctx.fillRect(x + 27, wy, 5, 6);
      }
      ctx.fillStyle = '#111827';
      if (i % 3 === 0) { ctx.fillRect(x + 42, horizon - bh - 20, 5, 20); }
    }
    // Фоновые фонари и линии перспективы.
    for (let i = 0; i < 5; i++) {
      const lx = ((i * 170 - escapeRun.distance * 0.8) % (W + 100) + W + 100) % (W + 100) - 50;
      ctx.strokeStyle = 'rgba(226,232,240,0.35)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(lx, horizon - 42); ctx.lineTo(lx, horizon + 4); ctx.stroke();
      ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(lx, horizon - 44, 5, 0, Math.PI * 2); ctx.fill();
    }
    const roadY = H * 0.58;
    ctx.fillStyle = '#1f2937'; ctx.fillRect(0, roadY, W, H - roadY);
    ctx.fillStyle = '#64748b'; ctx.fillRect(0, roadY, W, 5);
    ctx.fillStyle = '#facc15';
    for (let x = -((escapeRun.distance * 5) % 90); x < W; x += 90) ctx.fillRect(x, H * 0.82, 48, 5);
    ctx.fillStyle = 'rgba(148,163,184,0.25)';
    ctx.fillRect(0, H * 0.93, W, 3);
    // Машина преследует стадо.
    const carX = W * 0.045, carY = H * 0.69 + Math.sin(escapeRun.carPulse) * 2;
    drawCar(carX, carY, CAR_BY_ID[save.carSkin] || CAR_SKINS[0]);
    // Свинки бегут группой.
    pigs.forEach((pig, i) => {
      if (!pig.alive) return;
      const px = W * 0.29 + (i % 3) * 17;
      const py = H * 0.72 - Math.floor(i / 3) * 20 - (jumpTimer > 0 ? Math.sin(Math.PI * jumpTimer / jumpDur) * 42 : Math.abs(Math.sin(performance.now() * 0.012 + i)) * 3);
      drawPig(px, py, Math.min(1.05, W / 420), isDucking, 0, performance.now() * 0.01 + i);
    });
    // Препятствия.
    escapeRun.obstacles.forEach(ob => {
      const x = ob.x, y = roadY + H * 0.16;
      ctx.save(); ctx.translate(x, y); ctx.scale(1.45, 1.45); ctx.translate(-x, -y);
      if (ob.type === 'crate' || ob.type === 'barrel') {
        ctx.fillStyle = ob.type === 'crate' ? '#92400e' : '#b45309';
        ctx.beginPath(); ctx.roundRect(x - 20, y - 25, 40, 28, ob.type === 'barrel' ? 12 : 3); ctx.fill();
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3; ctx.strokeRect(x - 17, y - 22, 34, 22);
      } else if (ob.type === 'hurdle') {
        ctx.fillStyle = '#ef4444'; ctx.fillRect(x - 30, y - 19, 60, 9);
        ctx.fillStyle = '#e5e7eb'; ctx.fillRect(x - 25, y - 10, 5, 12); ctx.fillRect(x + 20, y - 10, 5, 12);
      } else if (ob.type === 'puddle') {
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.ellipse(x, y, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 8, y - 4); ctx.lineTo(x, y + 3); ctx.lineTo(x + 8, y - 5); ctx.stroke();
      } else if (ob.type === 'gate') {
        ctx.fillStyle = '#64748b'; ctx.fillRect(x - 28, y - 34, 7, 34); ctx.fillRect(x + 21, y - 34, 7, 34); ctx.fillRect(x - 28, y - 34, 56, 9);
      } else if (ob.type === 'spikes') {
        ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(x - 30, y); ctx.lineTo(x - 20, y - 20); ctx.lineTo(x - 10, y); ctx.lineTo(x, y - 20); ctx.lineTo(x + 10, y); ctx.lineTo(x + 20, y - 20); ctx.lineTo(x + 30, y); ctx.fill();
      }
      ctx.restore();
    });
    ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Пробег: ' + fmt(escapeRun.distance) + ' м', 12, 24);
    ctx.fillText('🐷 ' + pigs.filter(p => p.alive).length + '/10', 12, 44);
    ctx.fillStyle = '#facc15'; ctx.textAlign = 'right'; ctx.fillText('ПРЫГАЙ / ПРИГИБАЙСЯ!', W - 12, 24);
  }

  function render() {
    if (mode === 'escape') { renderEscape(); return; }
    const level = Math.floor(distance / KM_PER_LEVEL) + 1;
    const loc = LOCATIONS[(level - 1) % LOCATIONS.length];

    ctx.save();
    if (shakeTime > 0 || boostTimer > 0) {
      const mag = 1.5;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    if (turning > 0) { ctx.translate(W / 2, H / 2); ctx.rotate(-0.09 * Math.sin(Math.PI * turning / 2.2)); ctx.translate(-W / 2, -H / 2); }
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, loc.sky1);
    grad.addColorStop(1, loc.sky2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    for (let i = 0; i < 18; i++) {
      const sx = ((i * 97 - cityOffset * 0.2) % W + W) % W;
      const sy = (i * 43) % (H * 0.55);
      ctx.fillRect(sx, sy, 2, 2);
    }

    ctx.fillStyle = loc.city;
    for (let x = -cityOffset; x < W + 600; x += 150) {
      ctx.fillRect(x, H * 0.36, 65, H * 0.42);
      ctx.fillRect(x + 75, H * 0.28, 55, H * 0.50);
    }

    if (boostTimer > 0 || thrust > 80) {
      ctx.strokeStyle = loc.accent;
      ctx.lineWidth = boostTimer > 0 ? 2.5 : 1.2;
      ctx.globalAlpha = boostTimer > 0 ? 0.55 : 0.25;
      for (let i = 0; i < 10; i++) {
        const ly = (i * 47 + 30) % (H * 0.75);
        const lx = W - ((railOffset * 14 + i * 190) % (W + 300));
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + (boostTimer > 0 ? 140 : 70), ly);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    const railY = H * 0.76;
    ctx.fillStyle = loc.ground;
    ctx.fillRect(0, railY, W, H - railY);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, railY);
    ctx.lineTo(W, railY);
    ctx.stroke();

    ctx.fillStyle = '#475569';
    for (let rx = -railOffset; rx < W; rx += 60) {
      ctx.fillRect(rx, railY + 2, 26, 4);
    }

    const trainH = TRAIN_H, trainY = railY - 4, roof = trainY - trainH;
    // крыша ровная под всеми свинками, нос начинается только за последней
    const trainX = W * 0.04, trainEnd = W * 0.82, flatEnd = W * 0.742, trainW = trainEnd - trainX;

    if (boostTimer > 0) {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(trainX, trainY - 12);
      ctx.lineTo(trainX - 65 - Math.random() * 35, trainY - 22);
      ctx.lineTo(trainX, trainY - 32);
      ctx.fill();
    }

    // колёсные тележки
    ctx.fillStyle = '#1e293b';
    for (let wx = trainX + 34; wx < flatEnd - 10; wx += 96) {
      ctx.fillRect(wx - 24, trainY - 2, 48, 4);
      [-15, 15].forEach(function(o) { ctx.beginPath(); ctx.arc(wx + o, railY - 4, 5.5, 0, Math.PI * 2); ctx.fill(); });
    }
    ctx.beginPath(); ctx.arc(trainEnd - 22, railY - 4, 5.5, 0, Math.PI * 2); ctx.fill();

    function bodyPath() {
      ctx.beginPath();
      ctx.moveTo(trainX, roof);
      ctx.lineTo(flatEnd, roof);
      ctx.quadraticCurveTo(trainEnd - 6, roof + 4, trainEnd, trainY);
      ctx.lineTo(trainX, trainY);
      ctx.closePath();
    }
    const trainStyle = TRAIN_BY_ID[save.trainSkin] || TRAIN_BY_ID.sapsan;
    const bg = ctx.createLinearGradient(0, roof, 0, trainY);
    bg.addColorStop(0, trainStyle.color); bg.addColorStop(1, trainStyle.dark);
    ctx.fillStyle = bg;
    bodyPath(); ctx.fill();

    ctx.save();
    bodyPath(); ctx.clip();
    // окна и стыки вагонов
    for (let wx = trainX + 14; wx + 30 < flatEnd - 8; wx += 44) {
      ctx.fillStyle = trainStyle.window;
      ctx.beginPath(); ctx.roundRect(wx, roof + 8, 30, 13, 4); ctx.fill();
      ctx.fillStyle = 'rgba(56,189,248,0.35)';
      ctx.fillRect(wx + 3, roof + 10, 24, 4);
    }
    ctx.fillStyle = 'rgba(100,116,139,0.55)';
    for (let wx = trainX + 6 + 132; wx < flatEnd; wx += 132) ctx.fillRect(wx, roof, 2, trainH);
    // У старого метро заметные раздвижные двери и широкие секции; у грузового — панели кузова.
    if (save.trainSkin === 'metro') {
      for (let dx = trainX + 76; dx < flatEnd - 24; dx += 132) {
        ctx.fillStyle = '#475569'; ctx.fillRect(dx, roof + 5, 28, 35);
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.5; ctx.strokeRect(dx, roof + 5, 28, 35);
        ctx.beginPath(); ctx.moveTo(dx + 14, roof + 5); ctx.lineTo(dx + 14, roof + 40); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.fillRect(dx + 3, roof + 23, 3, 5); ctx.fillRect(dx + 22, roof + 23, 3, 5);
      }
    } else if (save.trainSkin === 'cargo') {
      for (let dx = trainX + 8; dx < flatEnd - 18; dx += 42) {
        ctx.strokeStyle = '#a8a29e'; ctx.lineWidth = 1; ctx.strokeRect(dx, roof + 4, 34, 36);
      }
    } else if (save.trainSkin === 'gold') {
      ctx.fillStyle = '#fff7ad';
      for (let dx = trainX + 10; dx < flatEnd - 10; dx += 28) {
        ctx.beginPath(); ctx.arc(dx, trainY - 5, 1.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    // лобовое стекло
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(flatEnd - 8, roof + 8); ctx.lineTo(flatEnd + 8, roof + 8);
    ctx.lineTo(flatEnd + 17, roof + 22); ctx.lineTo(flatEnd - 8, roof + 22);
    ctx.closePath(); ctx.fill();
    // полосы
    ctx.fillStyle = trainStyle.stripe; ctx.fillRect(trainX, trainY - 14, trainW, 4);
    ctx.fillStyle = trainStyle.dark; ctx.fillRect(trainX, trainY - 10, trainW, 10);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 8px sans-serif'; ctx.textAlign = 'left';
    for (let wx = trainX + 10; wx < flatEnd - 50; wx += 132) ctx.fillText(save.trainSkin==='metro'?'МЕТРО':save.trainSkin==='cargo'?'ГРУЗ':save.trainSkin==='tsc'?'ТЦК':'САПСАН', wx, trainY - 2.5);
    if (save.trainSkin === 'tsc') {
      // Флаг: жёлтая полоса сверху, синяя снизу.
      const fx = trainX + 20, fy = roof + 25;
      ctx.fillStyle = '#facc15'; ctx.fillRect(fx, fy, 25, 6);
      ctx.fillStyle = '#2563eb'; ctx.fillRect(fx, fy + 6, 25, 6);
      ctx.strokeStyle = '#e5e7eb'; ctx.lineWidth = 0.8; ctx.strokeRect(fx, fy, 25, 12);
      ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('ТЦК', trainX + trainW * 0.55, roof + 34);
    }
    ctx.restore();
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5; bodyPath(); ctx.stroke();

    // поручень на крыше: тут свинки держатся
    ctx.fillStyle = '#64748b';
    ctx.fillRect(trainX, roof - 2, flatEnd - trainX, 3);

    // фара
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(trainEnd - 4, trainY - 9, 3.5, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = loc.accent;
    ctx.lineWidth = 2.5;
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.ellipse(trainEnd + 6, trainY - 20, 14 + (boostTimer > 0 ? 10 : 0), 42, 0, -Math.PI * 0.55, Math.PI * 0.55);
    ctx.stroke();
    ctx.globalAlpha = 1;

    if (shieldTimer > 0) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.beginPath();
      ctx.roundRect(trainX - 10, roof - 36, trainW + 24, trainH + 40, 24);
      ctx.fill();
      ctx.stroke();
    }

    pigs.forEach(function(pig) {
      if (!pig.alive) return;
      const px = pigX(pig);
      const py = roof - 9 - jumpLift();
      drawPig(px, py, pigScale(), isDucking, pig.risk, pig.wobble);
    });

    flyingPigs.forEach(function(fp) {
      ctx.save();
      ctx.translate(fp.x, fp.y);
      ctx.rotate(fp.rot);
      drawPig(0, 0, 0.9, false, 1, 0);
      ctx.restore();

      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.roundRect(fp.x - 32, fp.y - 36, 64, 20, 8);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(fp.text, fp.x, fp.y - 22);
    });

    obstacles.forEach(function(obs) {
      const roofL = roofY(), t = obs.type, low = isJumpType(t), x = obs.x;
      ctx.lineJoin = 'round';
      if (t === 'sign') {
        // предупреждающая табличка на столбике: нужно ПРЫГНУТЬ
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(x - 2, roofL - 10, 4, 10);
        ctx.fillStyle = '#fff'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x, roofL - 25); ctx.lineTo(x + 13, roofL - 5); ctx.lineTo(x - 13, roofL - 5); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('!', x, roofL - 8);
      } else if (low) {
        // упавшая ветка лежит на крыше: нужно ПРЫГНУТЬ
        [[-14, -4, 14], [0, 2, 18], [14, 6, 13]].forEach(function(t) {
          ctx.strokeStyle = '#92400e'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(x + t[0], roofL - 8); ctx.lineTo(x + t[0] + t[1], roofL - t[2]); ctx.stroke();
          ctx.fillStyle = '#16a34a';
          ctx.beginPath(); ctx.arc(x + t[0] + t[1], roofL - t[2] - 1, 4.5, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = '#78350f'; ctx.strokeStyle = '#1c0a00'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(x - 24, roofL - 13, 48, 13, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#d6a15f';
        ctx.beginPath(); ctx.ellipse(x - 22, roofL - 6.5, 3, 5.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#451a03'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(x - 14, roofL - 9); ctx.lineTo(x + 8, roofL - 9); ctx.moveTo(x - 8, roofL - 4); ctx.lineTo(x + 16, roofL - 4); ctx.stroke();
      } else if (t === 'crate') {
        // Ящик на крыше — перепрыгнуть.
        ctx.fillStyle = '#92400e'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2;
        ctx.fillRect(x - 20, roofL - 24, 40, 24); ctx.strokeRect(x - 20, roofL - 24, 40, 24);
        ctx.strokeStyle = '#d6a15f'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(x - 17, roofL - 21); ctx.lineTo(x + 17, roofL - 3);
        ctx.moveTo(x + 17, roofL - 21); ctx.lineTo(x - 17, roofL - 3); ctx.stroke();
      } else if (t === 'hurdle') {
        // Спортивный барьер — перепрыгнуть.
        ctx.fillStyle = '#ef4444'; ctx.fillRect(x - 28, roofL - 20, 56, 8);
        ctx.fillStyle = '#e2e8f0'; ctx.fillRect(x - 25, roofL - 12, 5, 12); ctx.fillRect(x + 20, roofL - 12, 5, 12);
        ctx.fillStyle = '#facc15'; ctx.fillRect(x - 24, roofL - 19, 10, 6); ctx.fillRect(x + 8, roofL - 19, 10, 6);
      } else if (t === 'puddle') {
        // Электрическая лужа — перепрыгнуть.
        ctx.fillStyle = 'rgba(34,211,238,.75)';
        ctx.beginPath(); ctx.ellipse(x, roofL - 3, 32, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#67e8f9'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x - 8, roofL - 12); ctx.lineTo(x - 2, roofL - 5); ctx.lineTo(x + 4, roofL - 14); ctx.lineTo(x + 10, roofL - 5); ctx.stroke();
      } else if (t === 'gate') {
        // Низкая арка — пригнуться.
        ctx.fillStyle = '#64748b'; ctx.fillRect(x - 30, roofL - 30, 8, 30); ctx.fillRect(x + 22, roofL - 30, 8, 30);
        ctx.fillStyle = '#f59e0b'; ctx.fillRect(x - 30, roofL - 30, 60, 9);
        ctx.fillStyle = '#111827'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('НИЗКО', x, roofL - 23);
      } else if (t === 'pole') {
        // высокий столб с перекладиной: нужно ПРЫГНУТЬ
        const bot = roofL - 14, bh = 12;
        ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1.5;
        [-24, 24].forEach(function(dx) { ctx.beginPath(); ctx.moveTo(x + dx, bot - bh - 4); ctx.lineTo(x + dx * 2.2, 0); ctx.stroke(); });
        ctx.fillStyle = '#78350f'; ctx.fillRect(x - 6, 0, 12, roofL + 40);
        ctx.fillStyle = '#92400e'; ctx.fillRect(x - 3, 0, 3, roofL + 40);
        ctx.fillStyle = '#a16207'; ctx.strokeStyle = '#1c0a00'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(x - 28, bot - bh, 56, bh, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#e2e8f0';
        [-22, 22].forEach(function(dx) { ctx.beginPath(); ctx.roundRect(x + dx - 3, bot - bh - 7, 6, 8, 2); ctx.fill(); });
      } else {
        // стальная балка с полосатой перекладиной: нужно ПРИГНУТЬСЯ
        const bot = roofL - 14, bh = 18;
        const g = ctx.createLinearGradient(x - 8, 0, x + 8, 0);
        g.addColorStop(0, '#64748b'); g.addColorStop(0.5, '#cbd5e1'); g.addColorStop(1, '#475569');
        ctx.fillStyle = g; ctx.fillRect(x - 8, 0, 16, bot - bh);
        ctx.save();
        ctx.beginPath(); ctx.roundRect(x - 26, bot - bh, 52, bh, 4); ctx.clip();
        ctx.fillStyle = '#facc15'; ctx.fillRect(x - 26, bot - bh, 52, bh);
        ctx.fillStyle = '#0f172a';
        for (let sx = x - 34; sx < x + 30; sx += 14) {
          ctx.beginPath(); ctx.moveTo(sx, bot); ctx.lineTo(sx + 7, bot); ctx.lineTo(sx + 7 + bh, bot - bh); ctx.lineTo(sx + bh, bot - bh); ctx.fill();
        }
        ctx.restore();
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(x - 26, bot - bh, 52, bh, 4); ctx.stroke();
      }
      const ly = low ? roofL - 56 : roofL - 14 - 18 - 34;
      ctx.fillStyle = low ? '#ef4444' : '#facc15';
      ctx.beginPath(); ctx.roundRect(x - 46, ly, 92, 22, 6); ctx.fill();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = low ? '#fff' : '#0f172a';
      ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(low ? '▲ ПРЫГАЙ' : '▼ ПРИГНИСЬ', x, ly + 15.5);
    });

    bonuses.forEach(function(b) {
      const by = b.y + Math.sin(b.phase) * 5;
      ctx.beginPath();
      ctx.arc(b.x, by, 14, 0, Math.PI * 2);
      ctx.fillStyle = ({ pig:'#ec4899', shield:'#0284c7', gold:'#eab308', coin:'#f59e0b', x2:'#16a34a', magnet:'#dc2626' })[b.type] || '#eab308';
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(({ pig:'+🐷', shield:'🛡️', gold:'💰', coin:'🪙', x2:'×2', magnet:'🧲' })[b.type] || '💰', b.x, by + 4);
    });

    drones.forEach(function(d) {
      const dx = W * d.xRatio;
      const dy = H * 0.24 + Math.sin(performance.now() * 0.003 + d.phase) * 7;

      const bubbleW = Math.max(88, Math.min(154, ctx.measureText(d.text).width + 18));
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(dx - bubbleW / 2, dy + 16, bubbleW, 22, 11);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(d.text, dx, dy + 31);

      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(dx - 14, dy, 28, 6);
      ctx.fillStyle = loc.accent;
      ctx.beginPath();
      ctx.arc(dx, dy + 6, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dx - 22, dy - 2);
      ctx.lineTo(dx - 6, dy - 2);
      ctx.moveTo(dx + 6, dy - 2);
      ctx.lineTo(dx + 22, dy - 2);
      ctx.stroke();
    });

    particles.forEach(function(p) {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });
    ctx.globalAlpha = 1;
    drawExtras(trainY);
    // Большая плашка выносливости в левом верхнем углу игрового поля.
    // Механика stamina не меняется — обновляется только её отображение.
    {
      const sx = 14, sy = 14, sw = Math.min(206, W - 28), sh = 58;
      const ratio = Math.max(0, Math.min(1, stamina / 2.5));
      ctx.save();
      ctx.shadowColor = tired ? 'rgba(239,68,68,0.28)' : 'rgba(34,197,94,0.30)';
      ctx.shadowBlur = 16;
      ctx.fillStyle = 'rgba(5, 20, 17, 0.88)';
      ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 14); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = tired ? 'rgba(248,113,113,0.9)' : 'rgba(74,222,128,0.82)';
      ctx.stroke();

      // Небольшой зелёный индикатор слева.
      ctx.fillStyle = tired ? '#ef4444' : '#4ade80';
      ctx.beginPath(); ctx.arc(sx + 17, sy + 18, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ecfdf5';
      ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(tired ? 'СВИНКИ УСТАЛИ' : 'ВЫНОСЛИВОСТЬ', sx + 31, sy + 22);
      ctx.fillStyle = '#bbf7d0';
      ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'right';
      ctx.fillText(Math.round(ratio * 100) + '%', sx + sw - 12, sy + 22);

      const bx = sx + 12, by = sy + 34, bw = sw - 24, bh = 11;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.96)';
      ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 6); ctx.fill();
      if (ratio > 0) {
        const grad = ctx.createLinearGradient(bx, by, bx + bw, by);
        grad.addColorStop(0, tired ? '#ef4444' : '#16a34a');
        grad.addColorStop(0.55, tired ? '#f87171' : '#4ade80');
        grad.addColorStop(1, tired ? '#fca5a5' : '#a3e635');
        ctx.shadowColor = tired ? 'rgba(248,113,113,0.65)' : 'rgba(74,222,128,0.65)';
        ctx.shadowBlur = 8;
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.roundRect(bx, by, Math.max(5, bw * ratio), bh, 6); ctx.fill();
      }
      ctx.restore();
    }

    floaters.forEach(function(f) {
      ctx.globalAlpha = Math.min(1, f.life * 1.5); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
      ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center'; ctx.strokeText(f.text, f.x, f.y); ctx.fillText(f.text, f.x, f.y);
    });
    ctx.globalAlpha = 1;
    const chips = [];
    if (shieldTimer > 0) chips.push(['🛡️ ' + Math.ceil(shieldTimer) + ' с', '#0284c7']);
    if (doubleTimer > 0) chips.push(['×2 монеты ' + Math.ceil(doubleTimer) + ' с', '#16a34a']);
    if (magnetTimer > 0) chips.push(['🧲 ' + Math.ceil(magnetTimer) + ' с', '#dc2626']);
    chips.forEach(function(c, i) {
      ctx.font = 'bold 12px sans-serif'; const tw = ctx.measureText(c[0]).width + 16, cy = H * 0.13 + i * 26;
      ctx.fillStyle = 'rgba(15,23,42,.82)'; ctx.beginPath(); ctx.roundRect(W - tw - 8, cy, tw, 22, 11); ctx.fill();
      ctx.strokeStyle = c[1]; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(c[0], W - 8 - tw / 2, cy + 15);
    });

    if (slowmoTimer > 0) {
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.6)';
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, W - 8, H - 8);
    }

    ctx.restore();
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    if (mode === 'play' || mode === 'boss' || mode === 'over' || mode === 'escape') update(dt);
    render();
    requestAnimationFrame(loop);
  }
  setInterval(persist, 5000);
  document.addEventListener('visibilitychange', function() { if (document.hidden) persist(); });
  persist();
  showMenu();
  requestAnimationFrame(loop);
</script>
</body>
</html>
