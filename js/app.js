/* Cruise Ship Evacuation · portfolio renderer
 * Text comes from content/config.js and content/content.js; map data from assets/data/tb_map.js.
 * Each section of the page stands somewhere on the ship (PLACE); the small deck plan at the edge shows where.
 * Plain JavaScript, no build step. */
(function () {
'use strict';
const C = window.SITE_CONFIG, S = window.SITE_CONTENT, M = window.TB_MAP;
const LS_KEY = 'cse_portfolio_lang';
let lang = (function () {
  try { const v = localStorage.getItem(LS_KEY); if (v === 'zh' || v === 'en') return v; } catch (e) {}
  return 'zh';   // default Chinese; the EN button switches and is remembered
})();
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- helpers ---------- */
const tr = o => o == null ? '' : (typeof o === 'string' || typeof o === 'number') ? String(o) : (o[lang] != null ? o[lang] : (o.zh || ''));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// m:ss in prose = a time in the portfolio video, made clickable
const linkTs = h => h.replace(/(^|[^\d:.])(\d{1,2}):([0-5]\d)(?![\d:])/g, (m, p, mi, se) => `${p}<a class="ts" href="#playthrough" data-t="${+mi * 60 + +se}">${mi}:${se}</a>`);
const md = o => linkTs(esc(tr(o)).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`(.+?)`/g, '<code>$1</code>'));
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const U = S.ui, SHIP = 'assets/img/ship/', CLIP = 'assets/img/clip/';
const pick = (zh, en) => lang === 'zh' ? zh : en;
const mmss = s => { s = Math.floor(s + .01); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const secs = m => { const p = m.split(':'); return +p[0] * 60 + +p[1]; };
const kf = t => 'assets/img/vf/' + t + '.jpg', kfs = t => 'assets/img/vft/' + t + '.webp';

/* ---------- where each section stands on the ship: [zh, en, deck, x, y] in level coordinates (cm) ---------- */
const DECK = { 5: '#bdaef5', 6: '#f79bc6', 7: '#ff9c7c', 8: '#ffd27c' };
const PLACE = {
  playthrough: ['起点舱室', 'Start cabin', 5, -9030, -1110], overview: ['中庭', 'Atrium', 5, -1890, 460], layout: ['整艘船', 'The whole ship', 0, 2600, -300],
  flow: ['外甲板长廊', 'Promenade', 7, 2530, 1390], guidance: ['客舱走廊', 'Cabin corridor', 5, -5200, -600], mechanics: ['甲板破墙车', 'Deck WallBreaker', 7, 10584, -960],
  cases: ['L1 门', 'L1 gate', 5, 6360, -850], 'case-a': ['VIP 撤离控制大厅', 'VIP evacuation hall', 6, 12860, -1190], 'case-b': ['激光教学间', 'Laser intro room', 6, 7950, -1940],
  'case-c': ['B-02 检修区', 'B-02 maintenance', 5, 1960, 120], 'case-d': ['L3 门', 'L3 gate', 7, 6700, 2020], 'case-e': ['中庭升降门', 'Atrium lift door', 5, -1500, 300],
  encounters: ['上层甲板', 'Upper deck', 7, 2600, 450], environment: ['救生艇甲板', 'Lifeboat deck', 7, 6900, 1500], iteration: ['安保下层维护站', 'Security maintenance bay', 5, 6470, -2770],
  reflection: ['停机坪', 'Helipad', 8, 7150, -140]
};
const px = x => (x - 2600) / 9.846 + 1300, py = y => (y + 300) / 9.846 + 310;   // level cm -> deck plan pixels (2600 × 620)
const deckName = d => d ? pick(d + ' 层', 'Deck ' + d) : pick('5–8 层', 'Decks 5–8');
const plate = id => { const p = PLACE[id]; return `<div class="plate" style="--d:${DECK[p[2]] || '#fff'}"><b>${deckName(p[2])}</b><span>${esc(pick(p[0], p[1]))}</span></div>`; };
const head = (id, title, lead) => `<header class="head rv">${plate(id)}<h2>${md(title)}</h2>${lead ? `<p class="lead">${md(lead)}</p>` : ''}</header>`;

function fig(f, extra) {
  if (!f) return '';
  const cap = tr(f.cap), src = tr(f.src);
  return `<figure class="fig rv ${extra || ''}"><button class="zoom" type="button" data-zoom="${esc(f.img)}" data-cap="${esc(cap)}" aria-label="${esc(tr(U.enlarge))}: ${esc(cap)}"><img loading="lazy" decoding="async" src="${esc(f.img)}" alt="${esc(cap)}"></button>
    <figcaption>${cap ? `<span>${esc(cap)}</span>` : ''}${src ? `<span class="srcn">${esc(src)}</span>` : ''}</figcaption></figure>`;
}
function cmp(c) {
  if (!c) return '';
  const lb = c.labels ? tr(c.labels[0]) : tr(U.before), la = c.labels ? tr(c.labels[1]) : tr(U.after);
  return `<figure class="cmp rv"><div class="cmp-box" style="--p:50%">
      <img src="${esc(c.after)}" alt="${esc(la)}" loading="lazy" decoding="async"><img class="b" src="${esc(c.before)}" alt="${esc(lb)}" loading="lazy" decoding="async">
      <span class="bar"></span><span class="cmp-lab l">${esc(lb)}</span><span class="cmp-lab r">${esc(la)}</span>
      <input type="range" min="0" max="100" value="50" step="1" aria-label="${esc(tr(U.dragHint))}: ${esc(lb)} / ${esc(la)}">
    </div><figcaption>${c.cap ? `<span>${esc(tr(c.cap))}</span>` : ''}${c.src ? `<span class="srcn">${esc(tr(c.src))}</span>` : ''}</figcaption></figure>`;
}
const list = items => `<ul class="dash">${items.map(i => `<li>${md(i)}</li>`).join('')}</ul>`;
const table = (hd, rows) => `<div class="tbl"><table><thead><tr>${hd.map(h => `<th>${md(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const clip = (n, label, w, h) => `<video class="loop" muted loop playsinline preload="none" width="${w || 960}" height="${h || 540}" poster="${CLIP}${n}.webp" data-src="${CLIP}${n}.mp4" aria-label="${esc(label)}"></video>`;
const widget = (id, title, src, body) => `<div class="wg" id="${id}"><div class="wg-h"><b>${esc(title)}</b><span>${esc(src)}</span></div><div class="wg-b">${body}</div></div>`;

/* ---------- opening: the helipad at dusk ---------- */
function renderHero() {
  const H = S.hero;
  return `<section class="hero" id="top"><div class="stage" id="stage">
    <h1 class="vh">${esc(tr(C.projectName))}</h1>
    <div class="sky" aria-hidden="true"><i></i></div>
    <div class="box"><img class="fg" src="${SHIP}hero-fg.webp" width="2560" height="1440" alt="${esc(pick('晚霞里的停机坪：一架直升机停在圈内，后面立着发光的船名灯牌 Cruise Ship Evacuation', 'A helipad at dusk: a helicopter on the circle, the lit ship sign Cruise Ship Evacuation behind it'))}"><div class="rotor" aria-hidden="true"></div></div>
    <img class="tall" src="${SHIP}hero-m.webp" width="1080" height="1920" alt="">
  </div>
  <div class="hbar"><div class="w"><div><p class="kick">${esc(pick('UE5 第三人称动作解谜关卡 · 关卡设计案例', 'UE5 third-person action-puzzle level · level design case study'))}</p><p class="one">${md(H.oneLiner)}</p></div>
    <div class="cta"><a class="btn hot" href="#playthrough" id="goPlay"><i class="tri"></i>${esc(pick('看游玩视频', 'Watch the playthrough'))}</a><a class="btn" href="#layout">${esc(pick('看甲板平面图', 'See the deck plans'))}</a></div></div></div></section>`;
}
function bindHero() {
  const st = $('#stage'); if (!st) return;
  $('#goPlay').addEventListener('click', e => { e.preventDefault(); $('#playthrough').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); });
  if (calm) return;
  st.onmousemove = e => { const r = st.getBoundingClientRect(); st.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); st.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)); };
}

