// clock
const clockEl = document.getElementById('clock');
const tick = () => {
    const d = new Date();
    clockEl.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
};
tick();
setInterval(tick, 30000);

// matrix bg
const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');
const glyphs = '01ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコ'.split('');
const fs = 14;
let drops = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drops = Array.from({ length: Math.floor(canvas.width / fs) }, () => Math.random() * (canvas.height / fs));
}

function draw() {
    ctx.fillStyle = 'rgba(5, 5, 5, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#30d158';
    ctx.font = fs + 'px "JetBrains Mono", monospace';
    for (let i = 0; i < drops.length; i++) {
        const ch = glyphs[Math.floor(Math.random() * glyphs.length)];
        ctx.fillText(ch, i * fs, drops[i] * fs);
        if (drops[i] * fs > canvas.height && Math.random() > 0.98) drops[i] = 0;
        drops[i] += 0.45;
    }
}

window.addEventListener('resize', resize);
resize();
setInterval(draw, 55);

// console
const out = document.getElementById('term-out');
const form = document.getElementById('term-form');
const input = document.getElementById('term-input');
const consoleWin = document.getElementById('console-win');
const expandBtn = document.getElementById('expand-console');

expandBtn.addEventListener('click', () => {
    const isExp = consoleWin.classList.toggle('expanded');
    expandBtn.textContent = isExp ? '[collapse]' : '[expand]';
});

const cmds = {
    help: `<div class="text-neutral-400">commands: <span class="text-[#30d158]">whoami</span>, <span class="text-[#30d158]">os</span>, <span class="text-[#30d158]">neofetch</span>, <span class="text-[#30d158]">projects</span>, <span class="text-[#30d158]">skills</span>, <span class="text-[#30d158]">hardware</span>, <span class="text-[#30d158]">games</span>, <span class="text-[#30d158]">discord</span>, <span class="text-[#30d158]">github</span>, <span class="text-[#30d158]">fish</span>, <span class="text-[#30d158]">play</span>, <span class="text-[#30d158]">clear</span></div>`,
    whoami: `<div>hyper / alt3n — low-level tinkerer. hardware mods, custom roms, embedded systems.</div>`,
    os: `<div>main os: <span class="text-white">Windows 10 Ghost Spectre Edition</span> (also Arch Linux / KDE Plasma / bspwm).</div>`,
    neofetch: `<div class="text-neutral-400 space-y-0.5">
<div><span class="text-[#30d158]">alt3n</span>@<span class="text-white">ghost-spectre</span></div>
<div>OS: Windows 10 Ghost Spectre Edition</div>
<div>Shell: zsh</div>
<div>Boards: ESP32-S3, RPi Zero 2 W</div>
</div>`,
    projects: `<div class="text-neutral-400 space-y-0.5">
<div>- esp32-s3 custom firmware &amp; ssd1306 oled menu</div>
<div>- pi zero 2 w cyberdeck &amp; bluetooth bridge</div>
<div>- android custom roms / twrp / gsi / magisk</div>
<div>- ps4 slim 14.02 ssd &amp; goldhen</div>
<div>- e-scooter hardware mods (mi 3 lite, kukirin g2)</div>
</div>`,
    skills: `<div class="text-neutral-400">python, c/c++, bash, platformio, esp-idf, git, adb/fastboot</div>`,
    hardware: `<div class="text-neutral-400">i3-8100 / gtx 1050 ti | i7-4790 / 32gb ddr3 | ryzen 5 3500u | esp32-s3 | rpi zero 2 w</div>`,
    games: `<div class="text-neutral-400">cs2, fortnite, gta v / online, ets2, valorant, geometry dash, retro classics</div>`,
    discord: `<div>discord handle: <span class="text-white">xn00t_</span></div>`,
    github: `<div>github: <a href="https://github.com/alt3nx32-sys" target="_blank" rel="noopener noreferrer" class="text-[#30d158] underline">https://github.com/alt3nx32-sys</a></div>`
};

const history = [];
let histIdx = -1;

function print(html) {
    const el = document.createElement('div');
    el.innerHTML = html;
    out.appendChild(el);
    out.scrollTop = out.scrollHeight;
}

