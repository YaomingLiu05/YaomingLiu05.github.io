/* Cruise Ship Evacuation · portfolio renderer
 * Content comes from content/config.js and content/content.js; map data from assets/data/tb_map.js.
 * Plain JavaScript, no external libraries, works offline. */
(function () {
'use strict';
const C = window.SITE_CONFIG, S = window.SITE_CONTENT, M = window.TB_MAP;
const LS_KEY = 'cse_portfolio_lang';
let lang = (function () {
  try { const v = localStorage.getItem(LS_KEY); if (v === 'zh' || v === 'en') return v; } catch (e) {}
  return 'zh';   // default Chinese; the EN button switches and is remembered
})();

/* ---------- helpers ---------- */
const tr = o => o == null ? '' : (typeof o === 'string' || typeof o === 'number') ? String(o) : (o[lang] != null ? o[lang] : (o.zh || ''));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = o => linkTs(esc(tr(o)).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`(.+?)`/g, '<code>$1</code>'));
// m:ss in prose = a time in the portfolio video -> clickable when a video is configured
const videoLive = () => !!(C.video && C.video.src && C.video.type && C.video.type !== 'none');
function linkTs(h) { return videoLive() ? h.replace(/(^|[^\d:.])(\d{1,2}):([0-5]\d)(?![\d:])/g, (m, p, mi, se) => `${p}<a class="ts" href="#playthrough" data-t="${+mi * 60 + +se}">${mi}:${se}</a>`) : h; }
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const U = S.ui;
const pick = (zh, en) => lang === 'zh' ? zh : en;
const mmss = s => { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const kf = t => 'assets/img/vf/' + t + '.jpg';

function secHead(no, title, lead) {
  return `<header class="sec-head rv"><div class="sec-no">${no}</div><h2>${md(title)}</h2>${lead ? `<p class="lead">${md(lead)}</p>` : ''}</header>`;
}
function fig(f, extra) {
  if (!f) return '';
  const cap = tr(f.cap), src = tr(f.src);
  return `<figure class="fig rv ${extra || ''}"><button class="zoom" type="button" data-zoom="${esc(f.img)}" data-cap="${esc(cap)}" aria-label="${esc(tr(U.enlarge))}"><img loading="lazy" decoding="async" src="${esc(f.img)}" alt="${esc(cap)}"></button>
    <figcaption>${cap ? `<span>${esc(cap)}</span>` : ''}${src ? `<span class="src">${esc(src)}</span>` : ''}</figcaption></figure>`;
}
function cmp(c) {
  if (!c) return '';
  const lb = c.labels ? tr(c.labels[0]) : tr(U.before), la = c.labels ? tr(c.labels[1]) : tr(U.after);
  return `<figure class="cmp rv"><div class="cmp-box" style="--p:50%">
      <img src="${esc(c.after)}" alt="${esc(la)}" loading="lazy" decoding="async">
      <img class="b" src="${esc(c.before)}" alt="${esc(lb)}" loading="lazy" decoding="async">
      <span class="bar"></span><span class="cmp-lab l">${esc(lb)}</span><span class="cmp-lab r">${esc(la)}</span>
      <input type="range" min="0" max="100" value="50" step="1" aria-label="${esc(tr(U.dragHint))}: ${esc(lb)} / ${esc(la)}">
    </div><figcaption>${c.cap ? `<span>${esc(tr(c.cap))}</span>` : ''}${c.src ? `<span class="src">${esc(tr(c.src))}</span>` : ''}</figcaption></figure>`;
}
function list(items) { return `<ul class="dash">${items.map(i => `<li>${md(i)}</li>`).join('')}</ul>`; }
function table(head, rows) {
  return `<div class="tbl-scroll"><table><thead><tr>${head.map(h => `<th>${md(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

/* ---------- 01 Hero / Playthrough ---------- */
function videoSource() {
  const v = C.video || {};
  if (lang === 'zh' && v.typeZh && v.srcZh) return { type: v.typeZh, src: v.srcZh };
  return { type: v.type, src: v.src };
}
function videoEmbed(start) {
  const { type, src } = videoSource(); const t = Math.max(0, Math.floor(start || 0));
  if (!src || type === 'none') return '';
  if (type === 'file' || type === 'hls') return `<video id="pvideo" controls playsinline preload="metadata" poster="${esc(C.video.poster || '')}" ${type === 'hls' ? `data-hls="${esc(src)}"` : C.video.hls ? `data-file="${esc(src)}" data-hls="${esc(C.video.hls)}"` : `src="${esc(src)}"`}>${C.video.subtitlesEn ? `<track kind="subtitles" srclang="en" label="English" src="${esc(C.video.subtitlesEn)}"${lang === 'en' ? ' default' : ''}>` : ''}</video>`;
  if (type === 'youtube') return `<iframe id="pframe" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(src)}?rel=0${t ? '&start=' + t + '&autoplay=1' : ''}" title="Playthrough" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  if (type === 'bilibili') return `<iframe id="pframe" src="https://player.bilibili.com/player.html?bvid=${encodeURIComponent(src)}&page=1&high_quality=1&danmaku=0&autoplay=${t ? 1 : 0}${t ? '&t=' + t : ''}" title="Playthrough" allow="autoplay; fullscreen" allowfullscreen sandbox="allow-scripts allow-same-origin allow-popups allow-presentation"></iframe>`;
  return '';
}
function videoLink() {
  const { type, src } = videoSource(); if (!src) return '';
  if (type === 'youtube') return 'https://www.youtube.com/watch?v=' + encodeURIComponent(src);
  if (type === 'bilibili') return 'https://www.bilibili.com/video/' + encodeURIComponent(src);
  return '';
}
function renderHero() {
  const H = S.hero, emb = videoEmbed(0), live = !!emb, vl = videoLink();
  const factVal = v => v === 'projectName' ? tr(C.projectName) : v === 'status' ? tr(C.status) : v === 'year' ? esc(C.year) : md(v);
  const chapters = (C.video.chapters || []).map(c => `<button type="button" class="chap ${live ? 'live' : ''}" data-t="${c.t}" ${live ? '' : 'tabindex="-1" aria-disabled="true"'}><span class="t">${mmss(c.t)}</span>${esc(lang === 'zh' ? c.zh : c.en)}</button>`).join('');
  return `<section class="sec hero" id="playthrough"><div class="wrap">
    <div class="kicker">${esc(tr(H.kicker))}</div>
    <h1>${esc(tr(C.projectName))}${tr(C.projectNameNote) ? `<span class="wt">${esc(tr(C.projectNameNote))}</span>` : ''}</h1>
    <div class="by">${esc(tr(C.author.name))} · ${esc(tr(C.author.line))}</div>
    <div class="video" id="videoBox">${emb || `<div class="video-ph"><img class="poster" src="${esc(C.video.poster)}" alt="" aria-hidden="true"><div class="play" aria-hidden="true"></div><b>${esc(tr(U.videoPending))}</b><span>${esc(tr(U.videoPendingSub))}</span></div>`}</div>
    ${vl ? `<p class="muted" style="margin:8px 0 0"><a href="${esc(vl)}" target="_blank" rel="noopener">${esc(pick('播放器无法加载时，点此在视频网站观看 ↗', 'If the player does not load, watch it on the video site ↗'))}</a></p>` : ''}
    ${H.videoNote ? `<p class="measured" style="margin-top:10px">${md(H.videoNote)}</p>` : ''}
    <dl class="facts">${H.facts.map(f => `<div><dt>${esc(tr(f.k))}</dt><dd>${factVal(f.v)}</dd></div>`).join('')}</dl>
    <p class="measured">${md(H.measured)}</p>
    <p class="oneliner">${md(H.oneLiner)}</p>
    <div class="chapters"><h4>${esc(tr(U.chaptersTitle))}<em>${esc(tr(U.chaptersNote))}</em></h4><div class="chap-list">${chapters}</div></div>
  </div></section>`;
}
function seekVideo(t) {
  const v = $('#pvideo');
  if (v) { v.currentTime = t; v.play().catch(() => {}); }
  else if (videoLive()) { $('#videoBox').innerHTML = videoEmbed(t); attachVideo(); }
  $('#videoBox').scrollIntoView({ block: 'center', behavior: 'smooth' });
}
// HLS (segmented video, for hosts with a per-file size limit): native on Safari, hls.js elsewhere
const HLS_JS = 'https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.20/hls.min.js';
function attachVideo() {
  const v = $('#pvideo'); if (!v || !v.dataset.hls || v.dataset.ready) return;
  v.dataset.ready = '1'; const url = v.dataset.hls, file = v.dataset.file;
  if (file) {   // prefer the single mp4 when it is deployed; otherwise stream the HLS segments
    fetch(file, { method: 'HEAD' }).then(r => r.ok ? (v.src = file) : useHls()).catch(useHls);
    return;
  }
  useHls();
  function useHls() {
  const go = () => {
    if (window.Hls && Hls.isSupported()) { const h = new Hls({ maxBufferLength: 30 }); h.loadSource(url); h.attachMedia(v); }
    else v.src = url;
  };
  if (window.Hls || v.canPlayType('application/vnd.apple.mpegurl')) return go();
  const sc = document.createElement('script'); sc.src = HLS_JS; sc.onload = go; sc.onerror = () => { v.src = url; }; document.head.appendChild(sc);
  }
}
function bindHero() {
  attachVideo();
  $$('.chap.live').forEach(b => b.addEventListener('click', () => seekVideo(+b.dataset.t)));
}

/* ---------- 02 Overview ---------- */
function renderOverview() {
  const O = S.overview;
  const body = O.blocks.map(b => {
    if (b.type === 'cols') return `<div class="cols rv">${b.items.map(i => `<div><h4>${md(i.h)}</h4><p>${md(i.t)}</p></div>`).join('')}</div>`;
    if (b.type === 'h3') return `<h3 class="rv">${md(b.t)}</h3>`;
    if (b.type === 'table') return `<div class="rv">${table(b.head, b.rows)}</div>`;
    if (b.type === 'p') return `<p class="prose rv">${md(b.t)}</p>`;
    if (b.type === 'list') return `<div class="prose rv">${list(b.items)}</div>`;
    return '';
  }).join('');
  return `<section class="sec" id="overview"><div class="wrap">${secHead('02', O.title, O.lead)}${body}</div></section>`;
}

/* ---------- 03 Map ---------- */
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
const LAYER_COLOR = { path: '#e6e8ea', gate: '#338ced', mech: '#e76624', enemy: '#eb6263', vert: '#9887ef', reward: '#d28e05', sight: '#00a888' };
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
    case 'xb': return `<circle cx="${x}" cy="${y}" r="${r * 1.15}" fill="#0a0c0e" stroke="${s}" stroke-width="2"/><path d="M${x - r * .6} ${y - r * .6}L${x + r * .6} ${y + r * .6}M${x + r * .6} ${y - r * .6}L${x - r * .6} ${y + r * .6}" stroke="${s}" stroke-width="${r * .4}" stroke-linecap="round"/>`;
    case 'ring': return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${s}" stroke-width="${r * .38}"/>`;
    case 'star': { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .55 : r * 1.35; d += (i ? 'L' : 'M') + (x + rr * Math.cos(a)).toFixed(1) + ' ' + (y + rr * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`; }
    case 'cam': return `<path d="M${x - r} ${y - r * .7}h${r * 1.3}v${r * 1.4}h${-r * 1.3}zM${x + r * .3} ${y}l${r * .9} ${-r * .7}v${r * 1.4}z" fill="${f}" stroke="${s}" stroke-width="1"/>`;
    default: return `<circle cx="${x}" cy="${y}" r="${r * .6}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
  }
}
function legendSym(kind, color) { return `<svg viewBox="-12 -12 24 24" aria-hidden="true">${sym(kind, 0, 0, 7, color)}</svg>`; }
function zLevelColor(z) { return z < 200 ? '#1d3550' : z < 500 ? '#22507a' : z < 850 ? '#2d6faa' : z < 1100 ? '#4790d8' : '#9cc9f2'; }

let mapState = { view: 'plan', layers: null, zoom: 1 };
function renderMap() {
  const Lc = S.layout;
  if (!mapState.layers) { mapState.layers = {}; Lc.layers.forEach(l => mapState.layers[l.id] = l.on); }
  const chips = Lc.layers.map(l => `<button type="button" class="chip" data-layer="${l.id}" aria-pressed="${mapState.layers[l.id]}" style="--sw:${LAYER_COLOR[l.id]}"><i></i>${esc(tr(l.t))}</button>`).join('');
  return `<div class="widget rv" id="mapWidget"><div class="widget-head"><span class="w-t">TB · ${esc(pick('俯视结构与分析图层', 'Plan & analysis layers'))}</span><span class="w-src" style="color:var(--tx3)">${esc(tr({ zh: '数据图 · 由 TB 实际坐标生成（2026-12-21 只读导出）', en: 'Data figure · real TB coordinates (read-only export, 2026-12-21)' }))}</span></div>
    <div class="widget-body"><div class="map-ctl">${chips}<span class="sep"></span><span class="seg"><button type="button" data-view="plan" aria-pressed="${mapState.view === 'plan'}">${esc(tr(U.planView))}</button><button type="button" data-view="section" aria-pressed="${mapState.view === 'section'}">${esc(tr(U.sectionView))}</button></span><span class="seg"><button type="button" data-zoom-map="1" aria-pressed="${(mapState.zoom || 1) === 1}">1×</button><button type="button" data-zoom-map="2" aria-pressed="${mapState.zoom === 2}">2×</button></span></div>
    <div class="map-box" id="mapBox"></div><div class="map-legend" id="mapLegend"></div><p class="muted" style="margin:10px 0 0">${esc(tr(Lc.mapNote))} ${esc(tr(U.mapHint))}</p></div></div>`;
}
function drawMap() {
  const box = $('#mapBox'); if (!box || !M) return;
  const Lc = S.layout, on = mapState.layers, plan = mapState.view === 'plan', zoom = mapState.zoom || 1;
  const VX = 4; // section view: vertical exaggeration
  const X = x => x / 10, Y = (y, z) => plan ? -y / 10 : -(z * VX) / 10;
  const V = plan ? [-990, -300, 2510, 640] : [-990, -650, 2510, 720];
  const dispW = Math.max(880, (box.clientWidth || 980) * zoom), k = V[2] / dispW; // svg units per CSS px
  const u = px => +(px * k).toFixed(2), mono = 'font-family="Consolas,monospace"';
  const xL = V[0], xR = V[0] + V[2], yT = V[1], yB = V[1] + V[3];
  let g = '';
  for (let x = -9000; x <= 15000; x += 3000) g += `<line x1="${X(x)}" y1="${yT}" x2="${X(x)}" y2="${yB}" stroke="#161b20" stroke-width="${u(1)}"/><text x="${X(x) + u(4)}" y="${yB - u(6)}" fill="#4a535c" font-size="${u(10.5)}" ${mono}>${x / 100} m</text>`;
  if (!plan) for (let z = 0; z <= 1200; z += 400) g += `<line x1="${xL}" y1="${Y(0, z)}" x2="${xR}" y2="${Y(0, z)}" stroke="#1a2026" stroke-width="${u(1)}" stroke-dasharray="${u(4)} ${u(6)}"/><text x="${xL + u(6)}" y="${Y(0, z) - u(5)}" fill="#59616a" font-size="${u(10.5)}" ${mono}>z ${z}</text>`;
  const zc = {};
  M.floors.forEach(([zone, x, y, w, h, z]) => {
    const fill = on.vert ? zLevelColor(z) : '#20262c';
    if (plan) g += `<rect x="${X(x)}" y="${-(y + h) / 10}" width="${w / 10}" height="${h / 10}" fill="${fill}" fill-opacity="${on.vert ? .6 : .95}" stroke="#2b3238" stroke-width="${u(.5)}"/>`;
    else g += `<rect x="${X(x)}" y="${Y(0, z) - u(1.5)}" width="${w / 10}" height="${u(3)}" fill="${on.vert ? zLevelColor(z) : '#3a434c'}"/>`;
    (zc[zone] = zc[zone] || []).push([x + w / 2, y + h / 2, z, w * h]);
  });
  if (plan && mapState.labels !== false) Object.keys(zc).forEach(zone => {
    const a = zc[zone]; let sx = 0, sy = 0, sw = 0; a.forEach(p => { sx += p[0] * p[3]; sy += p[1] * p[3]; sw += p[3]; });
    const n = ZONES[zone]; if (!n) return;
    g += `<text x="${X(sx / sw)}" y="${-sy / sw / 10}" fill="#8a949d" font-size="${u(11)}" text-anchor="middle" style="paint-order:stroke" stroke="#0a0c0e" stroke-width="${u(3)}">${esc(pick(n[0], n[1]))}</text>`;
  });
  const P = (x, y, z) => [X(x), Y(y, z)];
  let layers = '';
  if (on.sight) {
    const hp = M.actors.find(a => a[0] === 'BP_EvacuationHelipad'); const [hx, hy] = P(hp[2], hp[3], hp[4]);
    Lc.sight.forEach(s => { const [sx, sy] = P(s[0], s[1], plan ? 0 : (s[5] || 0)); layers += `<line x1="${sx}" y1="${sy}" x2="${hx}" y2="${hy}" stroke="${LAYER_COLOR.sight}" stroke-width="${u(2)}" stroke-dasharray="${u(7)} ${u(6)}"/><g class="mk" data-tip="${esc(s[2] + ' · ' + pick(s[3], s[4]))}|${esc(pick('视线起点为所在区域的近似位置', 'Viewpoint is approximate within its zone'))}"><circle cx="${sx}" cy="${sy}" r="${u(7)}" fill="#0a0c0e" stroke="${LAYER_COLOR.sight}" stroke-width="${u(2)}"/><circle cx="${sx}" cy="${sy}" r="${u(14)}" fill="transparent"/></g><text x="${sx}" y="${sy + u(22)}" fill="${LAYER_COLOR.sight}" font-size="${u(11)}" text-anchor="middle" ${mono}>${s[2]}</text>`; });
    layers += `<text x="${hx}" y="${hy - u(18)}" fill="${LAYER_COLOR.sight}" font-size="${u(11)}" text-anchor="middle" ${mono}>${pick('停机坪', 'Helipad')} · 12:20</text>`;
  }
  M.actors.forEach(a => {
    const c = CLS[a[0]]; if (!c) return; const [layer, kind] = c;
    if (!on[layer] || layer === 'path') return;
    const [x, y] = P(a[2], a[3], a[4]);
    const r = u(kind === 'dot' ? 6 : 7);
    layers += `<g class="mk" data-tip="${esc(pick(c[2], c[3]))} · ${esc(a[1])}|x ${a[2]}  y ${a[3]}  z ${a[4]}">${sym(kind, x, y, r, LAYER_COLOR[layer])}<circle cx="${x}" cy="${y}" r="${u(12)}" fill="transparent"/></g>`;
  });
  if (on.vert) {
    const st = M.actors.find(a => a[0] === 'BP_MovingStaircase');
    if (st) { const [x1, y1] = P(st[2], st[3], st[4]), [x2, y2] = P(st[2] + 1390, st[3], st[4]); layers += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${LAYER_COLOR.vert}" stroke-width="${u(2)}" stroke-dasharray="${u(3)} ${u(4)}"/><text x="${(x1 + x2) / 2}" y="${y1 + (plan ? u(20) : -u(12))}" fill="${LAYER_COLOR.vert}" font-size="${u(10.5)}" text-anchor="middle" ${mono}>A ⇄ B 13.9 m</text>`; }
  }
  if (on.enemy && M.routes) Object.keys(M.routes).forEach(key => {
    const pts = M.routes[key].map(p => P(p[0], p[1], p[2]).join(',')).join(' ');
    layers += `<polygon points="${pts}" fill="none" stroke="${LAYER_COLOR.enemy}" stroke-width="${u(1.6)}" stroke-dasharray="${u(5)} ${u(4)}"/>`;
  });
  if (on.path) {
    const pts = Lc.path.map(p => P(p[1], p[2], p[3]));
    layers += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#e6e8ea" stroke-width="${u(1.4)}" stroke-dasharray="${u(2)} ${u(4)}" opacity=".7"/>`;
    Lc.path.forEach((p, i) => {
      const [x, y] = pts[i];
      layers += `<g class="mk" data-tip="${p[0]} · ${esc(pick(p[4], p[5]))} · ${p[6]}|${p[7] ? esc(pick('位置由推断得出', 'Position inferred')) : 'x ' + p[1] + '  y ' + p[2] + '  z ' + p[3]}"><circle cx="${x}" cy="${y}" r="${u(9)}" fill="${p[7] ? '#0a0c0e' : '#e6e8ea'}" stroke="#e6e8ea" stroke-width="${u(1.6)}"/><text x="${x}" y="${y + u(3.6)}" font-size="${u(10)}" text-anchor="middle" ${mono} font-weight="700" fill="${p[7] ? '#e6e8ea' : '#0a0c0e'}">${p[0]}</text><circle cx="${x}" cy="${y}" r="${u(14)}" fill="transparent"/></g>`;
    });
  }
  const cap = plan ? pick('俯视 X–Y · 网格 30 m', 'Plan X–Y · 30 m grid') : pick('侧视 X–Z · 垂直放大 4 倍', 'Section X–Z · vertical ×4');
  box.innerHTML = `<svg viewBox="${V.join(' ')}" style="width:${zoom * 100}%" role="img" aria-label="${esc(pick('TB 关卡结构图', 'TB level map'))}">${g}${layers}<text x="${xR - u(8)}" y="${yT + u(16)}" fill="#5a636c" font-size="${u(10.5)}" text-anchor="end" ${mono}>${esc(cap)}</text></svg>`;
  const leg = [];
  if (on.path) leg.push(`<span>${legendSym('dot', '#e6e8ea')}${esc(pick('关键路线节点（录屏顺序）', 'Critical path beat (capture order)'))}</span>`, `<span><svg viewBox="-12 -12 24 24"><circle r="7" fill="none" stroke="#e6e8ea" stroke-width="2"/></svg>${esc(pick('位置推断', 'Inferred position'))}</span>`);
  const seen = {};
  M.actors.forEach(a => { const c = CLS[a[0]]; if (!c || !on[c[0]] || c[0] === 'path') return; const key = c[0] + c[2]; if (seen[key]) return; seen[key] = 1; leg.push(`<span>${legendSym(c[1], LAYER_COLOR[c[0]])}${esc(pick(c[2], c[3]))}</span>`); });
  if (on.enemy) leg.push(`<span><svg viewBox="-12 -12 24 24"><path d="M-9 0H9" stroke="${LAYER_COLOR.enemy}" stroke-width="2" stroke-dasharray="4 3"/></svg>${esc(pick('巡逻循环（安保下层大厅、外甲板机器人）', 'Patrol loop (security lower hall, promenade robot)'))}</span>`);
  if (on.vert) [[100, 'z < 200'], [400, 'z 200–500'], [800, 'z 500–850'], [950, 'z 850–1100'], [1280, 'z ≥ 1100']].forEach(([z, l]) => leg.push(`<span><svg viewBox="0 0 14 14"><rect width="14" height="14" fill="${zLevelColor(z)}"/></svg>${l}</span>`));
  if (on.sight) leg.push(`<span><svg viewBox="-12 -12 24 24"><path d="M-9 0H9" stroke="${LAYER_COLOR.sight}" stroke-width="2" stroke-dasharray="4 3"/></svg>${esc(pick('看到直升机的时刻（示意视线）', 'Moments the helicopter is seen (schematic)'))}</span>`);
  $('#mapLegend').innerHTML = leg.join('');
}
function bindMap() {
  $$('#mapWidget .chip').forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.layer; mapState.layers[id] = !mapState.layers[id]; b.setAttribute('aria-pressed', mapState.layers[id]); drawMap();
  }));
  $$('#mapWidget [data-view]').forEach(b => b.addEventListener('click', () => {
    mapState.view = b.dataset.view; $$('#mapWidget [data-view]').forEach(x => x.setAttribute('aria-pressed', x === b)); drawMap();
  }));
  $$('#mapWidget [data-zoom-map]').forEach(b => b.addEventListener('click', () => {
    mapState.zoom = +b.dataset.zoomMap; $$('#mapWidget [data-zoom-map]').forEach(x => x.setAttribute('aria-pressed', x === b)); drawMap();
  }));
  drawMap();
}
function renderLayout() {
  const Lc = S.layout;
  return `<section class="sec" id="layout"><div class="wrap">${secHead('03', Lc.title, Lc.lead)}${renderMap()}
    <div class="findings">${Lc.findings.map(f => `<div class="rv"><h4>${md(f.h)}</h4><p>${md(f.t)}</p></div>`).join('')}</div>
    <h3 class="rv">${esc(pick('逐项分析', 'Breakdown'))}</h3>
    <div class="kv">${Lc.analysis.map(a => `<div class="rv"><h4>${md(a.k)}</h4><p>${md(a.t)}</p></div>`).join('')}</div>
  </div></section>`;
}

/* ---------- 04 Pacing chart ---------- */
let paceTable = false;
function renderPacing() {
  const P = S.pacing;
  return `<section class="sec" id="flow"><div class="wrap">${secHead('04', P.title, P.lead)}
    <div class="widget rv"><div class="widget-head"><span class="w-t">${esc(pick('Gameplay Beats 时间轴', 'Gameplay beats timeline'))}</span><span class="seg"><button type="button" id="paceChart" aria-pressed="${!paceTable}">${esc(tr(U.chartView))}</button><button type="button" id="paceTbl" aria-pressed="${paceTable}">${esc(tr(U.tableView))}</button></span></div>
    <div class="widget-body"><div class="pace-box" id="paceBox"></div><p class="muted" style="margin:12px 0 0">${md(P.caveat)}</p></div></div>
    <div class="share rv">${P.share.map(s => `<div><b>${s[2]}%</b><span>${md(s[0])} · ≈ ${s[1]} s</span></div>`).join('')}</div>
    <p class="muted rv" style="margin-top:10px">${md(P.shareNote)}</p>
    <div class="findings">${P.points.map(p => `<div class="rv"><h4>${md(p.h)}</h4><p>${md(p.t)}</p></div>`).join('')}</div>
  </div></section>`;
}
function drawPacing() {
  const P = S.pacing, box = $('#paceBox'); if (!box) return;
  if (paceTable) {
    box.innerHTML = table([L2('视频时间', 'Video time'), L2('类型', 'Type'), L2('段落', 'Beat'), L2('实机时长', 'Gameplay length')],
      P.beats.slice().sort((a, b) => a[1] - b[1]).map(b => [mmss(b[1]) + '–' + mmss(b[2]), tr(P.lanes.find(l => l.id === b[0]).t), pick(b[3], b[4]), b[5] + ' s']));
    return;
  }
  const W = 1080, padL = 118, padR = 14, top = 86, laneH = 28, T0 = 0, T1 = 900;
  const H = top + P.lanes.length * laneH + 30;
  const tx = t => padL + (t - T0) / (T1 - T0) * (W - padL - padR);
  let s = '';
  // intended pressure curve area
  s += `<text x="${padL}" y="14" fill="#9aa3ab" font-size="11.5" font-family="monospace">${esc(pick('设计预期压力（定性，非测量）', 'Intended pressure (qualitative, not measured)'))}</text>`;
  const cy = v => 76 - v * 54;
  const pts = P.intent.map(p => [tx(p[0]), cy(p[1])]);
  let d = 'M' + pts[0].join(' ');
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2; d += ` C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`; }
  s += `<path d="${d}" fill="none" stroke="#e6e8ea" stroke-width="1.6" stroke-dasharray="1 0" opacity=".85"/>`;
  s += `<line x1="${padL}" y1="76" x2="${W - padR}" y2="76" stroke="#262c32"/>`;
  // minute grid
  for (let m = 0; m <= 15; m++) { const x = tx(m * 60); s += `<line x1="${x}" y1="${top - 6}" x2="${x}" y2="${H - 24}" stroke="#1b2026"/><text x="${x}" y="${H - 8}" fill="#5c656e" font-size="11" text-anchor="middle" font-family="monospace">${m}:00</text>`; }
  P.lanes.forEach((l, i) => {
    const y = top + i * laneH;
    s += `<line x1="${padL}" y1="${y + laneH}" x2="${W - padR}" y2="${y + laneH}" stroke="#171c21"/><text x="${padL - 10}" y="${y + laneH / 2 + 4}" fill="#a7afb7" font-size="12" text-anchor="end">${esc(tr(l.t))}</text>`;
  });
  P.beats.forEach(b => {
    const i = P.lanes.findIndex(l => l.id === b[0]), y = top + i * laneH + 6, x = tx(b[1]), w = Math.max(3, tx(b[2]) - tx(b[1]));
    const col = b[0] === 'combat' ? '#eb6263' : b[0] === 'extract' ? '#e6e8ea' : '#5ec6d8';
    s += `<rect class="mk seek" x="${x}" y="${y}" width="${w}" height="${laneH - 12}" rx="2" fill="${col}" fill-opacity="${b[0] === 'combat' || b[0] === 'extract' ? .85 : .7}" data-t="${Math.floor(b[1])}" data-tip="${esc(pick(b[3], b[4]))}|${esc(pick('视频', 'Video'))} ${mmss(b[1])}–${mmss(b[2])} · ${esc(pick('实机', 'gameplay'))} ${b[5]} s"/>`;
  });
  const ai = P.lanes.findIndex(l => l.id === 'analysis');
  if (ai >= 0) (P.analysis || []).forEach(a => {
    const y = top + ai * laneH + 6, nm = { freeze: pick('定格解析', 'Freeze'), compare: pick('前后对比', 'Before / after'), slow: pick('慢动作', 'Slow motion') }[a[2]];
    s += `<rect class="mk seek" x="${tx(a[0])}" y="${y}" width="${Math.max(3, tx(a[1]) - tx(a[0]))}" height="${laneH - 12}" rx="2" fill="#7a838c" fill-opacity=".55" data-t="${Math.floor(a[0])}" data-tip="${esc(nm)}|${mmss(a[0])}–${mmss(a[1])} · ${esc(pick('视频解析，不计入游戏时间', 'video note, not gameplay'))}"/>`;
  });
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(pick('关卡节奏时间轴', 'Pacing timeline'))}"><defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#d3a15a" stroke-width="1.5"/></pattern></defs>${s}</svg>`;
}
const L2 = (zh, en) => ({ zh, en });
function bindPacing() {
  const a = $('#paceChart'), b = $('#paceTbl');
  a && a.addEventListener('click', () => { paceTable = false; a.setAttribute('aria-pressed', true); b.setAttribute('aria-pressed', false); drawPacing(); });
  b && b.addEventListener('click', () => { paceTable = true; b.setAttribute('aria-pressed', true); a.setAttribute('aria-pressed', false); drawPacing(); });
  drawPacing();
}

/* ---------- 05 Guidance ---------- */
const KF_AR = 954 / 1600;
function annotated(it) {
  const W = 1000, H = Math.round(W * KF_AR), px = v => v * W / 100, py = v => v * H / 100, col = '#5ec6d8';
  let svg = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${col}"/></marker></defs>`, labs = '';
  const pos = (lx, ly) => lx > 58 ? `right:${(100 - lx).toFixed(1)}%;top:${ly}%;transform:translate(0,-100%)` : `left:${lx}%;top:${ly}%`;
  it.marks.forEach(m => {
    if (m.t === 'box') { svg += `<rect x="${px(m.x)}" y="${py(m.y)}" width="${px(m.w)}" height="${py(m.h)}" fill="none" stroke="${col}" stroke-width="3" stroke-dasharray="10 6"/>`; labs += `<span class="ann-lab" style="${pos(m.x, m.y)}">${esc(tr(m.label))}</span>`; }
    if (m.t === 'pt') { svg += `<circle cx="${px(m.x)}" cy="${py(m.y)}" r="22" fill="none" stroke="${col}" stroke-width="3"/><circle cx="${px(m.x)}" cy="${py(m.y)}" r="4" fill="${col}"/>`; labs += `<span class="ann-lab" style="${pos(m.x + 2.6, m.y - 2.6)}">${esc(tr(m.label))}</span>`; }
    if (m.t === 'arrow') { svg += `<line x1="${px(m.x1)}" y1="${py(m.y1)}" x2="${px(m.x2)}" y2="${py(m.y2)}" stroke="${col}" stroke-width="3" marker-end="url(#ah)"/>`; labs += `<span class="ann-lab" style="${pos((m.x1 + m.x2) / 2, (m.y1 + m.y2) / 2)}">${esc(tr(m.label))}</span>`; }
  });
  return `<figure class="ann"><div class="ann-box"><img loading="lazy" decoding="async" src="${esc(it.img)}" alt="${esc(tr(it.h))}" data-zoom="${esc(it.img)}" data-cap="${esc(tr(it.h))}"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${svg}</svg>${labs}</div>
    <figcaption><span class="src">${esc(tr(it.src))}</span></figcaption><button type="button" class="ann-toggle">${esc(tr(U.annotOff))}</button></figure>`;
}
function renderGuidance() {
  const G = S.guidance;
  return `<section class="sec" id="guidance"><div class="wrap">${secHead('05', G.title, G.lead)}
    <div class="guide-global rv"><button type="button" class="btn" id="annAllOn" aria-pressed="true">${esc(tr(U.annotOn))}</button><button type="button" class="btn" id="annAllOff" aria-pressed="false">${esc(tr(U.annotOff))}</button></div>
    ${G.items.map(it => `<div class="guide-item rv">${annotated(it)}<div><div class="tags">${esc(tr(it.tags))}</div><h4>${md(it.h)}</h4><p>${md(it.t)}</p></div></div>`).join('')}
    <div class="guide-item rv" style="grid-template-columns:minmax(0,1.45fr) minmax(0,1fr)">${cmp(G.lighting.compare)}<div><div class="tags">${esc(pick('灯光引导 · 视觉层级', 'Lighting guidance · Visual hierarchy'))}</div><h4>${md(G.lighting.h)}</h4><p>${md(G.lighting.t)}</p>${list(G.lighting.notes)}</div></div>
  </div></section>`;
}
function bindAnn() {
  const setAll = off => { $$('.ann').forEach(a => setAnn(a, off)); $('#annAllOn').setAttribute('aria-pressed', !off); $('#annAllOff').setAttribute('aria-pressed', off); };
  const setAnn = (a, off) => { a.classList.toggle('off', off); $('.ann-toggle', a).textContent = tr(off ? U.annotOn : U.annotOff); };
  $$('.ann').forEach(a => $('.ann-toggle', a).addEventListener('click', () => setAnn(a, !a.classList.contains('off'))));
  $('#annAllOn') && $('#annAllOn').addEventListener('click', () => setAll(false));
  $('#annAllOff') && $('#annAllOff').addEventListener('click', () => setAll(true));
}

/* ---------- 06 Mechanics matrix ---------- */
function renderMechanics() {
  const Mc = S.mechanics;
  const rows = Mc.rows.map(r => `<tr><td>${md(r.n)}</td>${r.c.map(c => c ? `<td><button type="button" class="mcell" ${c[3] ? `data-zoom="${kf(c[3])}" data-cap="${esc(c[0] + ' · ' + pick(c[1], c[2]))}"` : ''} ${c[3] ? '' : 'style="cursor:default"'}><span class="t">${c[0]}</span>${esc(pick(c[1], c[2]))}</button></td>` : `<td><span class="mcell empty">—</span></td>`).join('')}</tr>`).join('');
  return `<section class="sec" id="mechanics"><div class="wrap">${secHead('06', Mc.title, Mc.lead)}
    <div class="matrix rv"><table><thead><tr><th>${esc(pick('机制', 'Mechanic'))}</th>${Mc.stages.map(s => `<th>${esc(tr(s))}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>
    <p class="muted rv" style="margin-top:12px">${md(Mc.matrixNote)}</p>${Mc.unconfirmed ? `<p class="note limit rv">${md(Mc.unconfirmed)}</p>` : ''}
    <div class="findings">${Mc.notes.map(n => `<div class="rv"><h4>${md(n.h)}</h4><p>${md(n.t)}</p></div>`).join('')}</div>
  </div></section>`;
}

/* ---------- 07 Case studies + widgets ---------- */
function widgetStair() {
  return `<div class="widget" id="wStair"><div class="widget-head"><span class="w-t">${esc(pick('交互示意：楼梯位置与可达区域', 'Interactive: stair position & reachable areas'))}</span><span class="w-src">${esc(pick('概念示意图 · 非比例 · 依据楼梯 A/B 坐标与灯光设计记录', 'Concept diagram · not to scale · based on stair A/B coordinates and lighting notes'))}</span></div>
    <div class="widget-body"><div class="w-ctl"><button type="button" class="btn" data-pos="A" aria-pressed="true">${esc(pick('楼梯停在 A', 'Stair at A'))}</button><button type="button" class="btn" data-pos="B" aria-pressed="false">${esc(pick('楼梯停在 B', 'Stair at B'))}</button><span class="muted" style="margin-left:6px">${esc(pick('切换时按游戏中的真实时长 2.5 秒移动', 'Moves in the real in-game 2.5 s'))}</span></div>
    <div class="w-grid"><div><svg id="stairSvg" viewBox="0 0 520 300" style="width:100%;height:auto;display:block"></svg><div class="w-status" id="stairStatus"></div></div>
    <div><figure class="fig" style="margin:0"><button class="zoom" type="button" id="stairShotBtn" data-zoom="assets/img/ba/stair_ab_before.jpg"><img id="stairShot" src="assets/img/ba/stair_ab_before.jpg" alt="" loading="lazy"></button><figcaption><span class="src">${esc(pick('实机截图 · 同一机位，楼梯在 A / B（排练副本）', 'Capture · same camera, stair at A / B (rehearsal copy)'))}</span></figcaption></figure>
    <ul class="w-list" id="stairList"></ul></div></div></div></div>`;
}
let stairPos = 'A', stairBusy = false, stairX = 0;
function drawStair(x, moving) {
  const svg = $('#stairSvg'); if (!svg) return;
  const ax = 150, bx = 370; const sx = ax + (bx - ax) * x;
  const reachA = !moving && x === 0, reachB = !moving && x === 1;
  const area = (X, Y, w, h, label, sub, ok) => `<rect x="${X}" y="${Y}" width="${w}" height="${h}" fill="${ok ? 'rgba(94,198,216,.16)' : '#15191d'}" stroke="${ok ? '#5ec6d8' : '#343a42'}" stroke-width="1.5"/><text x="${X + 10}" y="${Y + 20}" fill="${ok ? '#fff' : '#7a838c'}" font-size="13">${esc(label)}</text><text x="${X + 10}" y="${Y + 37}" fill="${ok ? '#8fdbe7' : '#59616a'}" font-size="11" font-family="monospace">${esc(sub)}</text>`;
  svg.innerHTML =
    area(20, 20, 200, 64, pick('上层区域 A', 'Upper area A'), (reachA ? pick('可到达', 'reachable') : pick('不可到达', 'not reachable')), reachA) +
    area(300, 20, 200, 64, pick('上层区域 B', 'Upper area B'), (reachB ? pick('可到达', 'reachable') : pick('不可到达', 'not reachable')), reachB) +
    area(20, 150, 480, 58, pick('安保平台 z 600 · 楼梯控制台', 'Security platform z 600 · stair console'), pick('始终可到达', 'always reachable'), true) +
    area(20, 236, 480, 50, pick('下层 z 400', 'Lower floor z 400'), pick('经固定楼梯连到平台', 'fixed stair to the platform'), true) +
    `<line x1="${ax}" y1="96" x2="${ax}" y2="140" stroke="#343a42" stroke-dasharray="3 4"/><line x1="${bx}" y1="96" x2="${bx}" y2="140" stroke="#343a42" stroke-dasharray="3 4"/>` +
    `<text x="${ax}" y="118" fill="#6e7780" font-size="11" text-anchor="middle" font-family="monospace">A</text><text x="${bx}" y="118" fill="#6e7780" font-size="11" text-anchor="middle" font-family="monospace">B</text>` +
    `<g><path d="M${sx - 34} 150 L${sx + 6} 86 L${sx + 34} 86 L${sx - 6} 150 Z" fill="${moving ? 'rgba(217,120,122,.25)' : 'rgba(94,198,216,.35)'}" stroke="${moving ? '#d9787a' : '#5ec6d8'}" stroke-width="2"/>${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${sx - 30 + i * 6.6}" y1="${144 - i * 10.5}" x2="${sx - 2 + i * 6.6}" y2="${144 - i * 10.5}" stroke="${moving ? '#d9787a' : '#5ec6d8'}" stroke-width="1"/>`).join('')}</g>` +
    `<circle cx="470" cy="179" r="9" fill="${moving ? '#d9787a' : '#3ccf6e'}"/><text x="455" y="183" fill="#a7afb7" font-size="11" text-anchor="end" font-family="monospace">${moving ? pick('按钮：红（忽略输入）', 'button: red (input ignored)') : pick('按钮：绿（可电击触发）', 'button: green (shoot to trigger)')}</text>`;
}
function stairInfo() {
  const atA = stairPos === 'A';
  $('#stairList').innerHTML = [
    [atA, pick('上层 A：从这里可以望见目标门（升级站所在）和可破坏墙', 'Upper A: view of the goal door (upgrade station) and the breakable wall')],
    [!atA, pick('上层 B：登上后能看到观景层的另一组机关（混色器与滑轨）', 'Upper B: reveals the gallery’s other devices (mixer and rail)')],
    [true, pick('空着的停靠口露出整条同型灯带，暗示楼梯可以去那里', 'The empty dock shows its full light strip, hinting the stair can go there')]
  ].map(([ok, t], i) => `<li class="${ok ? 'yes' : 'no'}"><b>${i === 2 ? pick('◆ 视觉提示', '◆ cue') : ok ? pick('● 可到达', '● reachable') : pick('○ 不可达', '○ blocked')}</b><span>${esc(t)}</span></li>`).join('');
  $('#stairShot').src = atA ? 'assets/img/ba/stair_ab_before.jpg' : 'assets/img/ba/stair_ab_after.jpg';
  $('#stairShotBtn').dataset.zoom = $('#stairShot').src;
  $('#stairStatus').innerHTML = `${pick('当前', 'Now')}: <span class="green">${pick('楼梯停在 ', 'stair at ')}${stairPos}</span> · ${pick('安保平台 ↔ 上层 ', 'platform ↔ upper ')}${stairPos}`;
}
function bindStair() {
  if (!$('#wStair')) return;
  stairX = stairPos === 'A' ? 0 : 1; drawStair(stairX, false); stairInfo();
  $$('#wStair [data-pos]').forEach(b => b.addEventListener('click', () => {
    const to = b.dataset.pos; if (stairBusy || to === stairPos) return;
    stairBusy = true; $$('#wStair [data-pos]').forEach(x => { x.disabled = true; x.setAttribute('aria-pressed', x === b); });
    $('#stairStatus').innerHTML = `<span class="red">${pick('楼梯移动中… 2.5 s', 'Stair moving… 2.5 s')}</span>`;
    const from = stairX, target = to === 'A' ? 0 : 1, t0 = performance.now(), D = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 2500;
    const step = now => {
      const k = Math.min(1, (now - t0) / D), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      stairX = from + (target - from) * e; drawStair(stairX, k < 1);
      if (k < 1) requestAnimationFrame(step); else { stairPos = to; stairBusy = false; $$('#wStair [data-pos]').forEach(x => x.disabled = false); stairInfo(); }
    };
    requestAnimationFrame(step);
  }));
}

const LCOL = { R: '#ff5252', G: '#3ddc84', B: '#4d8dff', Y: '#ffd84d', M: '#d65cff', C: '#4de3ff', W: '#ffffff' };
const LNAME = { R: ['红', 'Red'], G: ['绿', 'Green'], B: ['蓝', 'Blue'], Y: ['黄', 'Yellow'], M: ['紫 / 品红', 'Purple / magenta'], C: ['青', 'Cyan'], W: ['白', 'White'] };
const laser = { e: [{ plate: 'G', aim: true }, { plate: 'R', aim: true }, { plate: '', aim: false }], target: 'Y' };
function mix(cols) {
  const s = new Set(cols); const r = s.has('R'), g = s.has('G'), b = s.has('B');
  if (!r && !g && !b) return ''; if (r && g && b) return 'W'; if (r && g) return 'Y'; if (r && b) return 'M'; if (g && b) return 'C'; return r ? 'R' : g ? 'G' : 'B';
}
function widgetLaser() {
  const opt = v => ['', 'R', 'G', 'B'].map(c => `<option value="${c}" ${c === v ? 'selected' : ''}>${c ? pick(LNAME[c][0], LNAME[c][1]) : pick('无色片', 'No plate')}</option>`).join('');
  const em = laser.e.map((e, i) => `<label>${pick('发射器 ', 'Emitter ')}${i + 1}<select class="sel" data-e="${i}">${opt(e.plate)}</select><button type="button" class="btn" data-aim="${i}" aria-pressed="${e.aim}">${e.aim ? pick('对准混色器', 'Aimed at mixer') : pick('未对准', 'Not aimed')}</button></label>`).join('');
  const tg = [['Y', '03:43', '教学门', 'Intro door'], ['G', '05:56', '甲板门', 'Deck door'], ['M', '09:27', 'L3 升级站门', 'L3 station door']]
    .map(t => `<button type="button" class="btn" data-target="${t[0]}" aria-pressed="${laser.target === t[0]}">${t[1]} · ${pick(t[2], t[3])}（${pick(LNAME[t[0]][0], LNAME[t[0]][1])}）</button>`).join('');
  return `<div class="widget" id="wLaser"><div class="widget-head"><span class="w-t">${esc(pick('交互示意：RGB 加色混合规则', 'Interactive: RGB additive mixing rule'))}</span><span class="w-src">${esc(pick('机制解释示意 · 不是游戏复刻', 'Mechanic explainer · not a recreation of the game'))}</span></div>
    <div class="widget-body"><div class="laser-row">${em}</div><div class="w-ctl"><span class="muted">${pick('目标接收器：', 'Target receiver:')}</span>${tg}</div>
    <svg id="laserSvg" viewBox="0 0 640 230" style="width:100%;height:auto;display:block;background:#0a0c0e;border:1px solid var(--line)"></svg>
    <div class="w-status" id="laserStatus"></div>
    <p class="muted" style="margin:8px 0 0">${esc(pick('发射器固定在场景中，不能搬运；「对准」对应游戏中用电击球转动发射头。录屏中实际出现的组合：绿 + 红 = 黄（03:43）、单色绿（05:56）、紫色（09:27）；接收器测试中还验证过青、白与「颜色不符」反馈。', 'Emitters are fixed in the world and cannot be carried; “aimed” stands for rotating the head with a shock orb. Combinations seen in the capture: green + red = yellow (3:43), plain green (5:56), purple (9:27); receiver tests also covered cyan, white and the “wrong colour” response.'))}</p></div></div>`;
}
function drawLaser() {
  const svg = $('#laserSvg'); if (!svg) return;
  const ins = laser.e.filter(e => e.aim && e.plate).map(e => e.plate), out = mix(ins), ok = out && out === laser.target;
  const ey = [50, 115, 180], mx = 330, my = 115, rx = 560;
  let s = '';
  laser.e.forEach((e, i) => {
    const c = e.plate ? LCOL[e.plate] : '#3a424a';
    s += `<rect x="40" y="${ey[i] - 16}" width="46" height="32" fill="#15191d" stroke="${c}" stroke-width="2"/><text x="63" y="${ey[i] + 4}" fill="#a7afb7" font-size="11" text-anchor="middle" font-family="monospace">E${i + 1}</text>`;
    if (e.plate) {
      if (e.aim) s += `<line x1="86" y1="${ey[i]}" x2="${mx - 26}" y2="${my}" stroke="${c}" stroke-width="4" stroke-linecap="round" opacity=".95"/>`;
      else s += `<line x1="86" y1="${ey[i]}" x2="190" y2="${ey[i] + (i === 0 ? -40 : 40)}" stroke="${c}" stroke-width="4" stroke-linecap="round" opacity=".55"/>`;
    }
  });
  s += `<path d="M${mx} ${my - 30}L${mx + 30} ${my}L${mx} ${my + 30}L${mx - 30} ${my}Z" fill="#15191d" stroke="${out ? LCOL[out] : '#4a535c'}" stroke-width="2.5"/><text x="${mx}" y="${my + 50}" fill="#a7afb7" font-size="11" text-anchor="middle" font-family="monospace">${pick('混色器', 'MIXER')}</text>`;
  if (out) s += `<line x1="${mx + 30}" y1="${my}" x2="${rx - 24}" y2="${my}" stroke="${LCOL[out]}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<circle cx="${rx}" cy="${my}" r="24" fill="#15191d" stroke="${LCOL[laser.target]}" stroke-width="5"/><circle cx="${rx}" cy="${my}" r="10" fill="${ok ? LCOL[laser.target] : '#2a3036'}"/><text x="${rx}" y="${my + 46}" fill="#a7afb7" font-size="11" text-anchor="middle" font-family="monospace">${pick('接收器', 'RECEIVER')}</text>`;
  s += `<rect x="${rx + 36}" y="${my - 40}" width="14" height="80" fill="${ok ? '#0a0c0e' : '#2a3036'}" stroke="${ok ? '#3ccf6e' : '#4a535c'}" stroke-width="1.5"/>`;
  svg.innerHTML = s;
  const nm = c => pick(LNAME[c][0], LNAME[c][1]);
  $('#laserStatus').innerHTML = !out ? `<span class="red">${pick('接收器未收到光', 'No beam at the receiver')}</span>`
    : ok ? `<span class="green">${pick('当前混合颜色：', 'Current mix: ')}${nm(out)} → ${pick('颜色匹配，门打开', 'match, door opens')}</span>`
    : `<span class="red">${pick('当前混合颜色：', 'Current mix: ')}${nm(out)} → ${pick('颜色不符（需要 ', 'wrong colour (needs ')}${nm(laser.target)}${pick('）', ')')}</span>`;
}
function bindLaser() {
  if (!$('#wLaser')) return;
  $$('#wLaser select[data-e]').forEach(sl => sl.addEventListener('change', () => { laser.e[+sl.dataset.e].plate = sl.value; drawLaser(); }));
  $$('#wLaser [data-aim]').forEach(b => b.addEventListener('click', () => { const e = laser.e[+b.dataset.aim]; e.aim = !e.aim; b.setAttribute('aria-pressed', e.aim); b.textContent = e.aim ? pick('对准混色器', 'Aimed at mixer') : pick('未对准', 'Not aimed'); drawLaser(); }));
  $$('#wLaser [data-target]').forEach(b => b.addEventListener('click', () => { laser.target = b.dataset.target; $$('#wLaser [data-target]').forEach(x => x.setAttribute('aria-pressed', x === b)); drawLaser(); }));
  drawLaser();
}

function widgetAccess() {
  // video timeline (s); levels held: L1 picked up 4:05, L2 at 6:17, L3 at 12:04
  const T1 = 881, W = 1000, x = t => 40 + t / T1 * (W - 60);
  const steps = [[0, 'L0'], [245, 'L1'], [377, 'L2'], [724, 'L3']];
  const ev = [[227, 'L0', '03m47s', 'L1 门：权限不足，需要一级', 'L1 door: Level 1 required'], [376, 'L2', '06m16s', '升级站：L1 → L2', 'Station: L1 → L2'],
    [420, 'L2', '07m00s', 'L2 门开启', 'L2 door opens'], [436, 'L2', '07m16s', 'L3 门：权限不足，改走右侧', 'L3 door: insufficient, go right'],
    [723, 'L3', '12m03s', '升级站：L2 → L3', 'Station: L2 → L3'], [789, 'L3', '13m09s', '经第二个循环回到 L3 门，门开启', 'Back at the L3 door via the second loop: it opens']];
  const y = l => 150 - ['L0', 'L1', 'L2', 'L3'].indexOf(l) * 36;
  let d = `M${x(0)} ${y('L0')}`; steps.slice(1).forEach(s => { d += ` H${x(s[0])} V${y(s[1])}`; }); d += ` H${x(T1)}`;
  let s = ['L0', 'L1', 'L2', 'L3'].map(l => `<line x1="40" y1="${y(l)}" x2="${W - 20}" y2="${y(l)}" stroke="#1b2026"/><text x="30" y="${y(l) + 4}" fill="#7a838c" font-size="12" text-anchor="end" font-family="monospace">${l}</text>`).join('');
  for (let m = 0; m <= 14; m += 2) s += `<text x="${x(m * 60)}" y="186" fill="#59616a" font-size="11" text-anchor="middle" font-family="monospace">${m}:00</text>`;
  s += `<rect x="${x(436)}" y="${y('L3') - 6}" width="${x(789) - x(436)}" height="12" fill="rgba(211,161,90,.14)"/><text x="${(x(436) + x(789)) / 2}" y="${y('L3') - 12}" fill="#d3a15a" font-size="11" text-anchor="middle" font-family="monospace">${pick('L3 门锁定（实机约 4.5 分钟）', 'L3 door locked (~4.5 min of play)')}</text>`;
  s += `<path d="${d}" fill="none" stroke="#5ec6d8" stroke-width="2.5"/>`;
  ev.forEach(e => { const cy = y(e[1]); s += `<g class="mk" data-zoom="${kf(e[2])}" data-cap="${mmss(e[0])} · ${esc(pick(e[3], e[4]))}" data-tip="${mmss(e[0])} · ${esc(pick(e[3], e[4]))}|${esc(pick('点击查看画面', 'Click to view frame'))}" style="cursor:pointer"><circle cx="${x(e[0])}" cy="${cy}" r="7" fill="#0a0c0e" stroke="#fff" stroke-width="2"/><circle cx="${x(e[0])}" cy="${cy}" r="16" fill="transparent"/></g>`; });
  return `<div class="widget"><div class="widget-head"><span class="w-t">${esc(pick('权限等级随时间变化（视频时间轴）', 'Access level over time (video timeline)'))}</span><span class="w-src" style="color:var(--tx3)">${esc(pick('数据图 · 作品集视频时间点', 'Data figure · portfolio video timestamps'))}</span></div>
    <div class="widget-body"><div style="overflow-x:auto"><svg viewBox="0 0 ${W} 196" style="width:100%;min-width:700px;height:auto;display:block">${s}</svg></div><p class="muted" style="margin:6px 0 0">${esc(pick('线 = 玩家当前持有的权限；节点落在当时的权限线上，点击查看对应画面。', 'Line = level the player holds; nodes sit on the level held at that moment. Click one to see the frame.'))}</p></div></div>`;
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
  return `<div class="widget" id="wCine"><div class="widget-head"><span class="w-t">${esc(pick('因果链：一次机关镜头的五个步骤', 'Cause and effect: five steps of one reveal shot'))}</span><span class="w-src" style="color:var(--tx3)">${esc(pick('实机截帧 · 作品集视频', 'Frames · portfolio video'))}</span></div>
    <div class="widget-body"><div class="cine-steps">${CINE.map((c, i) => `<button type="button" data-i="${i}" aria-pressed="${i === cineI}"><b>0${i + 1}</b>${esc(pick(c[1], c[2]))}</button>`).join('')}</div>
    <div class="w-grid"><div id="cineImg"></div><div><p id="cineTxt" style="color:var(--tx2)"></p><div class="w-ctl"><button type="button" class="btn" id="cinePrev">←</button><button type="button" class="btn" id="cineNext">→</button></div></div></div></div></div>`;
}
function drawCine() {
  const c = CINE[cineI];
  $('#cineImg').innerHTML = c[0] ? `<button class="zoom" type="button" data-zoom="${kf(c[0])}" style="border:1px solid var(--line);padding:0;background:#000;cursor:zoom-in;width:100%"><img src="${kf(c[0])}" alt="" loading="lazy"></button>` : `<div class="ph" style="aspect-ratio:1600/954"><b>${pick('镜头返回玩家', 'Back to the player')}</b>${pick('（本步无单独截帧）', '(no separate frame for this step)')}</div>`;
  $('#cineTxt').textContent = pick(c[3], c[4]);
  $$('#wCine .cine-steps button').forEach((b, i) => b.setAttribute('aria-pressed', i === cineI));
}
function bindCine() {
  if (!$('#wCine')) return;
  $$('#wCine .cine-steps button').forEach(b => b.addEventListener('click', () => { cineI = +b.dataset.i; drawCine(); }));
  $('#cinePrev').addEventListener('click', () => { cineI = (cineI + CINE.length - 1) % CINE.length; drawCine(); });
  $('#cineNext').addEventListener('click', () => { cineI = (cineI + 1) % CINE.length; drawCine(); });
  drawCine();
}

function renderCases() {
  const Cs = S.cases, Lb = Cs.labels;
  const nav = Cs.list.map(c => `<a href="#case-${c.id}" data-case="${c.id}"><b>${c.code}</b>${esc(tr(c.h).split('：')[0].split(':')[0])}</a>`).join('');
  const body = Cs.list.map(c => {
    const W = { stair: widgetStair, laser: widgetLaser, access: widgetAccess, cine: widgetCine }[c.widget];
    return `<article class="case" id="case-${c.id}"><div class="case-code rv">CASE ${c.code}</div><h3 class="rv">${md(c.h)}</h3>
      <div class="dpse rv">${['problem', 'intent', 'solution', 'experience'].map((k, i) => `<div><div class="lab"><i>0${i + 1}</i>${esc(tr(Lb[k]))}</div><p>${md(c[k])}</p></div>`).join('')}</div>
      ${c.why || c.reuse ? `<div class="aside2 rv">${[c.why, c.reuse].filter(Boolean).map(a => `<div><h4>${md(a.h)}</h4><p>${md(a.t)}</p></div>`).join('')}</div>` : ''}
      ${W ? `<div class="rv">${W()}</div>` : ''}
      ${c.compares ? `<div class="grid3">${c.compares.map(cmp).join('')}</div>` : ''}
      ${c.evidence ? `<p class="evidence rv">${md(c.evidence)}</p>` : ''}
      ${c.figs ? `<div class="${c.figs.length > 2 ? 'grid3' : 'grid2'}">${c.figs.map(f => fig(f)).join('')}</div>` : ''}
      ${c.open ? `<div class="open-list rv"><h4>${esc(tr(Lb.open))}</h4>${list(c.open)}</div>` : ''}
    </article>`;
  }).join('');
  return `<section class="sec" id="cases"><div class="wrap">${secHead('07', Cs.title, Cs.lead)}<nav class="case-nav" aria-label="Case studies">${nav}</nav>${body}</div></section>`;
}

/* ---------- 08 Encounters ---------- */
function renderEncounters() {
  const E = S.encounters;
  return `<section class="sec" id="encounters"><div class="wrap">${secHead('08', E.title, E.lead)}
    <p class="note rv">${md(E.robotRule)}</p>
    <div class="rv">${table([L2('区域 / 时间', 'Where / when'), L2('敌人', 'Enemies'), L2('设计作用', 'Design role'), L2('问题与处理', 'Issues & handling')], E.rows.map(r => [r.where, r.who, r.role, r.note]))}</div>
    <h3 class="rv">${md(E.windows.h)}</h3><p class="prose rv small">${md(E.windows.t)}</p>
    <div class="grid2"><div class="rv">${table(E.windows.head, E.windows.rows)}</div>${cmp(E.compare)}</div>
    <div class="grid3">${E.figs.map(f => fig(f)).join('')}</div>
    ${E.weak ? `<div class="open-list rv"><h4>${esc(pick('不足与下一步', 'Weaknesses & next steps'))}</h4>${list(E.weak)}</div>` : ''}
  </div></section>`;
}

/* ---------- 09 Environment ---------- */
function renderEnvironment() {
  const E = S.environment;
  return `<section class="sec" id="environment"><div class="wrap">${secHead('09', E.title, E.lead)}
    <div class="cols rv">${E.method.map(m => `<div><h4>${md(m.h)}</h4><p>${md(m.t)}</p></div>`).join('')}</div>
    ${E.stories.map((s, i) => `<div class="guide-item rv">${cmp(s.cmp)}<div><div class="tags">${esc(pick('环境叙事 · ', 'Environment story · '))}0${i + 1}</div><h4>${md(s.h)}</h4><p>${md(s.t)}</p></div></div>`).join('')}
    <p class="evidence rv">${md(E.validation)}</p>
    <h3 class="rv">${md(E.light.h)}</h3>
    <div class="guide-item rv" style="border-top:0;padding-top:0">${cmp(E.light.cmp)}<div><p>${md(E.light.t)}</p></div></div>
    <p class="note limit rv">${md(E.credits)}</p>
  </div></section>`;
}

/* ---------- 10 Iteration ---------- */
function renderIteration() {
  const I = S.iteration;
  return `<section class="sec" id="iteration"><div class="wrap">${secHead('10', I.title, I.lead)}
    ${I.list.map(it => `<article class="iter rv"><div class="iter-head"><h3>${md(it.h)}</h3><span class="status ${it.status}">${esc(tr(U.status[it.status]))}</span></div>
      <div class="steps">${it.s.map((t, i) => `<div><span class="lab">${esc(tr(I.steps[i]))}</span><p>${md(t)}</p></div>`).join('')}</div>
      ${it.cmp || it.fig || it.missing ? `<div class="${[it.cmp, it.cmp2, it.fig, it.missing].filter(Boolean).length > 1 ? 'grid2' : 'solo'}">${it.missing ? `<div class="ph"><b>${esc(pick('待补充素材', 'MEDIA NEEDED'))}</b>${esc(tr(it.missing))}</div>` : ''}${cmp(it.cmp)}${it.cmp2 ? cmp(it.cmp2) : ''}${fig(it.fig)}</div>` : ''}
    </article>`).join('')}
  </div></section>`;
}

/* ---------- 11 + 12 Tech & Reflection ---------- */
function renderReflection() {
  const T = S.tech, R = S.reflection, ct = C.contact || {};
  const links = [['email', ct.email && 'mailto:' + ct.email, ct.email], ['LinkedIn', ct.linkedin, 'LinkedIn'], [pick('简历', 'Résumé'), ct.resume, pick('简历', 'Résumé')], ['ArtStation', ct.artstation, 'ArtStation'], ['GitHub', ct.github, 'GitHub']].filter(l => l[1]);
  return `<section class="sec" id="reflection"><div class="wrap">${secHead('11', T.title, T.lead)}
    <div class="tech rv">${T.items.map(i => `<div><h4>${md(i.k)}</h4><p>${md(i.t)}</p></div>`).join('')}</div>
    <div class="rv" style="margin-top:28px">${table(T.ownership.head, T.ownership.rows)}</div>
    <div style="height:72px"></div>${secHead('12', R.title)}
    <div class="refl">${['achieved', 'best', 'learned', 'improve', 'next'].filter(k => R[k]).map(k => `<div class="rv"><h4>${md(R[k].h)}</h4>${list(R[k].items)}</div>`).join('')}</div>
    <div class="contact-band rv"><span class="nm">${esc(tr(C.author.name))}</span><span class="small">${esc(tr(C.author.line))}</span>${links.map(l => `<a href="${esc(l[1])}" ${l[0] === 'email' ? '' : 'target="_blank" rel="noopener"'}>${esc(l[2])}</a>`).join('')}</div>
  </div></section>`;
}

/* ---------- shell ---------- */
function renderNav() {
  $('#sidenav').innerHTML = `<ol>${U.nav.map((n, i) => `<li><a href="#${n.id === 'layout' ? 'layout' : n.id}" data-sec="${n.id}"><span class="n">${String(i + 1).padStart(2, '0')}</span>${esc(tr(n.t))}</a></li>`).join('')}</ol>
    <div class="nav-foot">${esc(tr(C.author.name))}<br>${esc(pick('更新于 ', 'Updated '))}${esc(C.lastUpdated)}</div>`;
  $('#brandName').textContent = tr(C.author.name);
  $('#brandProj').textContent = tr(C.projectName) + pick(' · 关卡设计案例', ' · Level Design Case Study');
  const lb = $('#langBtn'); lb.textContent = tr(U.langSwitch); lb.setAttribute('aria-label', tr(U.langSwitchLabel));
  $('#projLink').innerHTML = pick('占线', 'Line Busy') + ' <span aria-hidden="true">→</span>'; $('#projLink').setAttribute('aria-label', pick('另一个作品：《占线》', 'Another project: Line Busy'));
  document.title = tr(C.projectName) + ' · ' + pick('关卡设计案例 · ', 'Level Design Case Study · ') + tr(C.author.name);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  $('#foot').innerHTML = `<a class="next-proj" href="zhanxian/"><img src="zhanxian/assets/band.webp" width="1600" height="600" loading="lazy" alt="${pick('占线', 'Line Busy')}"><span class="np-t"><small>${pick('另一个作品', 'Another project')}</small><b>${pick('《占线》箱庭生存恐怖关卡', 'Line Busy, an interconnected survival horror level')}</b></span></a><div class="wrap"><span>© ${esc(C.year)} ${esc(tr(C.author.name))} · ${esc(tr(U.footer))}</span><a href="#playthrough">${esc(tr(U.backTop))} ↑</a></div>`;
}
function render() {
  renderNav();
  $('#main').innerHTML = renderHero() + renderOverview() + renderLayout() + renderPacing() + renderGuidance() + renderMechanics() + renderCases() + renderEncounters() + renderEnvironment() + renderIteration() + renderReflection();
  bindHero(); bindMap(); bindPacing(); bindAnn(); bindStair(); bindLaser(); bindCine(); bindCompare(); bindReveal(); bindSpy();
}

/* ---------- shared interactions ---------- */
function bindCompare() {
  $$('.cmp-box').forEach(b => { const r = $('input', b); const set = () => b.style.setProperty('--p', r.value + '%'); r.addEventListener('input', set); set(); });
}
let io1, io2, io3;
function bindReveal() {
  if (io1) io1.disconnect();
  const els = $$('.rv');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  io1 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io1.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  els.forEach(e => io1.observe(e));
}
function bindSpy() {
  if (io2) io2.disconnect(); if (io3) io3.disconnect();
  const map = { playthrough: 'playthrough', overview: 'overview', layout: 'layout', flow: 'layout', guidance: 'guidance', mechanics: 'mechanics', cases: 'cases', encounters: 'encounters', environment: 'environment', iteration: 'iteration', reflection: 'reflection' };
  io2 = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { const id = map[e.target.id]; $$('#sidenav a').forEach(a => a.classList.toggle('on', a.dataset.sec === id)); }
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section.sec').forEach(s => io2.observe(s));
  io3 = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$('.case-nav a').forEach(a => a.classList.toggle('on', 'case-' + a.dataset.case === e.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  $$('.case').forEach(c => io3.observe(c));
}

// lightbox (event delegation: works for any element with data-zoom)
const lb = $('#lightbox');
let lastFocus = null;
document.addEventListener('click', e => {
  const z = e.target.closest('[data-zoom]');
  if (z && !z.closest('#lightbox')) {
    e.preventDefault(); lastFocus = z;
    $('#lbImg').src = z.dataset.zoom; $('#lbImg').alt = z.dataset.cap || ''; $('#lbCap').textContent = z.dataset.cap || '';
    lb.hidden = false; $('#lbClose').focus(); return;
  }
  if (!lb.hidden && (e.target === lb || e.target.id === 'lbClose')) closeLb();
  const ts = e.target.closest('.ts, .seek'); if (ts && ts.dataset.t != null) { e.preventDefault(); seekVideo(+ts.dataset.t); return; }
  const a = e.target.closest('#sidenav a'); if (a) toggleMenu(false);
});
function closeLb() { lb.hidden = true; $('#lbImg').src = ''; lastFocus && lastFocus.focus(); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!lb.hidden) closeLb(); toggleMenu(false); } });

// tooltip (map, pacing, timeline)
const tip = $('#tip');
document.addEventListener('mousemove', e => {
  const t = e.target.closest && e.target.closest('[data-tip]');
  if (!t) { tip.hidden = true; return; }
  const [a, b] = t.dataset.tip.split('|');
  tip.innerHTML = `${esc(a)}${b ? `<div class="m">${esc(b)}</div>` : ''}`; tip.hidden = false;
  const x = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 10), y = Math.min(e.clientY + 14, innerHeight - tip.offsetHeight - 10);
  tip.style.left = x + 'px'; tip.style.top = y + 'px';
});
document.addEventListener('touchstart', () => { tip.hidden = true; }, { passive: true });

// mobile menu
function toggleMenu(open) { const n = $('#sidenav'), b = $('#menuBtn'); open = open == null ? !n.classList.contains('open') : open; n.classList.toggle('open', open); b.setAttribute('aria-expanded', open); }
$('#menuBtn').addEventListener('click', () => toggleMenu());

// language switch: keep the reader at the same section
$('#langBtn').addEventListener('click', () => {
  const secs = $$('main section.sec, main .case'); let anchor = null, off = 0;
  for (const s of secs) { const r = s.getBoundingClientRect(); if (r.top <= 120) { anchor = s.id; off = r.top; } }
  lang = lang === 'zh' ? 'en' : 'zh';
  try { localStorage.setItem(LS_KEY, lang); } catch (e) {}
  render();
  if (anchor) { const el = document.getElementById(anchor); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - off, behavior: 'instant' }); }
});

render();
})();