/* ---------- playthrough: site copy first, Bilibili as the backup ---------- */
const V = C.video || {}, CH = V.chapters || [], HLS_JS = 'https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.20/hls.min.js';
const biliLink = 'https://www.bilibili.com/video/' + encodeURIComponent(V.bili || '');
let from = V.hls || V.src ? 'file' : 'bili', lastT = 0, want = 0, hls = null, note = '', slowTm = 0, deadTm = 0, chapNow = -1, playing = false;
const chapImg = i => 'assets/img/chap/' + String(i).padStart(2, '0') + '.webp';
function renderPlay() {
  const H = S.hero, val = v => v === 'projectName' ? esc(tr(C.projectName)) : v === 'status' ? esc(tr(C.status)) : v === 'year' ? esc(C.year) : md(v);
  return `<section class="sec s-play" id="playthrough"><div class="w">${head('playthrough', pick('完整流程', 'Full playthrough'), H.videoNote)}
    <div class="deckv rv"><div class="screen" id="screen"></div>
      <div class="chaps"><h3>${esc(tr(U.chaptersTitle))}<small>${esc(pick('点击跳转', 'Click to jump'))}</small></h3><ol id="chaps">${CH.map((c, i) => `<li><button type="button" class="chap" data-i="${i}"><img src="${chapImg(i)}" alt="" loading="lazy" width="400" height="225"><span><b>${mmss(c.t)}</b>${esc(pick(c.zh, c.en))}</span></button></li>`).join('')}</ol></div></div>
    <div class="vlink" id="vlink"></div>
    <dl class="facts rv">${H.facts.filter(f => f.v !== 'projectName').map(f => `<div><dt>${esc(tr(f.k))}</dt><dd>${val(f.v)}</dd></div>`).join('')}</dl>
    <p class="small rv">${md(H.measured)}</p></div></section>`;
}
function drawScreen() {
  $('#screen').innerHTML = `<button type="button" class="cover" aria-label="${pick('播放完整流程视频', 'Play the full playthrough')}"><img src="${SHIP}cabin.webp" alt=""><span class="play-c" aria-hidden="true"><i class="tri"></i></span><span class="cov-t"><b>14:41</b>${esc(pick('从起点舱室到停机坪', 'From the start cabin to the helipad'))}</span></button>`;
  $('#screen .cover').onclick = () => playAt(0);
}
function playAt(t) {
  t = Math.max(0, Math.floor(t)); lastT = t; playing = true;
  if (from === 'file') { playFile(t); return; }
  dropFile();
  $('#screen').innerHTML = `<iframe src="https://player.bilibili.com/player.html?isOutside=true&bvid=${encodeURIComponent(V.bili)}&p=1&high_quality=1&danmaku=0&autoplay=1${t ? '&t=' + t : ''}" title="Cruise Ship Evacuation playthrough" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen scrolling="no"></iframe>`;
}
function dropFile() { clearTimeout(slowTm); clearTimeout(deadTm); const v = $('#pv'); if (v) { v.onerror = null; v.pause(); } if (hls) { hls.destroy(); hls = null; } }
function playFile(t) {
  want = t; let v = $('#pv');
  if (v) { if (v.readyState) v.currentTime = t; v.play().catch(() => {}); return; }
  $('#screen').innerHTML = `<video id="pv" controls playsinline preload="auto" poster="${SHIP}cabin.webp" aria-label="Cruise Ship Evacuation playthrough">${V.subtitlesEn ? `<track kind="subtitles" srclang="en" label="English" src="${esc(V.subtitlesEn)}"${lang === 'en' ? ' default' : ''}>` : ''}</video>`;
  v = $('#pv'); let mp4 = false; const alive = () => v.isConnected && from === 'file';
  // native HLS first (Safari), then hls.js, then the local mp4 (preview only), then Bilibili
  const byJs = () => {
    if (!alive()) return; v.onerror = null; v.removeAttribute('src');
    const start = () => {
      if (!alive()) return; if (!window.Hls || !Hls.isSupported()) return giveUp();
      let left = 4; hls = new Hls({ startPosition: want, maxBufferLength: 40 });
      hls.on(Hls.Events.ERROR, (e, d) => { if (!d.fatal) return; if (!/^manifest/.test(d.details) && left-- > 0) { d.type === Hls.ErrorTypes.MEDIA_ERROR ? hls.recoverMediaError() : hls.startLoad(); } else giveUp(); });
      hls.loadSource(V.hls); hls.attachMedia(v); v.play().catch(() => {});
    };
    if (window.Hls) return start();
    const sc = document.createElement('script'); sc.src = HLS_JS; sc.onload = start; sc.onerror = giveUp; document.head.appendChild(sc);
  };
  const giveUp = () => {
    if (!alive()) return; if (hls) { hls.destroy(); hls = null; }
    if (V.src && !mp4 && /^(localhost|127\.)/.test(location.hostname)) { mp4 = true; v.onerror = giveUp; v.src = V.src; v.play().catch(() => {}); return; }
    dropFile(); if (!V.bili) return;
    from = 'bili'; note = pick('网站自带的视频没加载出来，已换成 B 站。', 'The video on this site did not load, so this is the Bilibili copy.'); drawBar(); playAt(lastT);
  };
  v.addEventListener('loadedmetadata', () => { clearTimeout(deadTm); if (Math.abs(v.currentTime - want) > 1) v.currentTime = want; });
  v.addEventListener('timeupdate', () => { if (v.seeking || !v.currentTime) return; lastT = v.currentTime; markChap(lastT); });
  const slow = () => { clearTimeout(slowTm); slowTm = setTimeout(() => { if (alive() && V.bili && v.readyState < 3) { note = pick('加载慢的话，可以换成 B 站播放。', 'Slow to load? Try the Bilibili copy.'); drawBar(); } }, 8000); };
  deadTm = setTimeout(giveUp, 20000);
  v.addEventListener('waiting', slow); v.addEventListener('playing', () => { clearTimeout(slowTm); if (note) { note = ''; drawBar(); } }); slow();
  if (v.canPlayType('application/vnd.apple.mpegurl')) { v.onerror = byJs; v.src = V.hls; v.play().catch(() => {}); } else byJs();
}
function drawBar() {
  const v = $('#vlink'), b = (k, zh, en) => `<button type="button" data-from="${k}" aria-pressed="${from === k}">${pick(zh, en)}</button>`;
  v.innerHTML = (V.bili ? `<span class="src" role="group" aria-label="${pick('播放源', 'Video source')}">${b('file', '本站 1080P', 'This site, 1080p')}${b('bili', '哔哩哔哩', 'Bilibili')}</span><a href="${esc(biliLink)}" target="_blank" rel="noopener">${pick('在哔哩哔哩打开 ↗', 'Open on Bilibili ↗')}</a>` : '') + `<span class="src-n" role="status">${esc(note)}</span>`;
  $$('[data-from]', v).forEach(x => x.onclick = () => { if (x.dataset.from === from) return; from = x.dataset.from; note = ''; drawBar(); $(`[data-from="${from}"]`, v).focus(); if (playing) playAt(lastT); });
}
function markChap(t) {
  let i = 0; CH.forEach((c, k) => { if (c.t <= t + .5) i = k; }); if (i === chapNow) return; chapNow = i;
  $$('.chap').forEach((b, k) => k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  const ol = $('#chaps'), b = $$('.chap')[i]; if (ol && b) { const li = b.parentNode; ol.scrollTo({ top: li.offsetTop - ol.clientHeight / 2 + li.clientHeight / 2, left: li.offsetLeft - ol.clientWidth / 2 + li.clientWidth / 2, behavior: calm ? 'auto' : 'smooth' }); }
}
function goVideo(t) { markChap(t); playAt(t); $('.deckv').scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); }
function bindPlay() {
  if (!playing) drawScreen(); else { chapNow = -1; const t = lastT; $('#screen').innerHTML = ''; playAt(t); }
  chapNow = -1; if (playing) markChap(lastT); drawBar();
  $$('.chap').forEach(b => b.addEventListener('click', () => { const t = CH[+b.dataset.i].t; markChap(t); playAt(t); }));
}

/* ---------- overview: four locks, one verb ---------- */
const LOCKS = ['gate', 'laser', 'breach', 'ring'];
function renderOverview() {
  const O = S.overview, by = t => O.blocks.filter(b => b.type === t), cols = by('cols')[0], tb = by('table')[0], verb = by('p')[0], cons = by('list')[0], h3 = by('h3'), r0 = S.mechanics.rows[0];
  return `<section class="sec s-over" id="overview"><div class="w">${head('overview', O.title, O.lead)}
    <div class="cols3 rv">${cols.items.map(i => `<div><h4>${md(i.h)}</h4><p>${md(i.t)}</p></div>`).join('')}</div>
    <h3 class="big rv">${md(h3[0].t)}</h3>
    <div class="locks">${tb.rows.map((r, i) => `<article class="lock l-${LOCKS[i]} rv">${clip(LOCKS[i], tr(r[0]))}<div><h4>${md(r[0])}</h4><dl><dt>${esc(tr(tb.head[1]))}</dt><dd>${md(r[1])}</dd><dt>${esc(tr(tb.head[2]))}</dt><dd>${md(r[2])}</dd></dl><button type="button" class="at seek" data-t="${secs(tr(r[3]))}">${esc(tr(tb.head[3]))}<b>${tr(r[3])}</b></button></div></article>`).join('')}</div></div>
    <div class="verb"><div class="w"><div class="ring" aria-hidden="true"></div><p class="rv">${md(verb.t)}</p>
      <ol class="uses rv">${r0.c.map(c => `<li><button type="button" class="seek" data-t="${secs(c[0])}"><img src="${kfs(c[3])}" alt="" loading="lazy" width="400" height="238"><b>${c[0]}</b><span>${esc(pick(c[1], c[2]))}</span></button></li>`).join('')}</ol></div></div>
    <div class="w cons"><h3 class="rv">${md(h3[1].t)}</h3><ol class="rv">${cons.items.map(i => `<li>${md(i)}</li>`).join('')}</ol></div></section>`;
}

/* ---------- layout: the ship comes apart, then the deck plans ---------- */
const ZONES = {
  '01_Start_Cabin': ['起始舱室', 'Start Cabin'], '02_Passenger': ['客舱区', 'Passenger'], '03_Atrium': ['中庭', 'Atrium'], '04_Dining': ['餐厅', 'Dining'],
  '05_Kitchen': ['厨房', 'Kitchen'], '06_Service': ['服务区', 'Service'], '07_Maintenance': ['维修区', 'Maintenance'], '08_Promenade': ['外甲板长廊', 'Promenade'],
  '09_Return': ['回程', 'Return'], '10_UpperAtrium': ['上层中庭', 'Upper Atrium'], '11_UpperInterior': ['上层室内', 'Upper Interior'], '12_UpperDeck': ['上层甲板', 'Upper Deck'],
  '13_Final': ['终点 / 停机坪', 'Final / Helipad'], '13_VIP_Manifest_SideObjective': ['VIP 运筹室', 'VIP Ops (side)'], '14_VIP_Evacuation_Control_Hall': ['VIP 撤离控制大厅', 'VIP Evacuation Hall'],
  '16_Security_Operations': ['安保运营中心', 'Security Ops']
};
const CLS = { // actor class -> [layer, symbol, zh, en]
  BP_AccessDoor: ['gate', 'sq', '权限门', 'Access door'], BP_WristbandUpgradeStation: ['gate', 'star', '腕表升级站', 'Wristband upgrade station'],
  BP_AccessCard_L1: ['gate', 'dia', '权限手环拾取点', 'Access wristband pickup'], BP_BreakableWall: ['gate', 'x', '可破坏墙', 'Breakable wall'],
  BP_LaserFoldingDoor: ['gate', 'bar', '激光折叠门', 'Laser folding door'], BP_BatteryObstacle: ['gate', 'rect', '电力升降门', 'Powered lift door'],
  BP_ElectricRotateDoor: ['gate', 'ring', '电击旋转门', 'Shock rotating door'],
  BP_WallBreaker: ['mech', 'sq', '破墙车', 'WallBreaker'], BP_Rail: ['mech', 'dot', '轨道段', 'Rail segment'], BP_RailTurntable: ['mech', 'ring', '轨道转盘', 'Rail turntable'],
  BP_TurntableButton: ['mech', 'dot', '转盘终端', 'Turntable terminal'], BP_RailLever: ['mech', 'dot', '轨道拉杆', 'Rail lever'],
  BP_LaserEmitter: ['mech', 'tri', '激光发射器', 'Laser emitter'], BP_LaserMixer: ['mech', 'dia', '混色器', 'Laser mixer'], BP_LaserReceiver: ['mech', 'trid', '激光接收器', 'Laser receiver'],
  BP_ColorPlateRack: ['mech', 'rect', '色片架', 'Colour plate rack'], BP_BatteryTrigger: ['mech', 'star', '电池放置点', 'Battery slot'], BP_PowerMachine: ['mech', 'rect', '电源机', 'Power unit'], BP_PowerMachine1: ['mech', 'rect', '电源机', 'Power unit'],
  BP_MovingObstacle: ['mech', 'bar', '移动障碍', 'Moving barrier'], BP_TriggerRotate: ['mech', 'dot', '旋转拉杆', 'Rotating lever'],
  BP_MechanismShot: ['mech', 'cam', '机关镜头', 'Reveal camera'], BP_PairShot: ['mech', 'cam', '双机关镜头', 'Paired reveal camera'], BP_StaircaseController: ['mech', 'dot', '楼梯控制台', 'Stair console'],
  BP_HumanSecurityGuard: ['enemy', 'x', '守卫', 'Guard'], BP_RobotEnemy: ['enemy', 'xb', '防弹机器人', 'Bulletproof robot'], BP_AI_Spawner: ['enemy', 'ring', '敌人生成点', 'Enemy spawner'],
  BP_PlatformElevator: ['vert', 'sq', '平台电梯', 'Platform elevator'], BP_LaserLift: ['vert', 'tri', '激光升降装置', 'Laser lift'], BP_MovingStaircase: ['vert', 'dia', '移动楼梯', 'Moving staircase'],
  BP_ZiplineStation: ['vert', 'ring', '滑索站', 'Zipline station'], BP_EvacuationHelipad: ['sight', 'star', '停机坪（地标）', 'Helipad (landmark)'],
  BP_RewardChest: ['reward', 'sq', '宝箱', 'Reward chest'], PlayerStart: ['path', 'dot', '起点', 'Player start'], BP_RadioTrigger: ['path', 'dot', '无线电触发', 'Radio trigger']
};

