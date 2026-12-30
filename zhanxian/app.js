/* 《占线》页面脚本。视频地址在 config.js；只有浏览器不能直接播分段视频时才会去取 hls.js，走位数据在 data.js。 */
(function () {
'use strict';
const RUN = window.ZX_RUN, SITE = window.SITE_CONFIG || {}, root = document.documentElement;
const LS = 'cse_portfolio_lang', $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lang = root.dataset.lang === 'en' ? 'en' : 'zh';
const L = (zh, en) => lang === 'en' ? en : zh, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const NS = 'http://www.w3.org/2000/svg';
const el = (n, a, p, t) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; if (p) p.appendChild(e); return e; };

/* ───────── 文字与数据 ───────── */
const NAV = [['101', '游玩视频', 'Playthrough'], ['112', '规则', 'The rule'], ['115', '六种处境', 'Six situations'], ['118', '路线回放', 'Route'], ['119', '谜题与空间', 'Puzzles and space'], ['126', '角色', 'Characters'], ['211', '依据与制作', 'Making']];
// 成片秒数, 中文, 英文（图片 assets/chap/00.webp 起按顺序）
const CHAPS = [
  [0, '传达室：隔窗看它接电话', 'Gatehouse: watching it answer'], [65, '营业大厅', 'The main hall'], [107, '寄存凭单与寄存柜', 'Claim slip and lockers'],
  [142, '分拣间：三封信', 'Sorting room: three letters'], [193, '跟着包裹上二楼', 'Up after the parcel'], [252, '从楼上看见话务室', 'First sight of the exchange'],
  [321, '邮袋库', 'Mail vault'], [394, '调度台拨到“库房”', 'Router set to Vault'], [420, '拔下 48 V 熔丝', 'Pulling the 48 V fuse'],
  [463, '引开它，大厅通电', 'Lure it off, power the hall'], [525, '话务室：总闸拉不下来', 'The breaker will not hold'], [571, '楼板塌落', 'The floor gives way'],
  [588, '检修口与号簿室', 'Service hatch, directory room'], [683, '用 211 换进话务室', '211 opens the exchange'], [744, '蓄电池室', 'Battery room'],
  [791, '局长室专线', 'The director’s private line'], [815, '最后一次接线', 'The last calls'], [876, '拉下总闸', 'Breaker down'], [898, '门外的电话', 'The phone outside']];
const PHONES = [['101', '营业大厅', 'Main hall'], ['112', '分拣间', 'Sorting room'], ['115', '邮袋库', 'Mail vault'], ['118', '蓄电池室', 'Battery room'], ['119', '夹道', 'Service lane'], ['126', '机房', 'Machine room'], ['211', '号簿室', 'Directory room']];
const EN = { 传达室: 'Gatehouse', 营业大厅: 'Main hall', 西走廊: 'West corridor', 包裹分拣间: 'Sorting room', 邮袋库: 'Mail vault', 后勤夹道: 'Service lane', 东走廊: 'East corridor', 机房: 'Machine room', 蓄电池室: 'Battery room', 东楼梯: 'East stairs', 门外: 'Outside', 无着邮件室: 'Dead letters', 二楼走廊: 'Corridor', 话务室: 'Exchange', 西回廊: 'West gallery', 东回廊: 'East gallery', 局长室: 'Director', 号簿室: 'Directory', 值班宿舍: 'Dormitory' };
const STEPS = [
  ['看', 'See', 'chap/00', 15, '隔着窗，看它走来接 101', 'Watch it answer 101', '人在插着门的传达室里。它接完把听筒搁下，那部电话占线。', 'You are behind a bolted door. It answers, sets the receiver down, and the line stays busy.'],
  ['试', 'Try', 'loop/lure', 36, '用红电话把它支开', 'Send it away', '桌上只有一部能打出去的电话。拨 112，它离开大厅，门外空了。', 'One phone on the desk dials out. Ring 112 and it leaves the hall clear.'],
  ['用', 'Use', 'loop/duct', 396, '让它站到自己头顶上', 'Bring it overhead', '库房的路一通，115 就响。它去接电话，玩家从它脚下的地沟钻进笼子。', 'Opening the vault line rings 115. It goes to answer while you crawl beneath its feet.'],
  ['再', 'Again', 'loop/power', 463, '自己把第一课做一遍', 'Repeat lesson one, unaided', '它守着大厅，熔丝要装回大厅。这一次没有人提示该拨哪一部。', 'It guards the hall and the fuse goes back in the hall. This time nobody says which number to ring.'],
  ['变', 'Twist', 'chap/14', 744, '一声铃，引来两种东西', 'One bell, two listeners', '铃声也引听客。蓄电池室有氢气不能开枪，隔着走廊拨一个号，就能把屋子清空。', 'Listeners follow the bell too. No shooting near hydrogen, so ring from across the corridor to clear the room.'],
  ['合', 'Final', 'loop/board', 815, '坐到它的位子上', 'Take its seat', '劝三个车队掉头要时间。话说到一半它往回走，就让别处再响一声。', 'Turning three convoys around takes time. When it starts back, ring somewhere else.']];
const TILES = [
  ['t-y', 'sorter', 394, '分拣机：三路只能通一路', 'The router: one line at a time', '拨到哪一路，哪一路的口子打开，那边的分机同时响铃。路和铃是同一个选择。', 'Whichever line you pick opens its hatch and rings its phone. The route and the bell are one choice.', ['line_counter', 'line_up', 'line_store']],
  ['t-r', 'duct', 405, '地沟：从它脚下过去', 'The duct: under its feet', '115 把它叫到库房。皮带送玩家钻过地沟，正好从它站的铁栅底下经过。', '115 calls it to the vault. The belt carries you through the duct, right under the grating it stands on.'],
  ['t-n', 'fuse', 420, '48 V 熔丝：断电才有出口', 'The 48 V fuse: dark means open', '拔下熔丝，西翼全黑，电磁锁跟着松开。困住人的笼子和放人出去的门，用的是同一路电。', 'Pull it and the west wing goes dark, releasing the magnetic lock. The cage and the exit share one circuit.'],
  ['t-c', 'power', 475, '配电盘：装回去，楼上才亮', 'The board: light upstairs', '进大厅第一眼就看见缺的那一根。装上它，大厅来电，话务室的门解锁。', 'The missing fuse is the first thing you see in the hall. Fit it and the lights return, and the exchange unlocks.'],
  ['t-g', 'floor', 571, '楼板：多出一条下楼的路', 'The floor: a new way down', '第一次经过只听见响声，再次经过就塌。二楼走廊从此直通一楼。', 'The first pass only creaks. The second one falls through, joining the upper corridor to the one below.'],
  ['t-m', 'board', 855, '总机：七部分机都归玩家', 'The exchange: seven phones, yours', '前面要跑到跟前才能用的电话，坐下来全在手边。盯着灯板，听它的脚步。', 'Every phone you had to walk to is now within reach. Watch the lamps and listen for its steps.']];
const ROOMS = [['sort', '包裹分拣间'], ['lost', '无着邮件室'], ['mail', '邮袋库'], ['hall', '营业大厅'], ['ledger', '号簿室'], ['board', '话务室'], ['rack', '机房'], ['east', '东走廊'], ['acid', '蓄电池室'], ['chief', '局长室']];
const STAGE = [[0, 525, '第一段　西翼', 'Act 1 · West wing'], [525, 813, '第二段　楼上与东翼', 'Act 2 · Upstairs and east'], [813, 916, '第三段', 'Act 3']];

/* ───────── 声音：默认关 ───────── */
let sndOn = false; const bank = {};
function sound(n) { if (!sndOn) return; const a = bank[n] || (bank[n] = new Audio('assets/snd/' + n + '.m4a')); a.currentTime = 0; a.play().catch(() => {}); }
function hush(n) { if (bank[n]) bank[n].pause(); }

/* ───────── 视频 ───────── */
const VID = (function (raw) {
  raw = String(raw || '').trim(); if (!raw) return null;
  const bv = raw.match(/BV[0-9A-Za-z]{10}/), av = raw.match(/\bav(\d+)/i), url = raw.match(/https?:\/\/[^\s"'<>】]+/);
  const p = +(raw.match(/[?&]p=(\d+)/) || [0, 1])[1];
  if (bv) return { q: 'bvid=' + bv[0], page: p, link: 'https://www.bilibili.com/video/' + bv[0] + '/' + (p > 1 ? '?p=' + p : '') };
  if (av) return { q: 'aid=' + av[1], page: p, link: 'https://www.bilibili.com/video/av' + av[1] + '/' };
  return url ? { link: url[0] } : null;   // 认不出编号的链接（如 b23.tv 短链）：点封面直接去 B 站看
})(window.ZX_VIDEO);
// 两个播放源：网站自带的 1080P（分段视频）和 B 站。B 站的外链播放器对没登录的人只给 360P，所以默认用自带的
const FILE = String(window.ZX_FILE || '').trim(), HLS_JS = 'https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.20/hls.min.js', READY = !!(FILE || VID);
let from = FILE ? 'file' : 'bili', lastT = 0, want = 0, hls = null, note = '', slowTm = 0, deadTm = 0;
let chapNow = -1, playing = false;
const chapImg = i => 'assets/chap/' + String(i).padStart(2, '0') + '.webp';
function drawScreen() {
  const c = CHAPS[chapNow] || [0, '从传达室到门外的电话亭', 'From the gatehouse to the phone outside'], still = `<img class="still" src="${chapNow < 0 ? 'assets/pic/hall2.webp' : chapImg(chapNow).replace('chap/', 'chap/l/')}" alt="">`;
  const cap = `<div class="cap"><b>${chapNow < 0 ? '15:16' : mmss(c[0])}</b><span>${esc(L(c[1], c[2]))}</span></div>`;
  $('#screen').innerHTML = READY ? `<button type="button" class="cover" aria-label="${L('播放视频', 'Play video')}">${still}${cap}<span class="play-c" aria-hidden="true"><i class="tri"></i></span></button>`
    : still + cap + `<div class="soon">${L('完整视频即将上线', 'Full video coming soon')}</div>`;
  const b = $('#screen .cover'); if (b) b.onclick = () => playAt(c[0]);
}
function playAt(t) {
  if (!READY) return; t = Math.max(0, Math.floor(t)); lastT = t;
  if (from === 'file') { playing = true; playFile(t); return; }
  if (!VID.q) { window.open(VID.link, '_blank', 'noopener'); return; }
  playing = true; dropFile();
  $('#screen').innerHTML = `<iframe src="https://player.bilibili.com/player.html?isOutside=true&${VID.q}&p=${VID.page}&high_quality=1&danmaku=0&autoplay=1${t ? '&t=' + t : ''}" title="${L('《占线》游玩视频', 'Line Busy playthrough')}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen scrolling="no"></iframe>`;
}
function dropFile() { clearTimeout(slowTm); clearTimeout(deadTm); const v = $('#zxv'); if (v) { v.onerror = null; v.pause(); } if (hls) { hls.destroy(); hls = null; } }
function playFile(t) {
  want = t; let v = $('#zxv');
  if (v) { if (v.readyState) v.currentTime = t; v.play().catch(() => {}); return; }
  $('#screen').innerHTML = `<video id="zxv" controls playsinline preload="auto" poster="${chapNow < 0 ? 'assets/pic/hall2.webp' : chapImg(chapNow).replace('chap/', 'chap/l/')}" aria-label="${L('《占线》游玩视频', 'Line Busy playthrough')}"></video>`;
  v = $('#zxv'); const alive = () => v.isConnected && from === 'file';
  // 先让浏览器自己播；不行就用 hls.js；再不行换 B 站
  const byJs = () => {
    if (!alive()) return; v.onerror = null; v.removeAttribute('src');
    const start = () => {
      if (!alive()) return; if (!window.Hls || !Hls.isSupported()) return giveUp();
      let left = 4; hls = new Hls({ startPosition: want, maxBufferLength: 40 });
      hls.on(Hls.Events.ERROR, (e, d) => { if (!d.fatal) return; if (!/^manifest/.test(d.details) && left-- > 0) { d.type === Hls.ErrorTypes.MEDIA_ERROR ? hls.recoverMediaError() : hls.startLoad(); } else giveUp(); });
      hls.loadSource(FILE); hls.attachMedia(v); v.play().catch(() => {});
    };
    if (window.Hls) return start();
    const sc = document.createElement('script'); sc.src = HLS_JS; sc.onload = start; sc.onerror = giveUp; document.head.appendChild(sc);
  };
  const giveUp = () => {
    if (!alive()) return; dropFile(); if (!VID) return;
    from = 'bili'; note = L('网站自带的视频没加载出来，已换成 B 站。', 'The video on this site did not load, so this is the Bilibili copy.'); drawBar(); playAt(lastT);
  };
  v.addEventListener('loadedmetadata', () => { clearTimeout(deadTm); if (Math.abs(v.currentTime - want) > 1) v.currentTime = want; });
  v.addEventListener('timeupdate', () => {
    if (v.seeking || !v.currentTime) return; lastT = v.currentTime;
    let i = 0; CHAPS.forEach((c, k) => { if (c[0] <= lastT + .5) i = k; }); if (i !== chapNow) { chapNow = i; markChap(); }
  });
  const slow = () => { clearTimeout(slowTm); slowTm = setTimeout(() => { if (alive() && VID && v.readyState < 3) { note = L('加载慢的话，可以换成 B 站播放。', 'Slow to load? Try the Bilibili copy.'); drawBar(); } }, 8000); };
  deadTm = setTimeout(giveUp, 20000);   // 20 秒还没有画面信息，就不等了
  v.addEventListener('waiting', slow); v.addEventListener('playing', () => { clearTimeout(slowTm); if (note) { note = ''; drawBar(); } }); slow();
  if (v.canPlayType('application/vnd.apple.mpegurl')) { v.onerror = byJs; v.src = FILE; v.play().catch(() => {}); } else byJs();
}
function drawBar() {
  const v = $('#vlink'); v.hidden = !READY; if (!READY) return;
  const b = (k, zh, en) => `<button type="button" data-from="${k}" aria-pressed="${from === k}">${L(zh, en)}</button>`;
  v.innerHTML = (FILE && VID && VID.q ? `<span class="src" role="group" aria-label="${L('播放源', 'Video source')}">${b('file', '本站 1080P', 'This site, 1080p')}${b('bili', '哔哩哔哩', 'Bilibili')}</span>` : '')
    + (VID ? `<a href="${esc(VID.link)}" target="_blank" rel="noopener">${L('在哔哩哔哩打开 ↗', 'Open on Bilibili ↗')}</a>` : '') + `<span class="src-n" role="status">${esc(note)}</span>`;
  $$('[data-from]', v).forEach(x => x.onclick = () => { if (x.dataset.from === from) return; from = x.dataset.from; note = ''; drawBar(); $(`[data-from="${from}"]`, v).focus(); if (playing) playAt(lastT); });
}
function goVideo(t) {
  let i = 0; CHAPS.forEach((c, k) => { if (c[0] <= t + .5) i = k; }); chapNow = i; markChap();
  READY ? playAt(t) : drawScreen(); $('#s101').querySelector('.frame').scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
}
function markChap() { $$('.chap').forEach((b, i) => i === chapNow ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); }
function drawChaps() {
  $('#chaps').innerHTML = CHAPS.map((c, i) => `<button type="button" class="chap"><img src="${chapImg(i)}" alt="" loading="lazy" width="480" height="270"><span class="t">${mmss(c[0])}</span><span class="n">${esc(L(c[1], c[2]))}</span></button>`).join('');
  $$('.chap').forEach((b, i) => b.onclick = () => { chapNow = i; markChap(); READY ? playAt(CHAPS[i][0]) : drawScreen(); });
  markChap(); drawBar();
}

/* ───────── 平面图 ───────── */
const VB = { 1: [40, 80, 975, 648], 2: [1024, 80, 740, 474] }, VBR = { 1: [40, 104, 975, 448], 2: [1024, 104, 740, 448] };
function planSvg(host, paper) {
  host.innerHTML = ''; const F = {};
  for (const f of [1, 2]) {
    const v = (paper ? VB : VBR)[f], box = paper && f === 2 ? host.appendChild(Object.assign(document.createElement('div'), { className: 'col' })) : host, s = el('svg', { viewBox: v.join(' '), role: 'img', 'aria-label': L(f === 1 ? '一层平面图' : '二层平面图', f === 1 ? 'Ground floor' : 'Upper floor') }, box); F[f] = s;
    if (paper) { el('image', { href: 'assets/map.webp', x: 0, y: 0, width: 1800, height: 900, preserveAspectRatio: 'none' }, s); s.style.overflow = 'hidden';
      // 图纸上的字是游戏里的原样，英文版在下面补一行译名
      if (lang === 'en') for (const nm in RUN.names) for (const p of RUN.names[nm]) if (p[0] === f && EN[nm]) { const V = nm === '东楼梯' || /回廊/.test(nm); el('text', V ? { x: 0, y: 0, class: 'm-en', transform: `translate(${p[1] + 19} ${p[2]}) rotate(-90)`, style: 'font-size:16px' } : { x: p[1], y: p[2] + 25, class: 'm-en' }, s, EN[nm]); }
      continue; }
    for (const [nm, bs] of RUN.rooms) for (const b of bs) if (b[0] === f && nm !== '门外') el('rect', { x: b[1], y: b[2], width: b[3] - b[1], height: b[4] - b[2], class: 'm-room' }, s);
    if (f === 1) el('line', { x1: 326, y1: 253, x2: 366, y2: 253, class: 'm-wall0' }, s); else el('line', { x1: 1373, y1: 309, x2: 1373, y2: 333, class: 'm-wall0' }, s);
    for (const g of RUN.gaps) if (g[0] === f && g[3] !== 'g') { const h = g[4] / 2, V = g[3] === 'v'; el('line', { x1: g[1] - (V ? 0 : h), y1: g[2] - (V ? h : 0), x2: g[1] + (V ? 0 : h), y2: g[2] + (V ? h : 0), class: 'm-door' }, s); }
    for (const nm in RUN.names) for (const p of RUN.names[nm]) if (p[0] === f && nm !== '东楼梯' && nm !== '门外' && !/回廊/.test(nm)) el('text', { x: p[1], y: p[2], class: 'm-name', style: lang === 'en' ? 'font-size:17px' : '' }, s, L(nm, EN[nm]));
    el('text', { x: v[0] + 24, y: v[1] + 32, class: 'm-fl' }, s, L(f === 1 ? '一层' : '二层', f === 1 ? 'Ground floor' : 'Upper floor'));
  }
  return F;
}

/* ───────── 112：拨一个号，看它往哪儿走 ───────── */
const m2 = (f, x, y) => [f, (f === 1 ? 62 : 1046) + (x - (f === 1 ? 0 : 2)) * 17.2, 150 + (y - 2) * 17.2];
const NODE = { home: [2, 27, 6.3], xw: [2, 22, 6.5], wg: [2, 19.5, 6.5], wg2: [2, 19.5, 12], st2: [2, 22.25, 12.2], st1: [1, 22.2, 22.8], h1: [1, 24.6, 22.4], h2: [1, 24.6, 19.6], h3: [1, 24.6, 12.3], hw: [1, 18.4, 12.5], he: [1, 36, 12.5], wc: [1, 16.5, 12.5], wc2: [1, 12, 12.5], s1: [1, 11.4, 15.2], p112: [1, 15.6, 16.8], mv: [1, 12, 9.6], p115: [1, 11.8, 4.3], l1: [1, 16.5, 6.6], p119: [1, 30.8, 6.6], e1: [1, 38, 12.5], e2: [1, 44.2, 12.5], b1: [1, 44, 9.4], p118: [1, 48.4, 9.2], r1: [1, 44.5, 15.6], p126: [1, 43.9, 22.2], p211: [2, 13.6, 6.5], p101: [1, 25, 19.8] };
const EDGE = 'home-xw xw-wg wg-wg2 wg2-st2 st2-st1 st1-h1 h1-h2 h2-p101 h2-h3 h3-hw hw-wc wc-wc2 wc2-s1 s1-p112 wc2-mv mv-p115 wc-l1 l1-p119 h3-he he-e1 e1-e2 e2-b1 b1-p118 e2-r1 r1-p126 wg-p211'.split(' ').map(e => e.split('-'));
function route(a, b) {
  const D = { [a]: 0 }, prev = {}, Q = new Set([a]);
  while (Q.size) { let u = null; Q.forEach(k => { if (u === null || D[k] < D[u]) u = k; }); Q.delete(u); if (u === b) break;
    for (const e of EDGE) if (e.includes(u)) { const v = e[0] === u ? e[1] : e[0], A = NODE[u], B = NODE[v], w = A[0] !== B[0] ? 6 : Math.hypot(A[1] - B[1], A[2] - B[2]); if (D[u] + w < (D[v] ?? 1e9)) { D[v] = D[u] + w; prev[v] = u; Q.add(v); } } }
  const P = [b]; while (P[0] !== a) P.unshift(prev[P[0]]); return P;
}
const rule = { st: {}, at: 'home', job: null, seen: false }; let RF;
function drawRule() {
  RF = planSvg($('#ruleMap'), false); rule.trail = {};
  for (const f of [1, 2]) rule.trail[f] = el('path', { class: 'op-t', d: '' }, RF[f]);
  rule.g = {};
  for (const [n, zh, en] of PHONES) {
    const p = RUN.phones[n], g = el('g', { class: 'ph', transform: `translate(${p[1]} ${p[2]})` }, RF[p[0]]); rule.g[n] = g;
    el('circle', { class: 'w', r: 12 }, g); el('circle', { class: 'b', r: 11 }, g); el('circle', { r: 30, fill: 'transparent' }, g);
    el('text', { x: 0, y: n === '101' ? 38 : n === '112' ? 38 : -20 }, g, n); g.addEventListener('click', () => dial(n));
  }
  rule.op = {}; for (const f of [1, 2]) { const g = el('g', { class: 'op-d' }, RF[f]); el('circle', { r: 17 }, g); el('path', { d: 'M-7 -6a4 4 0 0 1 4 -2l1.5 4 -2 2a9 9 0 0 0 5 5l2 -2 4 1.5a4 4 0 0 1 -2 4a13 13 0 0 1 -12.5 -12.5z' }, g); rule.op[f] = g; }
  placeOp(m2(...NODE[rule.at]));
  $('#keys').innerHTML = PHONES.map(([n, zh, en]) => `<button type="button" class="key" data-n="${n}"><i class="lampd" aria-hidden="true"></i><img src="assets/sign/k_${n}.webp" width="204" height="170" alt="${n} ${L(zh, en)}"><span></span></button>`).join('');
  $$('.key').forEach(b => b.onclick = () => dial(b.dataset.n)); paintRule(); say();
}
function placeOp(p) { rule.pos = p; for (const f of [1, 2]) { rule.op[f].style.display = f === p[0] ? '' : 'none'; } rule.op[p[0]].setAttribute('transform', `translate(${p[1].toFixed(1)} ${p[2].toFixed(1)})`); }
function paintRule() {
  for (const [n] of PHONES) { const s = rule.st[n] || ''; rule.g[n].setAttribute('class', 'ph ' + s); const k = $(`.key[data-n="${n}"]`); k.className = 'key ' + s;
    k.lastElementChild.textContent = s === 'busy' ? L('占线，点击挂好', 'Busy · hang up') : s === 'ring' ? L('响铃', 'Ringing') : L('空闲', 'Free'); }
}
function say(zh, en) { rule.msg = zh ? [zh, en] : rule.msg || ['拨一部分机，看它往哪儿走。', 'Ring an extension and see where it goes.']; $('#ruleMsg').textContent = L(...rule.msg); }
const nameOf = n => { const p = PHONES.find(q => q[0] === n); return p; };
function dial(n) {
  const s = rule.st[n], p = nameOf(n); rule.seen = true;
  if (s === 'busy') { rule.st[n] = ''; sound('click'); say(`${n} 挂好了，又能响了。`, `${n} is back on the hook and can ring again.`); paintRule(); return; }
  if (s === 'ring') return;
  for (const k in rule.st) if (rule.st[k] === 'ring') rule.st[k] = '';
  rule.st[n] = 'ring'; sound('ring'); paintRule(); say(`${p[1]}的 ${n} 响了，它放下手里的事往那边去。`, `${n} is ringing in the ${p[2].toLowerCase()}. It drops everything and goes.`); walk('p' + n, n);
}
function walk(to, n) {
  // 从最近的路口接着走
  let from = rule.at; if (rule.job && rule.job.next) from = rule.job.next;
  const names = route(from, to), pts = [rule.pos, ...names.map(k => m2(...NODE[k]))]; const job = rule.job = { next: from }; let i = 0, last = performance.now();
  const trail = () => { for (const f of [1, 2]) { let d = ''; const rest = [rule.pos, ...pts.slice(i + 1)]; for (let k = 0; k < rest.length - 1; k++) if (rest[k][0] === f && rest[k + 1][0] === f) d += `M${rest[k][1]} ${rest[k][2]}L${rest[k + 1][1]} ${rest[k + 1][2]}`; rule.trail[f].setAttribute('d', n ? d : ''); } };
  const speed = n ? 185 : 120;
  const tick = now => {
    if (rule.job !== job) return; let left = Math.min(.06, (now - last) / 1000) * speed; last = now;
    while (left > 0 && i < pts.length - 1) { const a = rule.pos, b = pts[i + 1]; if (a[0] !== b[0]) { rule.pos = b; i++; job.next = names[Math.min(i, names.length - 1)]; continue; } const d = Math.hypot(b[1] - a[1], b[2] - a[2]); if (d <= left) { left -= d; rule.pos = b; rule.at = names[i] || to; i++; job.next = names[Math.min(i, names.length - 1)]; } else { rule.pos = [a[0], a[1] + (b[1] - a[1]) * left / d, a[2] + (b[2] - a[2]) * left / d]; left = 0; } }
    placeOp(rule.pos); trail();
    if (i < pts.length - 1) { requestAnimationFrame(tick); return; }
    rule.at = to; rule.job = null;
    if (n) {
      hush('ring'); rule.st[n] = 'busy'; paintRule(); sound('busy'); const busy = PHONES.filter(q => rule.st[q[0]] === 'busy').length;
      busy === PHONES.length ? say('七部都占线了。去把听筒挂好，才能再叫它。', 'All seven lines are busy. Hang one up before you can call it again.') : say(`它接了，听筒没挂。${n} 从现在起占线，它往回走。`, `It answered and left the receiver off. ${n} is busy from now on, and it heads back.`);
      setTimeout(() => { if (!rule.job && rule.at === to) walk('home'); }, 1500);
    }
  };
  requestAnimationFrame(tick);
}

/* ───────── 118：这一局的回放 ───────── */
const run = { t: 0, on: false }; let MF, LA;
const stageOf = t => t < STAGE[0][1] ? 1 : t < STAGE[1][1] ? 2 : 3;
function drawRun() {
  MF = planSvg($('#runMap'), true); run.seg = [];
  const layer = { 1: el('g', {}, MF[1]), 2: el('g', {}, MF[2]) };
  // 每一段连续的路是一条折线，按时间露出来
  let cur = null; const P = RUN.path;
  P.forEach((p, i) => { const q = P[i - 1], st = stageOf(p[0]); if (!cur || q[1] !== p[1] || cur.st !== st || Math.hypot(q[2] - p[2], q[3] - p[3]) > 150) { if (cur && q[1] === p[1] && cur.st !== st && Math.hypot(q[2] - p[2], q[3] - p[3]) <= 150) cur = { f: p[1], st, pts: [q] }; else cur = { f: p[1], st, pts: [] }; run.seg.push(cur); } cur.pts.push(p); });
  run.seg.forEach(s => { s.el = el('path', { class: 'r-path st' + s.st }, layer[s.f]); });
  run.doors = RUN.doors.map(d => { const g = el('g', { class: 'r-door', transform: `translate(${d[2]} ${d[3]}) rotate(45)` }, MF[d[1]]); el('rect', { x: -8, y: -8, width: 16, height: 16 }, g); return [d[0], g, d]; });
  run.kills = RUN.kills.map(k => [k[0], el('path', { class: 'r-kill', d: `M${k[2] - 8} ${k[3] - 8}l16 16m0 -16l-16 16` }, MF[k[1]])]);
  run.rings = RUN.rings.map(r => { const g = el('g', { class: 'r-ring', transform: `translate(${r[3]} ${r[4]})` }, MF[r[2]]); el('circle', { r: 12 }, g); el('text', { y: r[4] < 200 ? 40 : -24 }, g, r[1] === '900' ? L('公用电话', 'Booth') : r[1]); return [r[0], g, r]; });
  run.me = {}; for (const f of [1, 2]) { const g = el('g', { class: 'r-me' }, MF[f]); el('circle', { class: 'halo', r: 26 }, g); el('circle', { r: 12 }, g); run.me[f] = g; }
  const lg = document.createElement('ul'); lg.className = 'leg';
  const ic = d => `<svg viewBox="0 0 24 16" aria-hidden="true">${d}</svg>`;
  lg.innerHTML = [[ic('<path d="M2 8h20" class="st1" stroke-width="4" stroke-linecap="round"/>'), L('走过的路，颜色随三段变', 'Route, coloured by act')], [ic('<rect x="7" y="3" width="10" height="10" transform="rotate(45 12 8)" fill="#e3ab27" stroke="#20242c" stroke-width="1.6"/>'), L('走通的口子', 'Way opened')], [ic('<circle cx="12" cy="8" r="6" fill="none" stroke="#c8321f" stroke-width="3"/>'), L('响铃的电话', 'Ringing phone')], [ic('<path d="M7 3l10 10m0-10l-10 10" stroke="#7b150c" stroke-width="3" stroke-linecap="round"/>'), L('听客倒下', 'Listener down')]].map(r => `<li>${r[0]}${r[1]}</li>`).join('');
  $('#runMap .col').appendChild(lg);
  drawLanes(); drawTable(); seek(run.t);
}
function posAt(t) { const P = RUN.path; let a = 0, b = P.length - 1; while (a < b) { const m = (a + b + 1) >> 1; P[m][0] <= t ? a = m : b = m - 1; } const p = P[a], q = P[a + 1]; if (!q || q[1] !== p[1] || q[0] - p[0] > 4 || Math.hypot(q[2] - p[2], q[3] - p[3]) > 150) return p.slice(1); const k = Math.max(0, Math.min(1, (t - p[0]) / (q[0] - p[0] || 1))); return [p[1], p[2] + (q[2] - p[2]) * k, p[3] + (q[3] - p[3]) * k]; }
function roomAt(p) { let best = null; for (const [nm, bs] of RUN.rooms) for (const b of bs) if (b[0] === p[0] && p[1] >= b[1] - 4 && p[1] <= b[3] + 4 && p[2] >= b[2] - 4 && p[2] <= b[4] + 4) { const a = (b[3] - b[1]) * (b[4] - b[2]); if (!best || a < best[1]) best = [nm, a]; } return best ? best[0] : ''; }
function seek(t) {
  t = run.t = Math.max(0, Math.min(RUN.dur, t)); const p = posAt(t);
  for (const s of run.seg) { let d = '', n = 0; for (const q of s.pts) { if (q[0] > t) break; d += (n++ ? 'L' : 'M') + q[2] + ' ' + q[3]; } if (n && s.pts[0][0] <= t && (n === s.pts.length || p[0] !== s.f ? false : s.pts[n] && s.pts[n][0] > t)) d += 'L' + p[1].toFixed(1) + ' ' + p[2].toFixed(1); if (s.d !== d) { s.d = d; s.el.setAttribute('d', d); } }
  let n = 0; run.doors.forEach(([a, g]) => { const on = a <= t; n += on; g.classList.toggle('on', on); });
  run.kills.forEach(([a, g]) => g.classList.toggle('on', a <= t)); run.rings.forEach(([a, g]) => g.classList.toggle('on', a <= t && t < a + 9));
  for (const f of [1, 2]) run.me[f].style.display = f === p[0] ? '' : 'none'; run.me[p[0]].setAttribute('transform', `translate(${p[1].toFixed(1)} ${p[2].toFixed(1)})`);
  const rm = roomAt(p); $('#runRead').innerHTML = `<b>${mmss(t)}</b>${esc(L(rm, EN[rm] || ''))}　${L(`已走通 ${n} / ${RUN.doors.length} 处`, `${n} of ${RUN.doors.length} ways opened`)}`;
  if (LA) { const x = LA.x(t); LA.hd.setAttribute('x1', x); LA.hd.setAttribute('x2', x); LA.hb.setAttribute('cx', x); if (run.on) { const b = $('#lanes'); if (b.scrollWidth > b.clientWidth) b.scrollLeft = x - b.clientWidth / 2; } }
  const s = $('#lanes'); s.setAttribute('aria-valuenow', Math.round(t)); s.setAttribute('aria-valuetext', mmss(t) + ' ' + L(rm, EN[rm] || ''));
  const see = $('#runSee'); see.hidden = !READY; if (READY) see.textContent = L('在视频里看 ', 'Watch at ') + mmss(t);
}
function runBtn() { const b = $('#runPlay'); b.setAttribute('aria-pressed', run.on); b.innerHTML = run.on ? L('停住', 'Pause') : `<i class="tri" aria-hidden="true"></i>${L('播放', 'Play')}`; }
function runPlay(on) {
  run.on = on; runBtn(); if (!on) return; if (run.t >= RUN.dur - .5) seek(0); let last = performance.now();
  const tick = now => { if (!run.on) return; seek(run.t + Math.min(.1, (now - last) / 1000) * 20); last = now; run.t >= RUN.dur ? runPlay(false) : requestAnimationFrame(tick); }; requestAnimationFrame(tick);
}
function drawLanes() {
  const box = $('#lanes'), W = Math.max(Math.floor(box.getBoundingClientRect().width) - 1, 960), X0 = lang === 'en' ? 78 : 58, H = 196; box.innerHTML = ''; const s = el('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, 'aria-hidden': 'true' }, box), x = t => X0 + (W - X0 - 14) * t / RUN.dur;
  const rows = [['ring', L('响铃', 'Rings'), 58], ['puz', L('解谜', 'Puzzles'), 90], ['door', L('走通', 'Ways'), 122], ['gun', L('开枪', 'Combat'), 154]];
  STAGE.forEach((g, i) => { el('rect', { x: x(g[0]) + (i ? 1 : 0), y: 2, width: x(g[1]) - x(g[0]) - (i < 2 ? 2 : 0), height: 24, rx: 2, class: ['k-puz', 'k-s2', 'k-ring'][i], fill: '#1c6b48' }, s); el('text', { x: x(g[0]) + 9, y: 19, class: 'stg' }, s, L(g[2], g[3])); });
  for (let m = 0; m <= 15; m += W < 900 ? 3 : 1) { el('line', { x1: x(m * 60), x2: x(m * 60), y1: 34, y2: 172, class: 'gr' }, s); el('text', { x: x(m * 60), y: 189, class: 'ax', 'text-anchor': m ? 'middle' : 'start' }, s, m + ':00'); }
  rows.forEach(r => { el('text', { x: 0, y: r[2] + 5, class: 'ln' }, s, r[1]); el('line', { x1: X0, x2: W - 14, y1: r[2], y2: r[2], class: 'gr' }, s); });
  const mark = (n, a, t, zh, en, cls) => { a.class = 'mk ' + cls; const e = el(n, a, s); const show = ev => tip(ev, `<b>${mmss(t)}</b>${esc(L(zh, en))}`); e.addEventListener('pointermove', show); e.addEventListener('pointerleave', () => tip()); return e; };
  RUN.puz.forEach(p => mark('rect', { x: x(p[0]), y: 84, width: Math.max(6, x(p[1]) - x(p[0])), height: 12, rx: 3 }, p[0], p[2], p[3], 'k-puz'));
  RUN.fights.forEach(p => mark('rect', { x: x(p[0]), y: 148, width: Math.max(6, x(p[1]) - x(p[0])), height: 12, rx: 3 }, p[0], p[2], p[3], 'k-gun'));
  RUN.doors.forEach(d => mark('rect', { x: x(d[0]) - 4.5, y: 117.5, width: 9, height: 9, transform: `rotate(45 ${x(d[0])} 122)`, stroke: '#e4dabb', 'stroke-width': 1.5 }, d[0], d[4], d[5], 'k-door'));
  RUN.rings.forEach(r => { const nm = r[1] === '900' ? ['公用电话', 'Phone booth'] : [r[1] + ' 响铃', r[1] + ' rings']; mark('circle', { cx: x(r[0]), cy: 58, r: 5.5, stroke: '#e4dabb', 'stroke-width': 1.5 }, r[0], nm[0], nm[1], 'k-ring'); el('text', { x: x(r[0]), y: 47, class: 'ax', 'text-anchor': 'middle' }, s, r[1] === '900' ? '' : r[1]); });
  LA = { x, inv: px => (px - X0) / (W - X0 - 14) * RUN.dur, hd: el('line', { y1: 30, y2: 172, class: 'hd' }, s), hb: el('circle', { cy: 30, r: 5, fill: '#20242c' }, s) };
}
function drawTable() {
  const R = [...RUN.rings.map(r => [r[0], L('响铃', 'Ring'), r[1] === '900' ? L('公用电话', 'Phone booth') : r[1]]), ...RUN.puz.map(p => [p[0], L('解谜', 'Puzzle'), L(p[2], p[3])]), ...RUN.doors.map(d => [d[0], L('走通', 'Way opened'), L(d[4], d[5])]), ...RUN.fights.map(p => [p[0], L('开枪', 'Combat'), L(p[2], p[3])])].sort((a, b) => a[0] - b[0]);
  $('#runTable').innerHTML = `<table><tr><th>${L('时间', 'Time')}</th><th>${L('类型', 'Type')}</th><th>${L('内容', 'Event')}</th></tr>${R.map(r => `<tr><td>${mmss(r[0])}</td><td>${r[1]}</td><td>${esc(r[2])}</td></tr>`).join('')}</table>`;
}
function tip(ev, html) { const t = $('#tip'); if (!ev) { t.hidden = true; return; } t.innerHTML = html; t.hidden = false; const w = t.offsetWidth, x = Math.min(innerWidth - w - 8, Math.max(8, ev.clientX - w / 2)); t.style.left = x + 'px'; t.style.top = ev.clientY - t.offsetHeight - 14 + 'px'; }

/* ───────── 其余版块 ───────── */
const at = t => READY ? `<button type="button" class="at" data-t="${t}"><b>${mmss(t)}</b>${L('在视频里看', 'Watch')}</button>` : `<div class="at"><b>${mmss(t)}</b>${L('视频时间', 'in the video')}</div>`;
function drawRest() {
  $('#board').innerHTML = NAV.map(n => `<a href="#s${n[0]}" data-s="s${n[0]}"><i class="lampd" aria-hidden="true"></i>${n[0]}<span class="nm">${L(n[1], n[2])}</span></a>`).join('');
  $$('#board a').forEach(a => a.addEventListener('click', () => sound('click')));
  $('#steps').innerHTML = STEPS.map((s, i) => `<li class="step${i === 5 ? ' last' : ''}"><div class="ch">${L(s[0], s[1])}</div><img src="assets/${s[2]}.webp" alt="" loading="lazy" width="480" height="270"><h3>${esc(L(s[4], s[5]))}</h3><p>${esc(L(s[6], s[7]))}</p>${at(s[3])}</li>`).join('');
  $('#tiles').innerHTML = TILES.map(t => `<article class="tile"><div class="v"><video src="assets/loop/${t[1]}.mp4" poster="assets/loop/${t[1]}.webp" muted loop playsinline preload="none" aria-label="${esc(L(t[3], t[4]))}"></video></div><div class="b ${t[0]}">${t[7] ? `<div class="sg">${t[7].map(g => `<img src="assets/sign/${g}.webp" alt="" loading="lazy" width="336" height="144">`).join('')}</div>` : ''}<h3>${esc(L(t[3], t[4]))}</h3><p>${esc(L(t[5], t[6]))}</p></div></article>`).join('');
  $('#strip').innerHTML = ROOMS.map(r => `<figure><img src="assets/pic/${r[0]}.webp" alt="${L(r[1], EN[r[1]])}" loading="lazy" width="1280" height="720" draggable="false"><figcaption>${L(r[1], EN[r[1]])}</figcaption></figure>`).join('');
  $('#strip').setAttribute('aria-label', L('房间实景', 'Rooms'));
  $$('[data-t]').forEach(b => b.onclick = () => goVideo(+b.dataset.t));
  const a = SITE.author || {}, c = SITE.contact || {}, T = o => o ? L(o.zh, o.en) : '';
  const row = [c.email && `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`, c.resume && `<a href="../${esc(c.resume)}">${L('简历', 'Résumé')}</a>`, c.linkedin && `<a href="${esc(c.linkedin)}">LinkedIn</a>`, c.artstation && `<a href="${esc(c.artstation)}">ArtStation</a>`, c.github && `<a href="${esc(c.github)}">GitHub</a>`].filter(Boolean);
  $('#env').innerHTML = `<div class="pc" aria-hidden="true">${'<i></i>'.repeat(6)}</div><div class="stamp" aria-hidden="true"><img src="assets/og.jpg" alt=""></div><div class="mark" aria-hidden="true">${L('雾岭', 'WULING')}<b>1987.10.19</b></div><div class="to"><p><b>${esc(T(a.name))}</b></p><p>${esc(T(a.line))}</p>${row.map(r => `<p>${r}</p>`).join('')}</div>`;
  $('#copy').textContent = `© ${SITE.year || 2026} ${T(a.name)}`;
  watchVideos();
}
let vio; function watchVideos() {
  if (vio) vio.disconnect(); if (calm) { $$('.tile video').forEach(v => v.controls = true); return; }
  vio = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .25 }); $$('.tile video').forEach(v => vio.observe(v));
}

/* ───────── 语言、滚动、鼠标 ───────── */
function paint() {
  root.dataset.lang = lang; root.lang = lang === 'en' ? 'en' : 'zh-CN'; document.title = L('占线 · 箱庭生存恐怖关卡 · 刘曜铭', 'Line Busy · survival horror level · Yaoming Liu'); $('#lang').textContent = lang === 'en' ? '中文' : 'EN';
  if (!playing) drawScreen(); drawChaps(); drawRule(); drawRun(); runBtn(); drawRest(); spy();
}
$('#lang').onclick = () => { lang = lang === 'en' ? 'zh' : 'en'; try { localStorage.setItem(LS, lang); } catch (e) {} rule.job = null; for (const k in rule.st) if (rule.st[k] === 'ring') rule.st[k] = ''; const n = Object.keys(NODE).filter(k => NODE[k][0] === rule.pos[0]).sort((a, b) => { const d = k => { const p = m2(...NODE[k]); return Math.hypot(p[1] - rule.pos[1], p[2] - rule.pos[2]); }; return d(a) - d(b); })[0]; rule.at = n; paint(); };
$('#snd').onclick = e => { sndOn = !sndOn; const b = e.currentTarget; b.setAttribute('aria-pressed', sndOn); b.innerHTML = `<span lang="zh-CN">铃声 ${sndOn ? '开' : '关'}</span><span lang="en">Bell ${sndOn ? 'on' : 'off'}</span>`; if (sndOn) { sound('ring'); setTimeout(() => { if (!Object.values(rule.st).includes('ring')) hush('ring'); }, 1300); } else for (const k in bank) bank[k].pause(); };
$('#heroPlay').addEventListener('click', () => { if (from === 'file' || VID && VID.q) setTimeout(() => playAt(0), 500); });
$('#runPlay').onclick = () => runPlay(!run.on); $('#runSee').onclick = () => { runPlay(false); goVideo(run.t); };
{ const b = $('#lanes'); let drag = false; const go = e => { const r = b.querySelector('svg').getBoundingClientRect(); seek(LA.inv(e.clientX - r.left)); };
  b.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') return; drag = true; runPlay(false); b.setPointerCapture(e.pointerId); go(e); }); b.addEventListener('pointermove', e => drag && go(e)); b.addEventListener('pointerup', () => drag = false); b.addEventListener('click', e => { runPlay(false); go(e); });
  b.addEventListener('keydown', e => { const k = { ArrowRight: 5, ArrowLeft: -5, PageUp: 60, PageDown: -60 }[e.key]; if (k) { e.preventDefault(); runPlay(false); seek(run.t + k); } }); }
{ const s = $('#strip'), P = $$('.pg'), upd = () => { P[0].disabled = s.scrollLeft < 8; P[1].disabled = s.scrollLeft > s.scrollWidth - s.clientWidth - 8; };
  P.forEach(b => b.onclick = () => s.scrollBy({ left: +b.dataset.d * s.firstElementChild.offsetWidth, behavior: calm ? 'auto' : 'smooth' })); s.addEventListener('scroll', upd, { passive: true }); new ResizeObserver(upd).observe(s); }
const secs = NAV.map(n => $('#s' + n[0]));
function spy() { let c = ''; for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * .45) c = s.id; $$('#board a').forEach(a => a.dataset.s === c ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }
let tk = false; function onScroll() { if (tk) return; tk = true; requestAnimationFrame(() => { tk = false; $('#top').classList.toggle('on', scrollY > innerHeight * .7); if (!calm && scrollY < innerHeight) $('#stage').style.setProperty('--sy', scrollY); spy(); }); }
addEventListener('scroll', onScroll, { passive: true });
if (!calm && matchMedia('(hover: hover)').matches) $('#hero').addEventListener('pointermove', e => { const s = $('#stage').style; s.setProperty('--mx', (e.clientX / innerWidth * 2 - 1).toFixed(3)); s.setProperty('--my', (e.clientY / innerHeight * 2 - 1).toFixed(3)); });
let lw = 0; new ResizeObserver(() => { const w = $('#lanes').clientWidth; if (w && w !== lw) { lw = w; drawLanes(); seek(run.t); } }).observe($('#lanes'));
paint(); onScroll();
// 第一次滚到规则那一段，先响一声给人看；路线图自己走起来
const once = (sel, fn, th) => new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); fn(); } }, { threshold: th }).observe($(sel));
if (!calm) { once('#ruleMap', () => setTimeout(() => { if (!rule.seen) dial('112'); }, 700), .5); once('#runMap', () => { if (!run.t) runPlay(true); }, .45); } else seek(RUN.dur);
})();