function exec(raw) {
    const c = raw.trim().toLowerCase();
    if (!c) return;
    history.unshift(raw.trim());
    histIdx = -1;

    if (c === 'clear') { out.innerHTML = ''; return; }
    if (c === 'play') {
        document.getElementById('arcade')?.scrollIntoView({ behavior: 'smooth' });
        print(`<span class="text-neutral-400">jumping to ~/arcade...</span>`);
        return;
    }
    if (c === 'fish') {
        document.getElementById('fisch-widget')?.scrollIntoView({ behavior: 'smooth' });
        print(`<span class="text-neutral-400">focusing fisch.sh...</span>`);
        return;
    }
    print(`<span class="text-[#30d158]">alt3n@ghost-spectre ~ %</span> <span class="text-white">${raw.replace(/</g, '&lt;')}</span>`);
    if (cmds[c]) print(cmds[c]);
    else print(`<span class="text-neutral-500">zsh: command not found: ${c}</span>`);
}

input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (history.length && histIdx < history.length - 1) {
            histIdx++;
            input.value = history[histIdx];
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (histIdx > 0) {
            histIdx--;
            input.value = history[histIdx];
        } else {
            histIdx = -1;
            input.value = '';
        }
    } else if (e.key === 'Tab') {
        e.preventDefault();
        const val = input.value.trim().toLowerCase();
        const allCmds = [...Object.keys(cmds), 'fish', 'play', 'clear'];
        const match = allCmds.find((k) => k.startsWith(val));
        if (match) input.value = match;
    }
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    exec(input.value);
    input.value = '';
});

document.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => {
        exec(btn.dataset.cmd);
        input.focus();
    });
});

// copy discord
const copyBtn = document.getElementById('copy-discord');
const toast = document.getElementById('toast');
let timer;

copyBtn.addEventListener('click', () => {
    const handle = document.getElementById('discord-handle').textContent.trim();
    const ta = document.createElement('textarea');
    ta.value = handle;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch {}
    document.body.removeChild(ta);

    toast.classList.remove('translate-y-8', 'opacity-0');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.add('translate-y-8', 'opacity-0'), 2000);
});

// dodge mini-game
const gCanvas = document.getElementById('dodge-canvas');
const gCtx = gCanvas.getContext('2d');
const overlay = document.getElementById('game-overlay');
const statusEl = document.getElementById('game-status');
const startBtn = document.getElementById('game-start');
const scoreEl = document.getElementById('game-score');
const bestEl = document.getElementById('game-best');

let best = Number(localStorage.getItem('alt3n_dodge_best') || 0);
bestEl.textContent = String(best);

let running = false;
let paused = false;
let score = 0;
let blocks = [];
let spawnTimer = 0;
const keys = { left: false, right: false };
const player = { w: 44, h: 10, x: gCanvas.width / 2 - 22, y: gCanvas.height - 22, speed: 5.2 };

function resetGame() {
    score = 0;
    blocks = [];
    spawnTimer = 0;
    paused = false;
    player.x = gCanvas.width / 2 - player.w / 2;
    scoreEl.textContent = '0';
}

function startGame() {
    resetGame();
    running = true;
    overlay.classList.add('hidden');
}

function gameOver() {
    running = false;
    if (score > best) {
        best = score;
        localStorage.setItem('alt3n_dodge_best', String(best));
        bestEl.textContent = String(best);
    }
    statusEl.textContent = `GAME OVER — score: ${score}`;
    startBtn.textContent = 'play again';
    overlay.classList.remove('hidden');
}

startBtn.addEventListener('click', startGame);

window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
    if ((e.key === 'p' || e.key === 'P') && running) {
        paused = !paused;
        statusEl.textContent = paused ? 'PAUSED — press P to resume' : '';
        overlay.classList.toggle('hidden', !paused);
        startBtn.classList.toggle('hidden', paused);
    }
});

window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
});

gCanvas.addEventListener('pointermove', (e) => {
    if (!running || paused) return;
    const rect = gCanvas.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * gCanvas.width;
    player.x = Math.max(6, Math.min(gCanvas.width - player.w - 6, relX - player.w / 2));
});