const LAYER_COLOR = { path: '#fff', gate: '#59b7ff', mech: '#ff8a3c', enemy: '#ff5a5f', vert: '#c9a6ff', reward: '#ffd23c', sight: '#3fe0b0' };
function sym(kind, x, y, r, color, hollow) {
  const f = hollow ? 'none' : color, s = color, sw = hollow ? 2.2 : 1.2;
  switch (kind) {
    case 'sq': return `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
    case 'rect': return `<rect x="${x - r * 1.2}" y="${y - r * .6}" width="${2.4 * r}" height="${1.2 * r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
    case 'bar': return `<rect x="${x - r * 1.3}" y="${y - r * .35}" width="${2.6 * r}" height="${.7 * r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
    case 'dia': return `<path d="M${x} ${y - r * 1.2}L${x + r * 1.2} ${y}L${x} ${y + r * 1.2}L${x - r * 1.2} ${y}Z" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
    case 'tri': return `<path d="M${x} ${y - r * 1.2}L${x + r * 1.1} ${y + r * .8}L${x - r * 1.1} ${y + r * .8}Z" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
    case 'trid': return `<path d="M${x} ${y + r * 1.2}L${x + r * 1.1} ${y - r * .8}L${x - r * 1.1} ${y - r * .8}Z" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
    case 'x': return `<path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" stroke="${s}" stroke-width="${r * .55}" stroke-linecap="round"/>`;
    case 'xb': return `<circle cx="${x}" cy="${y}" r="${r * 1.15}" fill="#1d1640" stroke="${s}" stroke-width="${r*.35}"/><path d="M${x - r * .6} ${y - r * .6}L${x + r * .6} ${y + r * .6}M${x + r * .6} ${y - r * .6}L${x - r * .6} ${y + r * .6}" stroke="${s}" stroke-width="${r * .4}" stroke-linecap="round"/>`;
    case 'ring': return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${s}" stroke-width="${r * .38}"/>`;
    case 'star': { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .55 : r * 1.35; d += (i ? 'L' : 'M') + (x + rr * Math.cos(a)).toFixed(1) + ' ' + (y + rr * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`; }
    case 'cam': return `<path d="M${x - r} ${y - r * .7}h${r * 1.3}v${r * 1.4}h${-r * 1.3}zM${x + r * .3} ${y}l${r * .9} ${-r * .7}v${r * 1.4}z" fill="${f}" stroke="${s}" stroke-width="1"/>`;
    default: return `<circle cx="${x}" cy="${y}" r="${r * .6}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
  }
}

const legendSym = (kind, color) => `<svg viewBox="-12 -12 24 24" aria-hidden="true">${sym(kind, 0, 0, 7, color)}</svg>`;
const NODE_DECK = [0, 5, 5, 5, 5, 5, 6, 5, 7, 7, 7, 6, 7, 6, 7, 8];
const zDeck = z => z < 350 ? 5 : z < 740 ? 6 : z < 1150 ? 7 : 8;
const DECK_Z = { 5: 0, 6: 400, 7: 800, 8: 1200 };
let mapS = { deck: 0, on: null, zoom: 1, node: 0 }, routeTm = 0;
function renderLayout() {
  const Lc = S.layout; if (!mapS.on) { mapS.on = {}; Lc.layers.forEach(l => mapS.on[l.id] = l.on); }
  const names = d => Lc.path.filter(p => NODE_DECK[p[0]] === d).map(p => pick(p[4], p[5]).replace(/ · L2$/, '')).join(pick('、', ', '));
  return `<section class="sec s-lay" id="layout"><div class="w">${head('layout', Lc.title, Lc.lead)}
    <div class="blow" id="blow">${[5, 6, 7, 8].map((d, i) => `<div class="lv" style="--i:${i};--d:${DECK[d]}"><img src="${SHIP}${d}-iso.webp" width="2000" height="769" loading="lazy" alt="${esc(deckName(d))}"><p><b>${deckName(d)}</b><i>z ${DECK_Z[d]}</i><span>${esc(names(d))}</span></p></div>`).join('')}</div>
    <div class="plan rv" id="plan">
      <div class="ctl"><span class="seg" role="group" aria-label="${pick('甲板', 'Deck')}">${[0, 8, 7, 6, 5].map(d => `<button type="button" data-deck="${d}" aria-pressed="${mapS.deck === d}" style="--d:${DECK[d] || '#fff'}">${d ? deckName(d) : pick('全船', 'All')}</button>`).join('')}</span>
        <button type="button" class="btn hot sm" id="route"><i class="tri"></i>${pick('走一遍路线', 'Walk the route')}</button><span class="seg r"><button type="button" data-z="1" aria-pressed="${mapS.zoom === 1}">1×</button><button type="button" data-z="2" aria-pressed="${mapS.zoom === 2}">2×</button></span></div>
      <div class="chips" role="group" aria-label="${pick('分析图层', 'Analysis layers')}">${Lc.layers.map(l => `<button type="button" class="chip" data-layer="${l.id}" aria-pressed="${mapS.on[l.id]}" style="--sw:${LAYER_COLOR[l.id]}"><i></i>${esc(tr(l.t))}</button>`).join('')}</div>
      <div class="map" id="map"></div>
      <div class="stn" id="stn" aria-live="polite"></div>
      <ol class="stops">${Lc.path.map(p => `<li><button type="button" data-n="${p[0]}" style="--d:${DECK[NODE_DECK[p[0]]]}"><b>${p[0]}</b><span>${esc(pick(p[4], p[5]))}</span></button></li>`).join('')}</ol>
      <div class="legend" id="legend"></div>
      <p class="small">${esc(tr(Lc.mapNote))} ${esc(pick('底图用关卡几何按正交俯视 / 侧视重新打光生成，颜色表示高度；悬停查看 Actor 名称与坐标，窄屏可左右滑动。', 'The base images are orthographic plan and side renders of the level geometry, tinted by height. Hover for actor names and coordinates; swipe sideways on small screens.'))}</p></div>
    <div class="finds">${Lc.findings.map(f => `<div class="rv"><h4>${md(f.h)}</h4><p>${md(f.t)}</p></div>`).join('')}</div>
    <h3 class="rv">${esc(pick('逐项分析', 'Breakdown'))}</h3>
    <dl class="kv rv">${Lc.analysis.map(a => `<div><dt>${md(a.k)}</dt><dd>${md(a.t)}</dd></div>`).join('')}</dl>
  </div></section>`;
}
const SY = 640, side = z => SY + 180 - (z - 900) / 9.846, VH = 1010;
function drawMap() {
  const box = $('#map'); if (!box || !M) return;
  const Lc = S.layout, on = mapS.on, D = mapS.deck, dw = Math.max(980, box.clientWidth) * mapS.zoom, k = 2600 / dw, u = n => +(n * k).toFixed(1), F = 'font-family="Bahnschrift,DIN Alternate,Arial Narrow,sans-serif"';
  const here = z => !D || zDeck(z) === D, both = (x, y, z, f) => f(px(x), py(y)) + f(px(x), side(z));
  let g = `<image href="${SHIP}${D ? 'c' + D : 'all'}-plan.webp" width="2600" height="620"/><image href="${SHIP}c8-side.webp" y="${SY}" width="2600" height="360"/>`;
  if (D) { const t = side(D === 8 ? 1650 : DECK_Z[D] + 380), b = side(DECK_Z[D] - 20); g += `<path d="M0 ${SY}H2600V${VH - 10}H0ZM0 ${t}V${b}H2600V${t}Z" fill="#1d1640" fill-opacity=".72" fill-rule="evenodd"/>`; }
  g += `<g fill="#b9add9" font-size="${u(11)}" ${F}><text x="${u(6)}" y="${u(14)}">${pick('俯视', 'PLAN')}</text><text x="${u(6)}" y="${SY + u(14)}">${pick('侧视', 'SIDE')}</text>`;
  for (let x = -9000; x <= 15000; x += 3000) g += `<text x="${px(x)}" y="${VH - u(3)}" text-anchor="middle">${x / 100} m</text>`;
  for (const d of [5, 6, 7, 8]) g += `<text x="2592" y="${side(DECK_Z[d]) + u(4)}" text-anchor="end" fill="${DECK[d]}">${deckName(d)}</text>`;
  g += '</g>';
  if (D) {
    const zc = {}; M.floors.forEach(([zone, x, y, w, h, z]) => { if (zDeck(z) === D && z % 400 < 330) (zc[zone] = zc[zone] || []).push([x + w / 2, y + h / 2, w * h]); });
    Object.keys(zc).forEach(z => { const n = ZONES[z]; if (!n) return; let a = 0, b = 0, s = 0; zc[z].forEach(p => { a += p[0] * p[2]; b += p[1] * p[2]; s += p[2]; }); g += `<text x="${px(a / s)}" y="${py(b / s)}" fill="#fff" fill-opacity=".92" font-size="${u(11.5)}" text-anchor="middle" style="paint-order:stroke" stroke="#1d1640" stroke-width="${u(3.5)}">${esc(pick(n[0], n[1]))}</text>`; });
  }
  let m = '';
  if (on.sight) {
    const hp = M.actors.find(a => a[0] === 'BP_EvacuationHelipad'), T = [px(hp[2]), py(hp[3])], T2 = [T[0], side(hp[4])];
    Lc.sight.forEach(s => { const z = s[5] || 0, tip = `${esc(s[2] + ' · ' + pick(s[3], s[4]))}|${esc(pick('视线起点为所在区域的近似位置', 'Viewpoint is approximate within its zone'))}`;
      [[px(s[0]), py(s[1]), T], [px(s[0]), side(z + 160), T2]].forEach(([x, y, t]) => { m += `<line x1="${x}" y1="${y}" x2="${t[0]}" y2="${t[1]}" stroke="${LAYER_COLOR.sight}" stroke-width="${u(2)}" stroke-dasharray="${u(7)} ${u(5)}"/><g class="mk" data-tip="${tip}"><circle cx="${x}" cy="${y}" r="${u(6)}" fill="#1d1640" stroke="${LAYER_COLOR.sight}" stroke-width="${u(2.2)}"/><circle cx="${x}" cy="${y}" r="${u(14)}" fill="transparent"/></g><text x="${x}" y="${y - u(11)}" fill="${LAYER_COLOR.sight}" font-size="${u(12)}" text-anchor="middle" ${F} style="paint-order:stroke" stroke="#1d1640" stroke-width="${u(3)}">${s[2]}</text>`; }); });
    m += `<text x="${T[0]}" y="${T[1] - u(16)}" fill="${LAYER_COLOR.sight}" font-size="${u(12)}" text-anchor="middle" ${F} style="paint-order:stroke" stroke="#1d1640" stroke-width="${u(3)}">${pick('停机坪', 'Helipad')} 14:15</text>`;
  }
  M.actors.forEach(a => {
    const c = CLS[a[0]]; if (!c || !on[c[0]] || c[0] === 'path' || !here(a[4])) return;
    m += both(a[2], a[3], a[4], (x, y) => `<g class="mk" data-tip="${esc(pick(c[2], c[3]))} · ${esc(a[1])}|x ${a[2]}  y ${a[3]}  z ${a[4]}"><circle cx="${x}" cy="${y}" r="${u(10.5)}" fill="#1d1640" fill-opacity=".82"/>${sym(c[1], x, y, u(c[1] === 'dot' ? 6.5 : 5.6), LAYER_COLOR[c[0]])}<circle cx="${x}" cy="${y}" r="${u(12)}" fill="transparent"/></g>`);
  });
  if (on.vert && here(600)) { const st = M.actors.find(a => a[0] === 'BP_MovingStaircase'); if (st) { const x1 = px(st[2]), x2 = px(st[2] + 1390), y = py(st[3]); m += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${LAYER_COLOR.vert}" stroke-width="${u(2)}" stroke-dasharray="${u(3)} ${u(4)}"/><text x="${(x1 + x2) / 2}" y="${y + u(17)}" fill="${LAYER_COLOR.vert}" font-size="${u(11)}" text-anchor="middle" ${F}>A ⇄ B 13.9 m</text>`; } }
  if (on.enemy && M.routes) Object.values(M.routes).forEach(r => { if (here(r[0][2])) m += `<polygon points="${r.map(p => px(p[0]) + ',' + py(p[1])).join(' ')}" fill="none" stroke="${LAYER_COLOR.enemy}" stroke-width="${u(2)}" stroke-dasharray="${u(5)} ${u(4)}"/>`; });
  if (on.path) {
    [p => py(p[2]), p => side(p[3])].forEach((fy, v) => {
      const P = Lc.path.map(p => [px(p[1]), fy(p)]);
      m += `<polyline points="${P.map(p => p.join(',')).join(' ')}" fill="none" stroke="#1d1640" stroke-opacity=".55" stroke-width="${u(5)}" stroke-linejoin="round"/><polyline points="${P.map(p => p.join(',')).join(' ')}" fill="none" stroke="#fff" stroke-width="${u(2)}" stroke-linejoin="round" stroke-dasharray="${u(6)} ${u(4)}"/>`;
      Lc.path.forEach((p, i) => { const d = NODE_DECK[p[0]], [x, y] = P[i]; m += `<g class="mk nd" data-n="${p[0]}" opacity="${D && d !== D ? .32 : 1}" data-tip="${p[0]} · ${esc(pick(p[4], p[5]))}|${deckName(d)} · ${p[7] ? esc(pick('位置由推断得出', 'position inferred')) : 'x ' + p[1] + '  y ' + p[2] + '  z ' + p[3]}"><circle cx="${x}" cy="${y}" r="${u(10)}" fill="${p[7] ? '#1d1640' : DECK[d]}" stroke="${p[7] ? DECK[d] : '#1d1640'}" stroke-width="${u(2)}"/><text x="${x}" y="${y + u(4)}" font-size="${u(11.5)}" font-weight="700" text-anchor="middle" ${F} fill="${p[7] ? DECK[d] : '#1d1640'}">${p[0]}</text><circle cx="${x}" cy="${y}" r="${u(15)}" fill="transparent"/></g>`; });
    });
  }
  m += `<g id="ping" ${mapS.node ? '' : 'visibility="hidden"'}><circle class="pg a" r="${u(17)}" fill="none" stroke="#fff" stroke-width="${u(3)}"/><circle class="pg b" r="${u(17)}" fill="none" stroke="#fff" stroke-width="${u(3)}"/></g>`;
  box.innerHTML = `<svg viewBox="0 0 2600 ${VH}" style="width:${mapS.zoom * 100}%" role="img" aria-label="${esc(pick('TB 关卡俯视图与侧视图，标出 15 个路线节点', 'Plan and side view of the TB level with the 15 route stops'))}">${g}${m}</svg>`;
  movePing();
  const leg = [], seen = {};
  if (on.path) leg.push(`<span><svg viewBox="-12 -12 24 24"><circle r="8" fill="#fff"/></svg>${esc(pick('路线节点（录屏顺序）', 'Route stop (capture order)'))}</span><span><svg viewBox="-12 -12 24 24"><circle r="7" fill="none" stroke="#fff" stroke-width="2.4"/></svg>${esc(pick('空心：位置推断', 'Hollow: position inferred'))}</span>`);
  M.actors.forEach(a => { const c = CLS[a[0]]; if (!c || !on[c[0]] || c[0] === 'path' || !here(a[4]) || seen[c[2]]) return; seen[c[2]] = 1; leg.push(`<span>${legendSym(c[1], LAYER_COLOR[c[0]])}${esc(pick(c[2], c[3]))}</span>`); });
  if (on.enemy) leg.push(`<span><svg viewBox="-12 -12 24 24"><path d="M-10 0H10" stroke="${LAYER_COLOR.enemy}" stroke-width="3" stroke-dasharray="5 3"/></svg>${esc(pick('巡逻循环（安保下层大厅、外甲板机器人）', 'Patrol loop (security lower hall, promenade robot)'))}</span>`);
  if (on.sight) leg.push(`<span><svg viewBox="-12 -12 24 24"><path d="M-10 0H10" stroke="${LAYER_COLOR.sight}" stroke-width="3" stroke-dasharray="5 3"/></svg>${esc(pick('看到直升机的时刻（示意视线）', 'Moments the helicopter is seen (schematic)'))}</span>`);
  $('#legend').innerHTML = leg.join('');
}
function movePing() {
  const p = S.layout.path[mapS.node - 1], g = $('#ping'), st = $('#stn'); if (!g) return;
  $$('.stops button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === mapS.node));
  if (!p) { g.setAttribute('visibility', 'hidden'); st.innerHTML = `<span>${esc(pick('点一个编号，或按“走一遍路线”，看 15 个节点怎么串起来。', 'Pick a number, or press “Walk the route”, to see how the 15 stops connect.'))}</span>`; return; }
  g.setAttribute('visibility', 'visible'); const [a, b] = $$('.pg', g), at = (e, x, y) => { e.style.transform = `translate(${x}px,${y}px)`; };
  at(a, px(p[1]), py(p[2])); at(b, px(p[1]), side(p[3])); const d = NODE_DECK[p[0]];
  st.innerHTML = `<b style="--d:${DECK[d]}">${p[0]}</b><strong>${esc(pick(p[4], p[5]))}</strong><span>${deckName(d)} · z ${p[3]}${p[7] ? esc(pick(' · 位置推断', ' · inferred')) : ''}</span><button type="button" class="at seek" data-t="${secs(p[6])}">${esc(pick('在视频里看', 'Watch at'))}<b>${p[6]}</b></button>`;
  const box = $('#map'), sc = box.scrollWidth / 2600; if (box.scrollWidth > box.clientWidth + 4) box.scrollTo({ left: px(p[1]) * sc - box.clientWidth / 2, behavior: calm ? 'auto' : 'smooth' });
}
function stopRoute() { clearInterval(routeTm); routeTm = 0; const b = $('#route'); if (b) b.innerHTML = `<i class="tri"></i>${pick('走一遍路线', 'Walk the route')}`; }
function setDeck(d) { mapS.deck = d; $$('#plan [data-deck]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.deck === d)); drawMap(); }
function bindMap() {
  $$('#plan [data-deck]').forEach(b => b.addEventListener('click', () => { stopRoute(); setDeck(+b.dataset.deck); }));
  $$('#plan .chip').forEach(b => b.addEventListener('click', () => { const id = b.dataset.layer; mapS.on[id] = !mapS.on[id]; b.setAttribute('aria-pressed', mapS.on[id]); drawMap(); }));
  $$('#plan [data-z]').forEach(b => b.addEventListener('click', () => { mapS.zoom = +b.dataset.z; $$('#plan [data-z]').forEach(x => x.setAttribute('aria-pressed', x === b)); drawMap(); }));
  const go = n => { mapS.node = n; if (!mapS.on.path) { mapS.on.path = true; $('#plan [data-layer=path]').setAttribute('aria-pressed', true); drawMap(); } if (mapS.deck && NODE_DECK[n] !== mapS.deck) setDeck(0); else movePing(); };
  $$('.stops button').forEach(b => b.addEventListener('click', () => { stopRoute(); go(+b.dataset.n); }));
  $('#map').addEventListener('click', e => { const n = e.target.closest('.nd'); if (n) { stopRoute(); go(+n.dataset.n); } });
  $('#route').addEventListener('click', () => {
    if (routeTm) return stopRoute(); if (mapS.deck) setDeck(0); go(1); $('#route').innerHTML = `<i class="sq"></i>${pick('停下', 'Stop')}`;
    routeTm = setInterval(() => { if (mapS.node >= 15) return stopRoute(); go(mapS.node + 1); }, 1500);
  });
  drawMap();
}

/* ---------- pacing ---------- */
let paceTable = false;
const GRP = { puzzle: '#7fd0ff', explore: '#ffd27c', travel: '#ffd27c', reward: '#ffd27c', trans: '#ffd27c', observe: '#d9b3ff', extract: '#d9b3ff', combat: '#ff6b5e', analysis: '#a99bb8' };
const SHARE_C = ['#7fd0ff', '#ffd27c', '#d9b3ff', '#ff6b5e'];
function renderPacing() {
  const P = S.pacing;
  return `<section class="sec s-flow" id="flow"><div class="w">${head('flow', P.title, P.lead)}
    <div class="share rv" role="img" aria-label="${esc(P.share.map(s => tr(s[0]) + ' ' + s[2] + '%').join(', '))}">${P.share.map((s, i) => `<div style="flex:${s[2]} 1 0;--c:${SHARE_C[i]}"><b>${s[2]}%</b><span>${md(s[0])}<i>≈ ${s[1]} s</i></span></div>`).join('')}</div><p class="small rv">${md(P.shareNote)}</p>
    <div class="pace rv"><div class="wg-h"><b>${esc(pick('Gameplay Beats 时间轴', 'Gameplay beats timeline'))}</b><span class="seg"><button type="button" id="paceChart" aria-pressed="${!paceTable}">${esc(tr(U.chartView))}</button><button type="button" id="paceTbl" aria-pressed="${paceTable}">${esc(tr(U.tableView))}</button></span></div>
      <div class="pace-box" id="paceBox"></div><p class="small">${md(P.caveat)}</p></div>
    <div class="finds five">${P.points.map(p => `<div class="rv"><h4>${md(p.h)}</h4><p>${md(p.t)}</p></div>`).join('')}</div>
  </div></section>`;
}
function drawPacing() {
  const P = S.pacing, box = $('#paceBox'); if (!box) return;
  if (paceTable) { box.innerHTML = table([L2('视频时间', 'Video time'), L2('类型', 'Type'), L2('段落', 'Beat'), L2('实机时长', 'Gameplay length')], P.beats.slice().sort((a, b) => a[1] - b[1]).map(b => [mmss(b[1]) + '–' + mmss(b[2]), tr(P.lanes.find(l => l.id === b[0]).t), pick(b[3], b[4]), b[5] + ' s'])); return; }
  const W = 1140, L = 112, R = 12, top = 118, lh = 27, H = top + P.lanes.length * lh + 28, tx = t => L + t / 900 * (W - L - R), cy = v => 104 - v * 84, F = 'font-family="Bahnschrift,DIN Alternate,Arial Narrow,sans-serif"';
  const pts = P.intent.map(p => [tx(p[0]), cy(p[1])]); let d = 'M' + pts[0].join(' ');
  for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [x, y] = pts[i], m = (a + x) / 2; d += ` C${m} ${b} ${m} ${y} ${x} ${y}`; }
  let s = `<defs><linearGradient id="gp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8f5e" stop-opacity=".95"/><stop offset="1" stop-color="#ff8f5e" stop-opacity=".12"/></linearGradient></defs>`;
  s += `<path d="${d} L${pts[pts.length - 1][0]} 106 L${pts[0][0]} 106Z" fill="url(#gp)"/><path d="${d}" fill="none" stroke="#ffe3cf" stroke-width="2"/><text x="${L}" y="12" fill="#f3dfe6" font-size="12">${esc(pick('设计预期压力（定性示意，不是测量值）', 'Intended pressure (qualitative, not measured)'))}</text>`;
  for (let m = 0; m <= 15; m++) s += `<line x1="${tx(m * 60)}" y1="${top - 8}" x2="${tx(m * 60)}" y2="${H - 22}" stroke="#fff" stroke-opacity=".1"/><text x="${tx(m * 60)}" y="${H - 6}" fill="#cbb7c9" font-size="12" text-anchor="middle" ${F}>${m}:00</text>`;
  P.lanes.forEach((l, i) => { const y = top + i * lh; s += `<line x1="${L}" y1="${y + lh}" x2="${W - R}" y2="${y + lh}" stroke="#fff" stroke-opacity=".09"/><text x="${L - 10}" y="${y + lh / 2 + 5}" fill="#f3dfe6" font-size="13" text-anchor="end">${esc(tr(l.t))}</text>`; });
  P.beats.forEach(b => { const y = top + P.lanes.findIndex(l => l.id === b[0]) * lh + 5, x = tx(b[1]), w = Math.max(4, tx(b[2]) - x - 1); s += `<rect class="mk seek" x="${x}" y="${y}" width="${w}" height="${lh - 10}" rx="3" fill="${GRP[b[0]]}" data-t="${Math.floor(b[1])}" data-tip="${esc(pick(b[3], b[4]))}|${esc(pick('视频', 'Video'))} ${mmss(b[1])}–${mmss(b[2])} · ${esc(pick('实机', 'gameplay'))} ${b[5]} s"/>`; });
  const ai = P.lanes.findIndex(l => l.id === 'analysis'), nm = { freeze: L2('定格解析', 'Freeze'), compare: L2('前后对比', 'Before / after'), slow: L2('慢动作', 'Slow motion') };
  P.analysis.forEach(a => { s += `<rect class="mk seek" x="${tx(a[0])}" y="${top + ai * lh + 5}" width="${Math.max(4, tx(a[1]) - tx(a[0]) - 1)}" height="${lh - 10}" rx="3" fill="${GRP.analysis}" data-t="${Math.floor(a[0])}" data-tip="${esc(tr(nm[a[2]]))}|${mmss(a[0])}–${mmss(a[1])} · ${esc(pick('视频解析，不计入游戏时间', 'video note, not gameplay'))}"/>`; });
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(pick('关卡节奏时间轴', 'Pacing timeline'))}">${s}</svg>`;
}
const L2 = (zh, en) => ({ zh, en });
function bindPacing() {
  const a = $('#paceChart'), b = $('#paceTbl'), set = v => { paceTable = v; a.setAttribute('aria-pressed', !v); b.setAttribute('aria-pressed', v); drawPacing(); };
  a.addEventListener('click', () => set(false)); b.addEventListener('click', () => set(true)); drawPacing();
}

/* ---------- guidance: annotated frames on exit-sign green ---------- */
function annotated(it) {
  const W = 1000, H = Math.round(W * 954 / 1600), X = v => v * W / 100, Y = v => v * H / 100; let s = '', labs = '';
  const pos = (x, y) => x > 58 ? `right:${(100 - x).toFixed(1)}%;top:${y}%;transform:translate(0,-100%)` : `left:${x}%;top:${y}%`, two = f => f('#fff', 9) + f('#007a4b', 4.5);
  it.marks.forEach(m => {
    if (m.t === 'box') { s += two((c, w) => `<rect x="${X(m.x)}" y="${Y(m.y)}" width="${X(m.w)}" height="${Y(m.h)}" fill="none" stroke="${c}" stroke-width="${w}"/>`); labs += `<span class="lab" style="${pos(m.x, m.y)}">${esc(tr(m.label))}</span>`; }
    if (m.t === 'pt') { s += two((c, w) => `<circle cx="${X(m.x)}" cy="${Y(m.y)}" r="24" fill="none" stroke="${c}" stroke-width="${w}"/>`); labs += `<span class="lab" style="${pos(m.x + 2.8, m.y - 2.8)}">${esc(tr(m.label))}</span>`; }
    if (m.t === 'arrow') { const a = Math.atan2(Y(m.y2) - Y(m.y1), X(m.x2) - X(m.x1)), x = X(m.x2), y = Y(m.y2), q = (r, o) => `${(x - r * Math.cos(a + o)).toFixed(1)} ${(y - r * Math.sin(a + o)).toFixed(1)}`; s += two((c, w) => `<path d="M${X(m.x1)} ${Y(m.y1)}L${x} ${y}M${q(30, .5)}L${x} ${y}L${q(30, -.5)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`); labs += `<span class="lab" style="${pos((m.x1 + m.x2) / 2, (m.y1 + m.y2) / 2)}">${esc(tr(m.label))}</span>`; }
  });
  return `<figure class="ann"><div class="ann-box"><img loading="lazy" decoding="async" src="${esc(it.img)}" alt="${esc(tr(it.h))}" data-zoom="${esc(it.img)}" data-cap="${esc(tr(it.h))}"><div class="ov"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${s}</svg>${labs}</div></div><figcaption><span class="srcn">${esc(tr(it.src))}</span></figcaption></figure>`;
}
let annOn = true;
function renderGuidance() {
  const G = S.guidance;
  return `<section class="sec s-gui${annOn ? '' : ' plain'}" id="guidance"><div class="w">${head('guidance', G.title, G.lead)}
    <button type="button" class="btn sm" id="annBtn" aria-pressed="${annOn}">${esc(tr(annOn ? U.annotOff : U.annotOn))}</button>
    <div class="guis">${G.items.map(it => `<article class="rv">${annotated(it)}<div><h4>${md(it.h)}</h4><p class="tags">${esc(tr(it.tags))}</p><p>${md(it.t)}</p></div></article>`).join('')}</div>
    <div class="lite rv">${cmp(G.lighting.compare)}<div><h3>${md(G.lighting.h)}</h3><p>${md(G.lighting.t)}</p>${list(G.lighting.notes)}</div></div></div></section>`;
}
function bindAnn() { const b = $('#annBtn'); b.addEventListener('click', () => { annOn = !annOn; $('#guidance').classList.toggle('plain', !annOn); b.setAttribute('aria-pressed', annOn); b.textContent = tr(annOn ? U.annotOff : U.annotOn); }); }

/* ---------- mechanics: every row is a rail line ---------- */
function renderMechanics() {
  const Mc = S.mechanics;
  return `<section class="sec s-mec" id="mechanics"><div class="w">${head('mechanics', Mc.title, Mc.lead)}
    <div class="lines rv"><div class="ln hd"><span></span>${Mc.stages.map(s => `<b>${esc(tr(s))}</b>`).join('')}</div>
      ${Mc.rows.map(r => { const last = r.c.reduce((a, c, i) => c ? i : a, 0), first = r.c.findIndex(Boolean); return `<div class="ln" style="--a:${first};--z:${last}"><h4>${md(r.n)}</h4>${r.c.map(c => c ? `<button type="button" class="st" data-zoom="${kf(c[3])}" data-cap="${esc(c[0] + ' · ' + pick(c[1], c[2]))}"><img src="${kfs(c[3])}" alt="" loading="lazy" width="400" height="238"><b>${c[0]}</b><span>${esc(pick(c[1], c[2]))}</span></button>` : '<i class="no">—</i>').join('')}</div>`; }).join('')}</div>
    <p class="small rv">${md(Mc.matrixNote)}</p>
    <div class="finds two">${Mc.notes.map(n => `<div class="rv"><h4>${md(n.h)}</h4><p>${md(n.t)}</p></div>`).join('')}</div></div></section>`;
}

/* ---------- case studies ---------- */
function widgetStair() {
  return widget('wStair', pick('试一试：楼梯停在哪边，就能去哪边', 'Try it: where the stair docks decides where you can go'), pick('概念示意图 · 非比例 · 依据楼梯 A / B 坐标与灯光设计记录', 'Concept diagram · not to scale · from stair A / B coordinates and lighting notes'), `
    <div class="row"><button type="button" class="btn sm" data-pos="A" aria-pressed="true">${esc(pick('楼梯停在 A', 'Stair at A'))}</button><button type="button" class="btn sm" data-pos="B" aria-pressed="false">${esc(pick('楼梯停在 B', 'Stair at B'))}</button><span class="small">${esc(pick('按游戏里的真实时长 2.5 秒移动', 'Moves in the real in-game 2.5 s'))}</span></div>
    <div class="two-c"><div><svg id="stairSvg" viewBox="0 0 520 300"></svg><p class="say" id="stairStatus"></p></div>
    <div><figure class="fig"><button class="zoom" type="button" id="stairShotBtn" data-zoom="assets/img/ba/stair_ab_before.jpg"><img id="stairShot" src="assets/img/ba/stair_ab_before.jpg" alt="${esc(pick('楼梯位置实机截图', 'Capture of the stair position'))}" loading="lazy"></button><figcaption><span class="srcn">${esc(pick('实机截图 · 同一机位，楼梯在 A / B（排练副本）', 'Capture · same camera, stair at A / B (rehearsal copy)'))}</span></figcaption></figure><ul class="yn" id="stairList"></ul></div></div>`);
}
let stairPos = 'A', stairBusy = false, stairX = 0;
function drawStair(x, moving) {
  const svg = $('#stairSvg'); if (!svg) return;
  const ax = 150, bx = 370, sx = ax + (bx - ax) * x, A = !moving && x === 0, B = !moving && x === 1, G = '#0d8a50', R = '#c8322b', ink = '#33224f';
  const area = (X, Y, w, h, t, sub, ok) => `<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="4" fill="${ok ? '#fff' : '#d9cbe0'}" stroke="${ok ? ink : '#a895b5'}" stroke-width="${ok ? 2 : 1.2}"/><text x="${X + 12}" y="${Y + 23}" fill="${ok ? ink : '#6d5a7c'}" font-size="14.5" font-weight="700">${esc(t)}</text><text x="${X + 12}" y="${Y + 42}" fill="${ok ? G : '#6d5a7c'}" font-size="12.5">${esc(sub)}</text>`;
  const can = o => o ? pick('可以到达', 'reachable') : pick('到不了', 'not reachable'), mc = moving ? R : '#7a49c9';
  svg.innerHTML = area(20, 20, 200, 58, pick('上层区域 A', 'Upper area A'), can(A), A) + area(300, 20, 200, 58, pick('上层区域 B', 'Upper area B'), can(B), B)
    + area(20, 152, 480, 58, pick('安保平台 z 600 · 楼梯控制台', 'Security platform z 600 · stair console'), pick('一直可以到达', 'always reachable'), true) + area(20, 232, 480, 54, pick('下层 z 400', 'Lower floor z 400'), pick('经固定楼梯连到平台', 'fixed stair to the platform'), true)
    + [[ax, 'A', A], [bx, 'B', B]].map(([X, t, o]) => o ? '' : `<rect x="${X - 34}" y="141" width="68" height="7" rx="2" fill="#fff" stroke="${ink}" stroke-width="1"/><text x="${X}" y="118" fill="#6d5a7c" font-size="14" font-weight="700" text-anchor="middle">${t}</text>`).join('')
    + `<path d="M${sx - 40} 152 L${sx + 6} 78 L${sx + 40} 78 L${sx - 6} 152Z" fill="${mc}" fill-opacity=".25" stroke="${mc}" stroke-width="2.5"/>` + [0, 1, 2, 3, 4, 5].map(i => `<path d="M${sx - 35 + i * 7.6} ${145 - i * 12}h33" stroke="${mc}" stroke-width="1.6"/>`).join('')
    + `<circle cx="474" cy="181" r="11" fill="${moving ? R : '#22c06b'}" stroke="${ink}" stroke-width="2"/><text x="456" y="198" fill="${moving ? R : G}" font-size="12" text-anchor="end">${moving ? pick('运动中：红，忽略输入', 'moving: red, input ignored') : pick('绿：可电击触发', 'green: shoot to trigger')}</text>`;
}
function stairInfo() {
  const A = stairPos === 'A';
  $('#stairList').innerHTML = [[A, pick('上层 A：从这里可以望见目标门（升级站所在）和可破坏墙', 'Upper A: view of the goal door (upgrade station) and the breakable wall')], [!A, pick('上层 B：登上后能看到观景层的另一组机关（混色器与滑轨）', 'Upper B: reveals the gallery’s other devices (mixer and rail)')], [null, pick('空着的停靠口露出整条同型灯带，暗示楼梯可以去那里', 'The empty dock shows its full light strip, hinting the stair can go there')]]
    .map(([ok, t]) => `<li class="${ok == null ? 'cue' : ok ? 'yes' : 'no'}"><b>${ok == null ? pick('提示', 'Cue') : ok ? pick('能去', 'Open') : pick('去不了', 'Shut')}</b><span>${esc(t)}</span></li>`).join('');
  $('#stairShot').src = $('#stairShotBtn').dataset.zoom = 'assets/img/ba/stair_ab_' + (A ? 'before' : 'after') + '.jpg';
  $('#stairStatus').textContent = pick(`楼梯停在 ${stairPos}，安保平台和上层 ${stairPos} 连通。`, `The stair is at ${stairPos}: the platform connects to upper area ${stairPos}.`);
}
function bindStair() {
  if (!$('#wStair')) return; stairBusy = false; stairX = stairPos === 'A' ? 0 : 1; drawStair(stairX, false); stairInfo();
  const bs = $$('#wStair [data-pos]'); bs.forEach(x => x.setAttribute('aria-pressed', x.dataset.pos === stairPos));
  bs.forEach(b => b.addEventListener('click', () => {
    const to = b.dataset.pos; if (stairBusy || to === stairPos) return; stairBusy = true; bs.forEach(x => { x.disabled = true; x.setAttribute('aria-pressed', x === b); });
    $('#stairStatus').textContent = pick('楼梯移动中，2.5 秒。', 'The stair is moving, 2.5 s.');
    const a = stairX, z = to === 'A' ? 0 : 1, t0 = performance.now(), D = calm ? 1 : 2500;
    requestAnimationFrame(function step(now) {
      const k = Math.max(0, Math.min(1, (now - t0) / D)), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; stairX = a + (z - a) * e; drawStair(k < 1 ? stairX : z, k < 1);
      if (k < 1) requestAnimationFrame(step); else { stairX = z; stairPos = to; stairBusy = false; bs.forEach(x => x.disabled = false); stairInfo(); }
    });
  }));
}

const LCOL = { R: '#ff4d4d', G: '#36e07f', B: '#4f86ff', Y: '#ffe14a', M: '#e25cff', C: '#45e6ff', W: '#ffffff' };
const LNAME = { R: ['红', 'Red'], G: ['绿', 'Green'], B: ['蓝', 'Blue'], Y: ['黄', 'Yellow'], M: ['紫', 'Purple'], C: ['青', 'Cyan'], W: ['白', 'White'] };
const laser = { e: [{ plate: 'G', aim: true }, { plate: 'R', aim: false }], target: 'Y' };
const mix = cols => { const s = new Set(cols), r = s.has('R'), g = s.has('G'), b = s.has('B'); return r && g && b ? 'W' : r && g ? 'Y' : r && b ? 'M' : g && b ? 'C' : r ? 'R' : g ? 'G' : b ? 'B' : ''; };
function widgetLaser() {
  const em = laser.e.map((e, i) => `<div class="em"><b>${pick('发射器 ', 'Emitter ')}${i + 1}</b><span class="pl" role="group" aria-label="${pick('色片', 'Colour plate')}">${['R', 'G', 'B'].map(c => `<button type="button" data-e="${i}" data-c="${c}" aria-pressed="${e.plate === c}" aria-label="${pick(LNAME[c][0], LNAME[c][1])}" style="--c:${LCOL[c]}"></button>`).join('')}</span><button type="button" class="btn sm" data-aim="${i}" aria-pressed="${e.aim}">${e.aim ? pick('已对准混色器', 'Aimed at mixer') : pick('电击：转向混色器', 'Shock: turn to mixer')}</button></div>`).join('');
  const tg = [['Y', '5:08', '教学间的门', 'Intro room door'], ['C', '7:42', '甲板的门', 'Deck door'], ['M', '11:14', 'VIP 大厅', 'VIP hall']].map(t => `<button type="button" class="btn sm" data-target="${t[0]}" aria-pressed="${laser.target === t[0]}"><i class="dot" style="--c:${LCOL[t[0]]}"></i>${t[1]} ${pick(t[2], t[3])}</button>`).join('');
  return widget('wLaser', pick('试一试：配出接收器要的颜色', 'Try it: mix the colour the receiver wants'), pick('机制解释示意 · 不是游戏复刻', 'Mechanic explainer · not a recreation of the game'), `
    <div class="row"><span>${pick('要打开：', 'Open:')}</span>${tg}</div><svg id="laserSvg" viewBox="0 0 760 250"></svg><p class="say" id="laserStatus"></p><div class="ems">${em}</div>
    <p class="small">${linkTs(esc(pick('发射器固定在场景里，不能搬；“对准”就是游戏里用电击球转动发射头。三个目标对应视频里的三扇门：绿 + 红 = 黄（5:08）、绿 + 蓝 = 青（7:42）、红 + 蓝 = 紫（11:14）。接收器测试里还验证过白色和“颜色不符”的反馈。', 'Emitters are fixed in the world; “aimed” stands for turning the head with a shock orb. The three goals match three doors in the video: green + red = yellow (5:08), green + blue = cyan (7:42), red + blue = purple (11:14). Receiver tests also covered white and the “wrong colour” response.')))}</p>`);
}
function drawLaser() {
  const svg = $('#laserSvg'); if (!svg) return;
  const out = mix(laser.e.filter(e => e.aim).map(e => e.plate)), ok = out === laser.target, ey = [62, 188], mx = 400, my = 125, rx = 640, nm = c => pick(LNAME[c][0], LNAME[c][1]);
  const beam = (x1, y1, x2, y2, c, w) => `<g stroke="${c}" stroke-linecap="round"><path d="M${x1} ${y1}L${x2} ${y2}" stroke-width="${w * 3.4}" opacity=".22"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke-width="${w * 1.7}" opacity=".5"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#fff" stroke-width="${w * .6}"/></g>`;
  let s = '';
  laser.e.forEach((e, i) => {
    const c = LCOL[e.plate], y = ey[i], a = e.aim ? Math.atan2(my - y, mx - 84) : (i ? .5 : -.5), ex = 84 + 44 * Math.cos(a), yy = y + 44 * Math.sin(a);
    s += e.aim ? beam(ex, yy, mx - 30, my + (i ? 12 : -12), c, 6) : beam(ex, yy, 84 + 190 * Math.cos(a), y + 190 * Math.sin(a), c, 6);
    s += `<g transform="translate(84 ${y}) rotate(${a * 180 / Math.PI})"><rect x="-34" y="-24" width="70" height="48" rx="6" fill="#e9dff5"/><rect x="36" y="-15" width="9" height="30" rx="3" fill="${c}"/><rect x="-25" y="-15" width="22" height="30" rx="3" fill="${c}"/></g><text x="84" y="${y + 46 * (i ? 1 : 1)}" fill="#cbb6ea" font-size="13" text-anchor="middle">${pick('发射器 ', 'Emitter ')}${i + 1}</text>`;
  });
  if (out) s += beam(mx + 34, my, rx - 34, my, LCOL[out], 7);
  s += `<path d="M${mx - 18} ${my - 34}h36l18 18v32l-18 18h-36l-18-18v-32z" fill="#e9dff5" stroke="${out ? LCOL[out] : '#8b77a8'}" stroke-width="4"/><circle cx="${mx}" cy="${my}" r="13" fill="${out ? LCOL[out] : '#8b77a8'}"/><text x="${mx}" y="${my + 58}" fill="#cbb6ea" font-size="13" text-anchor="middle">${pick('混色器', 'Mixer')}</text>`;
  s += `<circle cx="${rx}" cy="${my}" r="32" fill="#2a1a45" stroke="${LCOL[laser.target]}" stroke-width="8"/><circle cx="${rx}" cy="${my}" r="14" fill="${ok ? LCOL[laser.target] : '#4a3868'}"/><text x="${rx}" y="${my + 58}" fill="#cbb6ea" font-size="13" text-anchor="middle">${pick('接收器', 'Receiver')}</text>`;
  s += `<rect x="694" y="${my - 62}" width="46" height="124" fill="#140a26" stroke="${ok ? '#36e07f' : '#ff5a5f'}" stroke-width="4"/><rect x="${ok ? 678 : 697}" y="${my - 59}" width="20" height="118" fill="#e9dff5"/><rect x="${ok ? 736 : 717}" y="${my - 59}" width="20" height="118" fill="#e9dff5"/>`;
  svg.innerHTML = s; const st = $('#laserStatus'); st.className = 'say ' + (ok ? 'ok' : 'bad');
  st.textContent = !out ? pick('接收器没有收到光。', 'No light reaches the receiver.') : ok ? pick(`当前混合颜色：${nm(out)}。颜色对上了，门打开。`, `Current mix: ${nm(out)}. It matches, the door opens.`) : pick(`当前混合颜色：${nm(out)}。颜色不符，接收器要的是${nm(laser.target)}。`, `Current mix: ${nm(out)}. Wrong colour, the receiver wants ${nm(laser.target).toLowerCase()}.`);
}
function bindLaser() {
  if (!$('#wLaser')) return;
  $$('#wLaser [data-c]').forEach(b => b.addEventListener('click', () => { laser.e[+b.dataset.e].plate = b.dataset.c; $$(`#wLaser [data-e="${b.dataset.e}"]`).forEach(x => x.setAttribute('aria-pressed', x === b)); drawLaser(); }));
  $$('#wLaser [data-aim]').forEach(b => b.addEventListener('click', () => { const e = laser.e[+b.dataset.aim]; e.aim = !e.aim; b.setAttribute('aria-pressed', e.aim); b.textContent = e.aim ? pick('已对准混色器', 'Aimed at mixer') : pick('电击：转向混色器', 'Shock: turn to mixer'); drawLaser(); }));
  $$('#wLaser [data-target]').forEach(b => b.addEventListener('click', () => { laser.target = b.dataset.target; $$('#wLaser [data-target]').forEach(x => x.setAttribute('aria-pressed', x === b)); drawLaser(); }));
  drawLaser();
}

function widgetAccess() {
  // video timeline (s); levels held: L1 picked up 4:05, L2 at 6:17, L3 at 12:04
  const T1 = 881, W = 1000, x = t => 46 + t / T1 * (W - 66), Lv = ['L0', 'L1', 'L2', 'L3'], y = l => 172 - Lv.indexOf(l) * 44, F = 'font-family="Bahnschrift,DIN Alternate,Arial Narrow,sans-serif"', ink = '#16324f';
  const steps = [[0, 'L0'], [245, 'L1'], [377, 'L2'], [724, 'L3']], ev = [[227, 'L0', '03m47s', 'L1 门：权限不足，需要一级', 'L1 door: Level 1 required'], [376, 'L2', '06m16s', '升级站：L1 → L2', 'Station: L1 → L2'], [420, 'L2', '07m00s', 'L2 门开启', 'L2 door opens'], [436, 'L2', '07m16s', 'L3 门：权限不足，改走右侧', 'L3 door: insufficient, go right'], [723, 'L3', '12m03s', '升级站：L2 → L3', 'Station: L2 → L3'], [789, 'L3', '13m09s', '经第二个循环回到 L3 门，门开启', 'Back at the L3 door via the second loop: it opens']];
  let d = `M${x(0)} ${y('L0')}`; steps.slice(1).forEach(s => { d += ` H${x(s[0])} V${y(s[1])}`; }); d += ` H${x(T1)}`;
  let s = `<path d="${d} V188 H${x(0)}Z" fill="#2f6ea8" fill-opacity=".2"/>` + Lv.map(l => `<path d="M46 ${y(l)}H${W - 20}" stroke="${ink}" stroke-opacity=".18"/><text x="34" y="${y(l) + 5}" fill="${ink}" font-size="15" font-weight="700" text-anchor="end" ${F}>${l}</text>`).join('');
  for (let m = 0; m <= 14; m += 2) s += `<text x="${x(m * 60)}" y="208" fill="${ink}" fill-opacity=".8" font-size="12.5" text-anchor="middle" ${F}>${m}:00</text>`;
  s += `<rect x="${x(436)}" y="${y('L3') - 8}" width="${x(789) - x(436)}" height="16" rx="3" fill="#e2574a"/><text x="${(x(436) + x(700)) / 2}" y="${y('L3') - 16}" fill="#a52c20" font-size="13.5" font-weight="700" text-anchor="middle">${pick('L3 门一直锁着（实机约 4.5 分钟）', 'L3 door stays locked (~4.5 min of play)')}</text><path d="${d}" fill="none" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`;
  ev.forEach(e => { const c = y(e[1]); s += `<g class="mk" tabindex="0" role="button" aria-label="${mmss(e[0])} ${esc(pick(e[3], e[4]))}" data-zoom="${kf(e[2])}" data-cap="${mmss(e[0])} · ${esc(pick(e[3], e[4]))}" data-tip="${mmss(e[0])} · ${esc(pick(e[3], e[4]))}|${esc(pick('点击查看画面', 'Click to view the frame'))}"><circle cx="${x(e[0])}" cy="${c}" r="9" fill="#fff" stroke="${ink}" stroke-width="4"/><circle cx="${x(e[0])}" cy="${c}" r="18" fill="transparent"/></g>`; });
  return widget('wAccess', pick('手里的权限怎么变', 'The level you hold, over time'), pick('数据图 · 作品集视频时间点', 'Data figure · portfolio video timestamps'), `<div class="scx"><svg viewBox="0 0 ${W} 216">${s}</svg></div><p class="small">${esc(pick('深色线是玩家当时持有的权限；点圆点看对应画面。', 'The dark line is the level the player holds. Click a dot to see the frame.'))}</p>`);
}
const CINE = [
  ['01m19s', '触发', 'Trigger', '玩家在墙上的电池交互点放入电池（1:19）。被改变的门不在当前视野里。', 'The player places the battery in the wall slot (1:19). The door it affects is out of view.'],
  ['01m20s', '切换', 'Cut', '上下黑边出现：明确告诉玩家「这不是你的视角」。', 'Letterbox bars appear: “this is not your view”.'],
  ['01m21s', '变化', 'Change', '镜头从高处对准远处的升降门，门板上升，门后的通路和守卫同时进入画面。', 'From above, the camera frames the distant lift door as it rises, revealing the route beyond and a guard.'],
  ['01m54s', '复用', 'Reuse', '同一段落里的楼梯护栏（1:44）和第二道升降门（1:54）使用同样的镜头语言，玩家很快就能读懂。', 'The stair barrier (1:44) and the second lift door (1:54) in the same section use the same camera language, so it reads instantly.'],
  [null, '返回', 'Return', '镜头回到玩家，操作权归还；期间无线电自动暂停，不与演出抢话。', 'The camera returns and control is restored; the radio paused itself during the shot.']
];

let cineI = 0;
function widgetCine() {
  return widget('wCine', pick('一次机关镜头的五步', 'Five steps of one reveal shot'), pick('实机截帧 · 作品集视频', 'Frames · portfolio video'), `<div class="row steps5">${CINE.map((c, i) => `<button type="button" class="btn sm" data-i="${i}" aria-pressed="${i === cineI}">${i + 1} ${esc(pick(c[1], c[2]))}</button>`).join('')}</div><div class="cine"><div id="cineImg"></div><p id="cineTxt" aria-live="polite"></p></div>`);
}
function drawCine() {
  const c = CINE[cineI];
  $('#cineImg').innerHTML = c[0] ? `<button class="zoom" type="button" data-zoom="${kf(c[0])}" data-cap="${esc(pick(c[1], c[2]))}"><img src="${kf(c[0])}" alt="${esc(pick(c[1], c[2]))}" loading="lazy"></button>` : `<div class="blank">${pick('镜头回到玩家（这一步没有单独截帧）', 'Back to the player (no separate frame for this step)')}</div>`;
  $('#cineTxt').innerHTML = md(pick(c[3], c[4])); $$('#wCine [data-i]').forEach((b, i) => b.setAttribute('aria-pressed', i === cineI));
}
function bindCine() { if (!$('#wCine')) return; $$('#wCine [data-i]').forEach(b => b.addEventListener('click', () => { cineI = +b.dataset.i; drawCine(); })); drawCine(); }

const CASE_IMG = { a: 'vip', b: 'laser', c: 'b02', d: 'l3' };
function renderCases() {
  const Cs = S.cases, Lb = Cs.labels, name = c => tr(c.h).split(/[：:]/)[0], shot = pick('场景图 · 工程副本中拍摄', 'Scene shot · taken in a copy of the project');
  return `<section class="sec s-case" id="cases"><div class="w">${head('cases', Cs.title, Cs.lead)}
    <nav class="cnav rv" aria-label="${pick('案例', 'Case studies')}">${Cs.list.map(c => `<a class="c-${c.id}" href="#case-${c.id}">${CASE_IMG[c.id] ? `<img src="${SHIP}${CASE_IMG[c.id]}.webp" alt="" loading="lazy">` : `<img src="${CLIP}cine.webp" alt="" loading="lazy">`}<b>${c.code}</b><span>${esc(name(c))}</span></a>`).join('')}</nav></div></section>
  ${Cs.list.map(c => { const W = { stair: widgetStair, laser: widgetLaser, access: widgetAccess, cine: widgetCine }[c.widget];
    return `<article class="case c-${c.id}" id="case-${c.id}"><div class="cv">${CASE_IMG[c.id] ? `<img src="${SHIP}${CASE_IMG[c.id]}.webp" alt="" loading="lazy" width="1920" height="1080">` : clip('cine', pick('机关镜头：电池触发后，镜头切到远处的升降门', 'Reveal shot: after the battery, the camera cuts to the distant lift door'), 1152, 486)}
      <div class="w"><div class="ct rv"><b class="code">${c.code}</b><div>${plate('case-' + c.id)}<h3>${md(c.h)}</h3></div></div></div><span class="shot">${c.id === 'e' ? pick('实机片段 · 作品集视频 1:19', 'Gameplay clip · portfolio video 1:19') : shot + (c.id === 'b' ? pick('，光束按教学间的答案点亮', ', beams lit to the intro room’s solution') : '')}</span></div>
      <div class="w cb"><div class="qa rv">${['problem', 'intent', 'solution', 'experience'].map(k => `<div class="q-${k}"><h4>${esc(tr(Lb[k]))}</h4><p>${md(c[k])}</p></div>`).join('')}</div>
      ${W ? `<div class="rv">${W()}</div>` : ''}
      ${c.why || c.reuse ? `<div class="pair rv">${[c.why, c.reuse].filter(Boolean).map(a => `<div><h4>${md(a.h)}</h4><p>${md(a.t)}</p></div>`).join('')}</div>` : ''}
      ${c.compares ? `<div class="g3">${c.compares.map(cmp).join('')}</div>` : ''}
      ${c.figs ? `<div class="${c.figs.length > 2 ? 'g3' : 'g2'}">${c.figs.map(f => fig(f)).join('')}</div>` : ''}
      ${c.evidence ? `<p class="evi rv">${md(c.evidence)}</p>` : ''}</div></article>`; }).join('')}`;
}

/* ---------- encounters ---------- */
const ENC = ['atrium', 'b02', 'lower', 'deck', 'vip', 'prom'], WIN = [[3.7, 11.7], [0, 10], [0, 18], [5.5, 9.7], [3.4, 4.2]];
function renderEncounters() {
  const E = S.encounters, H = E.windows.head;
  return `<section class="sec s-enc" id="encounters"><div class="ban"><img src="${SHIP}deck.webp" alt="" loading="lazy" width="1920" height="1080"></div><div class="w">${head('encounters', E.title, E.lead)}
    <div class="rule rv">${clip('robot', pick('电击让机器人冻结', 'A shock freezes the robot'))}<p>${md(E.robotRule)}</p></div>
    <div class="encs">${E.rows.map((r, i) => `<article class="rv"><img src="assets/img/enc/${ENC[i]}.webp" alt="" loading="lazy" width="960" height="540"><div><h4>${md(r.where)}</h4><p class="foe">${md(r.who)}</p><p>${md(r.role)}</p><p class="fix">${md(r.note)}</p></div></article>`).join('')}</div>
    <div class="win rv"><div><h3>${md(E.windows.h)}</h3><p>${md(E.windows.t)}</p></div>
      <table><thead><tr><th>${esc(tr(H[0]))}</th><th>${esc(tr(H[1]))} → ${esc(tr(H[2]))}</th></tr></thead><tbody>${E.windows.rows.map((r, i) => `<tr><th scope="row">${md(r[0])}<small>${md(r[3])}</small></th><td><span class="bar a" style="--v:${WIN[i][0] / 18}"><i></i><b>${md(r[1])}</b></span><span class="bar b" style="--v:${WIN[i][1] / 18}"><i></i><b>${md(r[2])}</b></span></td></tr>`).join('')}</tbody></table></div>
    <div class="g2 wide">${cmp(E.compare)}${fig(E.figs[0])}</div><div class="g2">${E.figs.slice(1).map(f => fig(f)).join('')}</div></div></section>`;
}

/* ---------- environment ---------- */
function renderEnvironment() {
  const E = S.environment;
  return `<section class="sec s-env" id="environment"><div class="ban"><img src="${SHIP}boat.webp" alt="" loading="lazy" width="1920" height="1080"></div><div class="w">${head('environment', E.title, E.lead)}
    <div class="cols3 rv">${E.method.map(m => `<div><h4>${md(m.h)}</h4><p>${md(m.t)}</p></div>`).join('')}</div>
    <div class="tales">${E.stories.map(s => `<article class="rv">${cmp(s.cmp)}<div><h4>${md(s.h)}</h4><p>${md(s.t)}</p></div></article>`).join('')}</div>
    <p class="evi rv">${md(E.validation)}</p>
    <div class="lite rv">${cmp(E.light.cmp)}<div><h3>${md(E.light.h)}</h3><p>${md(E.light.t)}</p></div></div>
    <p class="small rv">${md(E.credits)}</p></div></section>`;
}

/* ---------- iteration: maintenance log ---------- */
function renderIteration() {
  const I = S.iteration;
  return `<section class="sec s-iter" id="iteration"><div class="w">${head('iteration', I.title, I.lead)}
    <div class="logs">${I.list.map(it => `<article class="log rv"><header><h3>${md(it.h)}</h3><span class="stt ${it.status}">${esc(tr(U.status[it.status]))}</span></header>
      ${cmp(it.cmp)}${fig(it.fig)}<dl><div><dt>${esc(tr(I.steps[0]))}</dt><dd>${md(it.s[0])}</dd></div><div class="res"><dt>${esc(tr(I.steps[4]))}</dt><dd>${md(it.s[4])}</dd></div></dl>
      <details><summary>${esc(pick('中间怎么走过来的', 'How it got there'))}</summary><dl>${[1, 2, 3].map(i => `<div><dt>${esc(tr(I.steps[i]))}</dt><dd>${md(it.s[i])}</dd></div>`).join('')}</dl>${it.cmp2 ? cmp(it.cmp2) : ''}</details></article>`).join('')}</div></div></section>`;
}

/* ---------- tech + reflection, back on the helipad ---------- */
function renderReflection() {
  const T = S.tech, R = S.reflection;
  return `<section class="sec s-end" id="reflection"><div class="w">${head('reflection', R.title)}
    <div class="endv rv">${clip('fly', pick('撤离：直升机从停机坪起飞', 'Extraction: the helicopter leaves the pad'))}</div>
    <div class="refl">${['achieved', 'best', 'learned', 'next'].map(k => `<div class="rv"><h3>${md(R[k].h)}</h3>${list(R[k].items)}</div>`).join('')}</div>
    <div class="tech"><h3 class="rv">${md(T.title)}</h3><p class="lead rv">${md(T.lead)}</p><dl class="kv rv">${T.items.map(i => `<div><dt>${md(i.k)}</dt><dd>${md(i.t)}</dd></div>`).join('')}</dl><div class="rv">${table(T.ownership.head, T.ownership.rows)}</div></div></div></section>`;
}

/* ---------- shell ---------- */
const NAVID = ['playthrough', 'overview', 'layout', 'flow', 'guidance', 'mechanics', 'cases', 'encounters', 'environment', 'iteration', 'reflection'];
const navName = id => id === 'layout' ? pick('空间布局', 'Layout') : id === 'flow' ? pick('流程与节奏', 'Flow & pacing') : tr((U.nav.find(n => n.id === id) || {}).t);
let hereId = '';
function renderShell() {
  $('#brandName').textContent = tr(C.author.name); $('#brandProj').textContent = tr(C.projectName);
  const lb = $('#langBtn'); lb.textContent = tr(U.langSwitch); lb.setAttribute('aria-label', tr(U.langSwitchLabel)); lb.lang = lang === 'zh' ? 'en' : 'zh-CN';
  $('#projLink').innerHTML = pick('《占线》', 'Line Busy') + ' <span aria-hidden="true">→</span>'; $('#projLink').setAttribute('aria-label', pick('另一个作品：《占线》', 'Another project: Line Busy'));
  document.title = tr(C.projectName) + ' · ' + pick('关卡设计案例 · ', 'Level Design Case Study · ') + tr(C.author.name);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  $('#ship').innerHTML = `<button type="button" id="shipBtn" aria-expanded="false" aria-controls="shipNav" aria-label="${pick('页面目录：你在船上的位置', 'Page menu: where you are on the ship')}"><span class="hull"><img class="v" src="${SHIP}rail-v.webp" width="165" height="720" alt=""><img class="h" src="${SHIP}rail-h.webp" width="720" height="165" alt=""><i id="pin"></i></span><span class="now"><b id="nowName"></b><small id="nowPlace"></small></span></button>
    <nav id="shipNav" aria-label="${pick('页面目录', 'Page menu')}"><ol>${NAVID.map(id => { const p = PLACE[id]; return `<li><a href="#${id}" data-sec="${id}" style="--d:${DECK[p[2]] || '#fff'}"><i></i><span>${esc(navName(id))}</span><small>${esc(pick(p[0], p[1]))}</small></a></li>`; }).join('')}</ol></nav>`;
  $('#shipBtn').addEventListener('click', () => toggleMenu());
  const ct = C.contact || {}, links = [[ct.email && 'mailto:' + ct.email, ct.email], [ct.linkedin, 'LinkedIn'], [ct.resume, pick('简历', 'Résumé')], [ct.artstation, 'ArtStation'], [ct.github, 'GitHub']].filter(l => l[0]);
  $('#foot').innerHTML = `<a class="next" href="zhanxian/"><img src="zhanxian/assets/band.webp" width="1600" height="600" loading="lazy" alt=""><span><small>${pick('另一个作品', 'Another project')}</small><b>${pick('《占线》箱庭生存恐怖关卡', 'Line Busy, an interconnected survival horror level')}</b></span></a>
    <div class="night"><img src="${SHIP}night.webp" width="1920" height="1080" loading="lazy" alt="${esc(pick('天黑以后的停机坪，船名灯牌还亮着', 'The helipad after dark, the ship sign still lit'))}"><div class="w"><div><b>${esc(tr(C.author.name))}</b><p>${esc(tr(C.author.line))}</p>${links.map(l => `<a class="btn" href="${esc(l[0])}"${/^mailto/.test(l[0]) ? '' : ' target="_blank" rel="noopener"'}>${esc(l[1])}</a>`).join('')}</div>
    <p class="fine">© ${esc(C.year)} ${esc(tr(C.author.name))} · ${esc(pick('更新于 ', 'Updated '))}${esc(C.lastUpdated)}<br>${esc(tr(U.footer))} ${esc(pick('首屏、页尾和各段横幅是在工程副本里另外布光拍的；船名灯牌为网页而做，关卡里没有。', 'The opening, the closing shot and the wide banners were lit and taken in a copy of the project; the ship sign was made for this page and is not in the level.'))} <a href="#top">${esc(tr(U.backTop))} ↑</a></p></div></div>`;
}
function render() {
  hereId = ''; renderShell();
  $('#main').innerHTML = renderHero() + renderPlay() + renderOverview() + renderLayout() + renderPacing() + renderGuidance() + renderMechanics() + renderCases() + renderEncounters() + renderEnvironment() + renderIteration() + renderReflection();
  bindHero(); bindPlay(); bindMap(); bindPacing(); bindAnn(); bindStair(); bindLaser(); bindCine(); bindWatch(); onScroll();
}

/* ---------- shared behaviour ---------- */
let ios = [];
function bindWatch() {
  ios.forEach(o => o.disconnect()); ios = [];
  // Chinese headings break after punctuation, never inside a word
  if (lang === 'zh') $$('main h2, main h3, main h4').forEach(h => { if (!h.children.length && /[：，、→]./.test(h.textContent)) h.innerHTML = h.textContent.split(/(?<=[：，、]|→ )/).map(p => `<span class="ph">${esc(p)}</span>`).join(''); });
  $$('.cmp-box').forEach(b => { const r = $('input', b), set = () => b.style.setProperty('--p', r.value + '%'); r.addEventListener('input', set); set(); });
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); $$('.rv').forEach(e => rv.observe(e));
  // short loops only run while on screen; with reduced motion they wait for a click
  const lp = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!calm) v.play().catch(() => {}); } else if (v.src) v.pause(); }), { rootMargin: '15% 0px' });
  $$('video.loop').forEach(v => { if (calm) v.controls = true; lp.observe(v); });
  const st = $('#stage'), hs = new IntersectionObserver(es => es.forEach(e => st.classList.toggle('off', !e.isIntersecting))); hs.observe(st);
  ios.push(rv, lp, hs);
}
function setHere(id) {
  if (id === hereId) return; hereId = id; const s = $('#ship'), p = PLACE[id]; s.classList.toggle('away', !p); if (!p) return;
  const fx = (px(p[3]) - 20) / 2524, fy = (py(p[4]) - 40) / 580, pin = $('#pin'); pin.style.setProperty('--x', fx.toFixed(3)); pin.style.setProperty('--y', fy.toFixed(3)); pin.classList.toggle('all', !p[2]); pin.style.setProperty('--d', DECK[p[2]] || '#fff');
  const nav = id.startsWith('case-') ? 'cases' : id; $('#nowName').textContent = navName(nav); $('#nowPlace').textContent = deckName(p[2]) + ' · ' + pick(p[0], p[1]);
  $$('#shipNav a').forEach(a => a.dataset.sec === nav ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
let tick = 0;
function onScroll() {
  tick = 0; const mid = innerHeight * .45; let id = '';
  $$('main .sec, main .case').forEach(s => { if (s.getBoundingClientRect().top <= mid) id = s.id; }); setHere(id);
  $('#topbar').classList.toggle('solid', scrollY > innerHeight * .7);
  const st = $('#stage'); if (st && !calm && scrollY < innerHeight) st.style.setProperty('--sy', (scrollY / innerHeight).toFixed(3));
  const bl = $('#blow'); if (bl) { const r = bl.getBoundingClientRect(), k = calm ? 1 : Math.max(0, Math.min(1, (innerHeight * .86 - r.top) / (innerHeight * .62))); bl.style.setProperty('--o', (k * k * (3 - 2 * k)).toFixed(3)); bl.classList.toggle('open', k > .8); }
}
addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(onScroll); }, { passive: true });
let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { drawMap(); onScroll(); }, 150); });

const lb = $('#lightbox'); let lastFocus = null;
function openLb(z) { lastFocus = z; $('#lbImg').src = z.dataset.zoom; $('#lbImg').alt = z.dataset.cap || ''; $('#lbCap').textContent = z.dataset.cap || ''; lb.hidden = false; document.body.classList.add('lock'); $('#lbClose').focus(); }
function closeLb() { lb.hidden = true; $('#lbImg').removeAttribute('src'); document.body.classList.remove('lock'); lastFocus && lastFocus.focus(); }
document.addEventListener('click', e => {
  const z = e.target.closest('[data-zoom]'); if (z && !z.closest('#lightbox')) { e.preventDefault(); openLb(z); return; }
  if (!lb.hidden && (e.target === lb || e.target.id === 'lbClose')) return closeLb();
  const ts = e.target.closest('.ts, .seek'); if (ts && ts.dataset.t != null) { e.preventDefault(); goVideo(+ts.dataset.t); return; }
  if (e.target.closest('#shipNav a') || !e.target.closest('#ship')) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!lb.hidden) closeLb(); else if ($('#ship').classList.contains('open')) { toggleMenu(false); $('#shipBtn').focus(); } }
  if (e.key === 'Tab' && !lb.hidden) { e.preventDefault(); $('#lbClose').focus(); }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('g[data-zoom]')) { e.preventDefault(); openLb(e.target); }
});
function toggleMenu(open) { const n = $('#ship'), b = $('#shipBtn'); if (!b) return; open = open == null ? !n.classList.contains('open') : open; n.classList.toggle('open', open); b.setAttribute('aria-expanded', open); }