function stepGame() {
    gCtx.clearRect(0, 0, gCanvas.width, gCanvas.height);

    if (running && !paused) {
        if (keys.left) player.x -= player.speed;
        if (keys.right) player.x += player.speed;
        player.x = Math.max(6, Math.min(gCanvas.width - player.w - 6, player.x));

        spawnTimer++;
        const interval = Math.max(14, 34 - Math.floor(score / 120));
        if (spawnTimer >= interval) {
            spawnTimer = 0;
            const bw = 18 + Math.random() * 28;
            blocks.push({
                x: 6 + Math.random() * (gCanvas.width - bw - 12),
                y: -14,
                w: bw,
                h: 10,
                vy: 2.4 + Math.random() * 2.2 + Math.min(3.5, score / 350)
            });
        }

        for (let i = blocks.length - 1; i >= 0; i--) {
            const b = blocks[i];
            b.y += b.vy;
            const hit = b.x < player.x + player.w && b.x + b.w > player.x && b.y < player.y + player.h && b.y + b.h > player.y;
            if (hit) { gameOver(); break; }
            if (b.y > gCanvas.height + 20) blocks.splice(i, 1);
        }

        if (running) {
            score += 1;
            scoreEl.textContent = String(score);
        }
    }

    gCtx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    for (const b of blocks) gCtx.fillRect(b.x, b.y, b.w, b.h);

    gCtx.fillStyle = '#30d158';
    gCtx.fillRect(player.x, player.y, player.w, player.h);

    requestAnimationFrame(stepGame);
}

stepGame();

// fisch.sh simulator (spots map + rods + tools)
const SPOTS = [
    { id: 'pier', name: 'Old Pier', cost: 0, risk: 'LOW', mult: 1.0, rareBoost: 0, pull: 1.0 },
    { id: 'quarry', name: 'Quarry', cost: 180, risk: 'MED', mult: 1.45, rareBoost: 0.08, pull: 1.3 },
    { id: 'canal', name: 'Night Canal', cost: 550, risk: 'HIGH', mult: 2.1, rareBoost: 0.16, pull: 1.65 },
    { id: 'trench', name: 'Deep Trench', cost: 1400, risk: 'EXTREME', mult: 3.1, rareBoost: 0.26, pull: 2.1 }
];

const RODS = [
    { id: 'twig', name: 'Twig & String', cost: 0, waitMult: 1.0, reelPow: 2.3, maxStress: 1.0 },
    { id: 'fiber', name: 'Fiberglass Spin', cost: 120, waitMult: 0.82, reelPow: 3.0, maxStress: 1.15 },
    { id: 'carbon', name: 'Carbon Match', cost: 420, waitMult: 0.66, reelPow: 3.8, maxStress: 1.35 },
    { id: 'alloy', name: 'Alloy Heavy', cost: 1100, waitMult: 0.52, reelPow: 4.7, maxStress: 1.6 },
    { id: 'ghost', name: 'Ghost Pulse', cost: 2800, waitMult: 0.4, reelPow: 5.8, maxStress: 1.9 }
];

const TOOLS = [
    { id: 'sonar', name: 'Sonar Ping', cost: 160, desc: 'shows rarity hint on bite' },
    { id: 'dampener', name: 'Tension Dampener', cost: 320, desc: 'lowers line stress spike' },
    { id: 'motor', name: 'Auto-Reel Motor', cost: 750, desc: 'adds passive reel speed' },
    { id: 'lure', name: 'Rare Lure Pack', cost: 900, desc: '+10% rare & mythic odds' },
    { id: 'relay', name: 'Auto-Sell Relay', cost: 1250, desc: 'auto-sells common catches' }
];

const LOOT = [
    { name: 'Perch', tier: 'common', color: '#a1a1aa', base: 22, wRange: [0.2, 1.1] },
    { name: 'Roach', tier: 'common', color: '#a1a1aa', base: 18, wRange: [0.15, 0.9] },
    { name: 'Old Boot', tier: 'common', color: '#a1a1aa', base: 14, wRange: [0.4, 1.6] },
    { name: 'Pike', tier: 'uncommon', color: '#30d158', base: 55, wRange: [0.8, 3.8] },
    { name: 'Zander', tier: 'uncommon', color: '#30d158', base: 68, wRange: [0.7, 3.2] },
    { name: 'Tangled Cable', tier: 'uncommon', color: '#30d158', base: 60, wRange: [0.3, 2.0] },
    { name: 'Catfish', tier: 'rare', color: '#60a5fa', base: 150, wRange: [2.5, 11.0] },
    { name: 'Eel', tier: 'rare', color: '#60a5fa', base: 175, wRange: [0.9, 4.2] },
    { name: 'Sunken Board', tier: 'rare', color: '#60a5fa', base: 165, wRange: [1.0, 5.0] },
    { name: 'Abyssal Carp', tier: 'mythic', color: '#fbbf24', base: 420, wRange: [6.0, 22.0] },
    { name: 'Ghost Eel', tier: 'mythic', color: '#fbbf24', base: 490, wRange: [2.0, 9.5] }
];

const fState = JSON.parse(localStorage.getItem('alt3n_fisch_v1') || 'null') || {
    cash: 0,
    spot: 'pier',
    unlockedSpots: ['pier'],
    rod: 'twig',
    ownedRods: ['twig'],
    ownedTools: [],
    activeTools: {}
};

function saveFisch() {
    localStorage.setItem('alt3n_fisch_v1', JSON.stringify(fState));
}

const cashEl = document.getElementById('fisch-cash');
const spotMapEl = document.getElementById('spot-map');
const spotRiskEl = document.getElementById('spot-risk');
const rodsListEl = document.getElementById('ftab-rods');
const toolsListEl = document.getElementById('ftab-tools');
const fCanvas = document.getElementById('fisch-canvas');
const fCtx = fCanvas.getContext('2d');
const fStateEl = document.getElementById('fisch-state');
const fSonarEl = document.getElementById('fisch-sonar');
const fBtn = document.getElementById('fisch-btn');
const reelBox = document.getElementById('reel-bars');
const reelBar = document.getElementById('reel-bar');
const reelPct = document.getElementById('reel-pct');
const stressBar = document.getElementById('stress-bar');
const stressPct = document.getElementById('stress-pct');
const catchNameEl = document.getElementById('catch-name');
const catchMetaEl = document.getElementById('catch-meta');
const sellBtn = document.getElementById('sell-btn');

let phase = 'idle'; // idle | waiting | bite | reeling
let waitLeft = 0;
let biteLeft = 0;
let reelProgress = 0;
let lineStress = 0;
let pendingLoot = null;
let lastCatch = null;
let reelingHeld = false;
let wavePhase = 0;

const getSpot = () => SPOTS.find((s) => s.id === fState.spot) || SPOTS[0];
const getRod = () => RODS.find((r) => r.id === fState.rod) || RODS[0];
const hasTool = (id) => fState.ownedTools.includes(id) && (fState.activeTools[id] ?? true);