const tip = $('#tip');
document.addEventListener('mousemove', e => {
  const t = e.target.closest && e.target.closest('[data-tip]'); if (!t) { tip.hidden = true; return; }
  const [a, b] = t.dataset.tip.split('|'); tip.innerHTML = `${esc(a)}${b ? `<small>${esc(b)}</small>` : ''}`; tip.hidden = false;
  tip.style.left = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 10) + 'px'; tip.style.top = Math.min(e.clientY + 16, innerHeight - tip.offsetHeight - 10) + 'px';
});
document.addEventListener('touchstart', () => { tip.hidden = true; }, { passive: true });

// language switch: keep the reader at the same place, keep the video where it was
$('#langBtn').addEventListener('click', () => {
  let anchor = null, off = 0; $$('main .hero, main .sec, main .case').forEach(s => { const r = s.getBoundingClientRect(); if (r.top <= 120) { anchor = s.id; off = r.top; } });
  stopRoute(); if (playing) dropFile(); lang = lang === 'zh' ? 'en' : 'zh'; try { localStorage.setItem(LS_KEY, lang); } catch (e) {}
  render(); const el = anchor && document.getElementById(anchor); if (el) scrollTo({ top: el.getBoundingClientRect().top + scrollY - off, behavior: 'instant' });
});

render();
if (location.hash.length > 1) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
})();