function renderFischUI() {
    cashEl.textContent = String(Math.floor(fState.cash));
    const spot = getSpot();
    spotRiskEl.textContent = spot.risk;

    // spot map
    spotMapEl.innerHTML = '';
    for (const s of SPOTS) {
        const unlocked = fState.unlockedSpots.includes(s.id);
        const active = fState.spot === s.id;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `spot-btn ${active ? 'spot-active' : ''} cursor-pointer`;
        btn.innerHTML = `
            <div class="flex items-center justify-between text-[11px]">
                <span class="${active ? 'text-[#30d158]' : 'text-neutral-200'} truncate">${s.name}</span>
                <span class="text-[10px] text-neutral-500">${unlocked ? (active ? 'HERE' : 'GO') : '$' + s.cost}</span>
            </div>
            <div class="text-[10px] text-neutral-500 mt-0.5">x${s.mult.toFixed(1)} · ${s.risk}</div>
        `;
        btn.addEventListener('click', () => {
            if (phase !== 'idle') return;
            if (unlocked) {
                fState.spot = s.id;
                saveFisch();
                renderFischUI();
            } else if (fState.cash >= s.cost) {
                fState.cash -= s.cost;
                fState.unlockedSpots.push(s.id);
                fState.spot = s.id;
                saveFisch();
                renderFischUI();
            }
        });
        spotMapEl.appendChild(btn);
    }

    // rods list
    rodsListEl.innerHTML = '';
    for (const r of RODS) {
        const owned = fState.ownedRods.includes(r.id);
        const equipped = fState.rod === r.id;
        const row = document.createElement('div');
        row.className = 'p-2.5 rounded-lg bg-black/40 border border-white/[0.06] flex items-center justify-between gap-2';
        row.innerHTML = `
            <div class="min-w-0">
                <div class="text-xs text-neutral-200 truncate">${r.name}</div>
                <div class="text-[10px] text-neutral-500">pow ${r.reelPow.toFixed(1)} · line x${r.maxStress.toFixed(1)}</div>
            </div>
            <button type="button" class="px-2.5 py-1 rounded text-[11px] shrink-0 cursor-pointer ${equipped ? 'bg-[#30d158]/20 text-[#30d158]' : owned ? 'bg-white/10 text-neutral-200 hover:bg-white/20' : fState.cash >= r.cost ? 'bg-neutral-100 text-black font-medium hover:bg-white' : 'bg-white/5 text-neutral-600'}">
                ${equipped ? 'equip' : owned ? 'use' : '$' + r.cost}
            </button>
        `;
        const b = row.querySelector('button');
        b.addEventListener('click', () => {
            if (owned) {
                fState.rod = r.id;
                saveFisch();
                renderFischUI();
            } else if (fState.cash >= r.cost) {
                fState.cash -= r.cost;
                fState.ownedRods.push(r.id);
                fState.rod = r.id;
                saveFisch();
                renderFischUI();
            }
        });
        rodsListEl.appendChild(row);
    }

    // tools list
    toolsListEl.innerHTML = '';
    for (const t of TOOLS) {
        const owned = fState.ownedTools.includes(t.id);
        const enabled = fState.activeTools[t.id] ?? true;
        const row = document.createElement('div');
        row.className = 'p-2.5 rounded-lg bg-black/40 border border-white/[0.06] flex items-center justify-between gap-2';
        row.innerHTML = `
            <div class="min-w-0">
                <div class="text-xs text-neutral-200 truncate">${t.name}</div>
                <div class="text-[10px] text-neutral-500 truncate">${t.desc}</div>
            </div>
            <button type="button" class="px-2.5 py-1 rounded text-[11px] shrink-0 cursor-pointer ${owned ? (enabled ? 'bg-[#30d158]/20 text-[#30d158]' : 'bg-white/10 text-neutral-400') : fState.cash >= t.cost ? 'bg-neutral-100 text-black font-medium hover:bg-white' : 'bg-white/5 text-neutral-600'}">
                ${owned ? (enabled ? 'on' : 'off') : '$' + t.cost}
            </button>
        `;
        const b = row.querySelector('button');
        b.addEventListener('click', () => {
            if (owned) {
                fState.activeTools[t.id] = !enabled;
                saveFisch();
                renderFischUI();
            } else if (fState.cash >= t.cost) {
                fState.cash -= t.cost;
                fState.ownedTools.push(t.id);
                fState.activeTools[t.id] = true;
                saveFisch();
                renderFischUI();
            }
        });
        toolsListEl.appendChild(row);
    }

    // catch card
    if (lastCatch) {
        catchNameEl.innerHTML = `<span style="color:${lastCatch.color}">${lastCatch.name}</span> <span class="text-[10px] text-neutral-500">[${lastCatch.tier}]</span>`;
        catchMetaEl.textContent = `${lastCatch.kg.toFixed(2)} kg · $${lastCatch.value}`;
        sellBtn.disabled = lastCatch.sold;
        sellBtn.textContent = lastCatch.sold ? 'sold' : 'sell';
        sellBtn.className = `px-2.5 py-1 rounded text-[11px] shrink-0 cursor-pointer ${lastCatch.sold ? 'bg-white/5 text-neutral-600' : 'bg-[#30d158]/20 text-[#30d158] hover:bg-[#30d158]/30'}`;
    }
}

sellBtn.addEventListener('click', () => {
    if (!lastCatch || lastCatch.sold) return;
    fState.cash += lastCatch.value;
    lastCatch.sold = true;
    saveFisch();
    renderFischUI();
});

// fisch tabs
document.querySelectorAll('.ftab').forEach((tab) => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.ftab').forEach((x) => {
            x.classList.remove('ftab-active');
            x.classList.add('text-neutral-400');
        });
        tab.classList.add('ftab-active');
        tab.classList.remove('text-neutral-400');
        const target = tab.dataset.ftab;
        document.getElementById('ftab-fish').classList.toggle('hidden', target !== 'fish');
        rodsListEl.classList.toggle('hidden', target !== 'rods');
        toolsListEl.classList.toggle('hidden', target !== 'tools');
    });
});

function rollLoot() {
    const spot = getSpot();
    const lureBoost = hasTool('lure') ? 0.1 : 0;
    const bonus = spot.rareBoost + lureBoost;
    const r = Math.random();

    let tier = 'common';
    if (r < 0.04 + bonus * 0.45) tier = 'mythic';
    else if (r < 0.17 + bonus * 0.85) tier = 'rare';
    else if (r < 0.46 + bonus * 0.5) tier = 'uncommon';

    const pool = LOOT.filter((x) => x.tier === tier);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const kg = pick.wRange[0] + Math.random() * (pick.wRange[1] - pick.wRange[0]);
    const value = Math.max(5, Math.round(pick.base * spot.mult * (0.7 + kg * 0.12)));
    return { ...pick, kg, value, sold: false };
}

function startCast() {
    const rod = getRod();
    phase = 'waiting';
    waitLeft = (1.3 + Math.random() * 2.1) * rod.waitMult;
    fSonarEl.textContent = '';
    fStateEl.textContent = 'waiting for a bite...';
    fBtn.textContent = 'reel in (hold)';
    reelBox.classList.add('hidden');
}

function triggerBite() {
    phase = 'bite';
    biteLeft = 1.25;
    pendingLoot = rollLoot();
    fStateEl.innerHTML = `<span class="text-[#30d158]">BITE! tap / click to hook</span>`;
    fSonarEl.textContent = hasTool('sonar') ? `sonar: ${pendingLoot.tier}` : '';
}

function hookFish() {
    phase = 'reeling';
    reelProgress = 8;
    lineStress = 12;
    reelBox.classList.remove('hidden');
    fStateEl.textContent = 'hold to reel, release on spike';
}

function finishCatch() {
    phase = 'idle';
    reelingHeld = false;
    reelBox.classList.add('hidden');
    fBtn.textContent = 'cast line';
    fSonarEl.textContent = '';

    const autoSell = hasTool('relay') && (pendingLoot.tier === 'common' || pendingLoot.tier === 'uncommon');
    if (autoSell) {
        fState.cash += pendingLoot.value;
        pendingLoot.sold = true;
        saveFisch();
        fStateEl.textContent = `auto-sold +$${pendingLoot.value}`;
    } else {
        fStateEl.textContent = `caught ${pendingLoot.name}!`;
    }
    lastCatch = pendingLoot;
    pendingLoot = null;
    renderFischUI();
}

function failFish(reason) {
    phase = 'idle';
    reelingHeld = false;
    pendingLoot = null;
    reelBox.classList.add('hidden');
    fBtn.textContent = 'cast line';
    fSonarEl.textContent = '';
    fStateEl.textContent = reason;
}

fBtn.addEventListener('pointerdown', () => {
    if (phase === 'idle') startCast();
    else if (phase === 'bite') hookFish();
    else if (phase === 'reeling') reelingHeld = true;
});

window.addEventListener('pointerup', () => {
    reelingHeld = false;
});

window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && document.activeElement?.tagName !== 'INPUT') {
        if (phase === 'idle') { e.preventDefault(); startCast(); }
        else if (phase === 'bite') { e.preventDefault(); hookFish(); }
        else if (phase === 'reeling') { e.preventDefault(); reelingHeld = true; }
    }
});

window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') reelingHeld = false;
});

let lastFischTs = performance.now();
function stepFisch(now) {
    const dt = Math.min(0.05, (now - lastFischTs) / 1000);
    lastFischTs = now;
    wavePhase += dt * 3.2;

    const spot = getSpot();
    const rod = getRod();

    if (phase === 'waiting') {
        waitLeft -= dt;
        if (waitLeft <= 0) triggerBite();
    } else if (phase === 'bite') {
        biteLeft -= dt;
        if (biteLeft <= 0) failFish('too slow — fish got away');
    } else if (phase === 'reeling') {
        const motorBoost = hasTool('motor') ? 14 : 0;
        const dampMult = hasTool('dampener') ? 0.72 : 1.0;
        const surge = Math.sin(now * 0.008) > 0.35 ? 1.45 : 0.8;

        if (reelingHeld) {
            reelProgress += (rod.reelPow * 11.5 + motorBoost) * dt;
            lineStress += (24 * spot.pull * surge / rod.maxStress) * dampMult * dt;
        } else {
            reelProgress += motorBoost * 0.45 * dt;
            lineStress -= 26 * dt;
        }

        lineStress = Math.max(0, Math.min(100, lineStress));
        reelProgress = Math.max(0, Math.min(100, reelProgress));

        reelBar.style.width = `${reelProgress}%`;
        reelPct.textContent = `${Math.floor(reelProgress)}%`;
        stressBar.style.width = `${lineStress}%`;
        stressPct.textContent = `${Math.floor(lineStress)}%`;

        if (lineStress >= 100) failFish('line snapped!');
        else if (reelProgress >= 100) finishCatch();
    }

    // draw water & bobber
    fCtx.clearRect(0, 0, fCanvas.width, fCanvas.height);
    fCtx.strokeStyle = 'rgba(48, 209, 88, 0.25)';
    fCtx.lineWidth = 1.5;
    for (let row = 0; row < 3; row++) {
        fCtx.beginPath();
        const yBase = 34 + row * 24;
        for (let x = 0; x <= fCanvas.width; x += 16) {
            const wy = yBase + Math.sin(x * 0.03 + wavePhase + row) * 3;
            if (x === 0) fCtx.moveTo(x, wy);
            else fCtx.lineTo(x, wy);
        }
        fCtx.stroke();
    }

    if (phase !== 'idle') {
        const bobX = fCanvas.width * 0.56;
        const jitter = phase === 'bite' ? Math.sin(now * 0.05) * 6 : Math.sin(wavePhase) * 2.5;
        const bobY = 46 + jitter;
        fCtx.fillStyle = phase === 'bite' ? '#ff5f56' : '#30d158';
        fCtx.beginPath();
        fCtx.arc(bobX, bobY, 5, 0, Math.PI * 2);
        fCtx.fill();
    }

    requestAnimationFrame(stepFisch);
}

renderFischUI();
requestAnimationFrame(stepFisch);
// lightweight local forum (localStorage)
const FORUM_KEY = 'alt3n_forum_v1';
const DEFAULT_THREADS = [
    {
        id: 't1',
        board: 'os',
        author: 'alt3n',
        title: 'Win10 Ghost Spectre — latency & background noise notes',
        body: 'Stripped telemetry, disabled useless services, kept things lean for daily use and quick tests.',
        time: 'today',
        votes: 4,
        replies: [
            { id: 'r1', author: 'hyper', body: 'Clean baseline. Way less clutter on idle.', time: 'today' }
        ]
    },
    {
        id: 't2',
        board: 'hw',
        author: 'alt3n',
        title: 'ESP32-S3 + SSD1306 menu layout ideas',
        body: 'Keeping the OLED UI minimal so button navigation stays snappy with zero lag.',
        time: 'today',
        votes: 3,
        replies: []
    }
];

let forumThreads = JSON.parse(localStorage.getItem(FORUM_KEY) || 'null');
if (!Array.isArray(forumThreads)) {
    forumThreads = DEFAULT_THREADS;
    localStorage.setItem(FORUM_KEY, JSON.stringify(forumThreads));
}

let activeBoard = 'all';
const forumListEl = document.getElementById('forum-list');
const forumCountEl = document.getElementById('forum-count');
const forumForm = document.getElementById('forum-form');

function saveForum() {
    localStorage.setItem(FORUM_KEY, JSON.stringify(forumThreads));
}

function esc(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function renderForum() {
    if (!forumListEl) return;
    const filtered = activeBoard === 'all'
        ? forumThreads
        : forumThreads.filter((t) => t.board === activeBoard);

    if (forumCountEl) {
        forumCountEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'thread' : 'threads'}`;
    }

    if (!filtered.length) {
        forumListEl.innerHTML = `<div class="text-xs mono text-neutral-500 py-4 text-center">no threads in [${esc(activeBoard)}] yet.</div>`;
        return;
    }

    forumListEl.innerHTML = filtered.map((t) => {
        const repliesHtml = (t.replies || []).map((rep) => `
            <div class="pl-3 border-l border-white/10 py-1 text-xs space-y-0.5">
                <div class="flex items-center gap-2 mono text-[10px] text-neutral-500">
                    <span class="text-neutral-300">@${esc(rep.author)}</span>
                    <span>·</span>
                    <span>${esc(rep.time)}</span>
                </div>
                <p class="text-neutral-300 leading-relaxed">${esc(rep.body)}</p>
            </div>
        `).join('');

        return `
            <article class="thread-card space-y-2.5" data-tid="${esc(t.id)}">
                <div class="flex items-start justify-between gap-3">
                    <div class="space-y-1 min-w-0">
                        <div class="flex flex-wrap items-center gap-2 mono text-[10px]">
                            <span class="tag">[${esc(t.board)}]</span>
                            <span class="text-[#30d158]">@${esc(t.author)}</span>
                            <span class="text-neutral-500">${esc(t.time)}</span>
                        </div>
                        <h3 class="text-sm font-medium text-white break-words">${esc(t.title)}</h3>
                    </div>
                    <button type="button" data-vote="${esc(t.id)}" class="mono text-[11px] px-2 py-1 rounded bg-white/[0.05] hover:bg-white/10 text-neutral-200 shrink-0 cursor-pointer tabular-nums">
                        ▲ ${t.votes}
                    </button>
                </div>

                <p class="text-xs text-neutral-300 leading-relaxed whitespace-pre-line">${esc(t.body)}</p>

                ${repliesHtml ? `<div class="space-y-1.5 pt-1">${repliesHtml}</div>` : ''}

                <form class="reply-form flex items-center gap-2 pt-1 mono text-xs" data-reply-for="${esc(t.id)}">
                    <input type="text" maxlength="240" required placeholder="write a reply..." class="flex-1 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] text-white placeholder:text-neutral-600 outline-none focus:border-white/25">
                    <button type="submit" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-neutral-200 text-[11px] shrink-0 cursor-pointer">
                        reply
                    </button>
                </form>
            </article>
        `;
    }).join('');
}

document.querySelectorAll('.fboard').forEach((btn) => {
    btn.addEventListener('click', () => {
        activeBoard = btn.dataset.board;
        document.querySelectorAll('.fboard').forEach((b) => {
            b.classList.remove('fboard-active');
            b.classList.add('text-neutral-400');
        });
        btn.classList.add('fboard-active');
        btn.classList.remove('text-neutral-400');
        renderForum();
    });
});

forumForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const authorRaw = document.getElementById('forum-author').value.trim();
    const title = document.getElementById('forum-title').value.trim();
    const body = document.getElementById('forum-body').value.trim();
    const board = document.getElementById('forum-board').value;
    if (!title || !body) return;

    forumThreads.unshift({
        id: 't_' + Date.now().toString(36),
        board,
        author: authorRaw || 'alt3n',
        title,
        body,
        time: 'just now',
        votes: 1,
        replies: []
    });
    saveForum();
    document.getElementById('forum-title').value = '';
    document.getElementById('forum-body').value = '';
    renderForum();
});

forumListEl?.addEventListener('click', (e) => {
    const voteBtn = e.target.closest('[data-vote]');
    if (!voteBtn) return;
    const tid = voteBtn.dataset.vote;
    const thread = forumThreads.find((t) => t.id === tid);
    if (!thread) return;
    thread.votes += 1;
    saveForum();
    renderForum();
});

forumListEl?.addEventListener('submit', (e) => {
    const rForm = e.target.closest('.reply-form');
    if (!rForm) return;
    e.preventDefault();
    const tid = rForm.dataset.replyFor;
    const inp = rForm.querySelector('input');
    const text = inp.value.trim();
    if (!text) return;
    const thread = forumThreads.find((t) => t.id === tid);
    if (!thread) return;
    const authorRaw = document.getElementById('forum-author')?.value.trim();
    thread.replies = thread.replies || [];
    thread.replies.push({
        id: 'r_' + Date.now().toString(36),
        author: authorRaw || 'alt3n',
        body: text,
        time: 'just now'
    });
    saveForum();
    renderForum();
});

renderForum();
