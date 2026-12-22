/* ============================================================
 * Site content (Chinese / English). Every paragraph is an object of the form L('中文', 'English').
 * Sources: the 2026-12-21 23:03 capture (material of the portfolio walkthrough video), read-only TB data,
 * and the description/test records in each feature folder. Timestamps are portfolio-video times (m:ss).
 * Rules: do not write untested results as facts; keep anything unfinished labelled as such.
 * Image paths are relative to index.html; screenshots go in assets/img/.
 * ============================================================ */
(function () {
const L = (zh, en) => ({ zh, en });
const KF = t => 'assets/img/vf/' + t + '.jpg';      // frame from the capture, named by video time
const BA = id => ({ before: 'assets/img/ba/' + id + '_before.jpg', after: 'assets/img/ba/' + id + '_after.jpg' });
const FG = id => 'assets/img/fig/' + id + '.jpg';

// Label each image's source; this is shown under the image
const SRC = {
  rec: t => L('实机截帧 · 作品集视频 ' + t, 'Gameplay frame · portfolio video @ ' + t),
  pie: L('实机截图 · 正式关卡 TB 编辑器内运行', 'Gameplay capture · official TB map, in-editor play'),
  copy: L('实机截图 · 工程排练副本', 'Capture · rehearsal copy of the project'),
  data: L('数据图 · 由 TB 实际坐标生成', 'Data figure · generated from real TB coordinates'),
  concept: L('概念示意图 · 非比例，非游戏画面', 'Concept diagram · not to scale, not gameplay'),
  doc: L('工程记录图 · 来自迭代说明文档', 'Production record · from the iteration notes')
};

window.SITE_CONTENT = {
  ui: {
    nav: [
      { id: 'playthrough', t: L('完整流程', 'Playthrough') },
      { id: 'overview', t: L('关卡概览', 'Overview') },
      { id: 'layout', t: L('布局与节奏', 'Layout & Flow') },
      { id: 'guidance', t: L('玩家引导', 'Guidance') },
      { id: 'mechanics', t: L('机制递进', 'Mechanics') },
      { id: 'cases', t: L('重点案例', 'Case Studies') },
      { id: 'encounters', t: L('遭遇设计', 'Encounters') },
      { id: 'environment', t: L('环境与灯光', 'Environment') },
      { id: 'iteration', t: L('设计迭代', 'Iteration') },
      { id: 'reflection', t: L('总结反思', 'Reflection') }
    ],
    langSwitch: L('EN', '中文'),
    langSwitchLabel: L('Switch to English', '切换到中文'),
    annotOn: L('显示设计标注', 'Show annotations'),
    annotOff: L('隐藏设计标注', 'Hide annotations'),
    before: L('修改前', 'Before'),
    after: L('修改后', 'After'),
    dragHint: L('拖动对比', 'Drag to compare'),
    enlarge: L('点击放大', 'Click to enlarge'),
    close: L('关闭', 'Close'),
    tableView: L('表格视图', 'Table view'),
    chartView: L('图表视图', 'Chart view'),
    videoPending: L('完整 Playthrough 视频待上传', 'Full playthrough video — coming soon'),
    videoPendingSub: L('正式录制后在 content/config.js 中填写视频地址即可替换。背景为 2026-12-21 录屏截帧。', 'Set the video source in content/config.js once the final capture is recorded. Background: frame from the 2026-12-21 capture.'),
    chaptersTitle: L('章节', 'Chapters'),
    chaptersNote: L('点击跳转；视频右上角会显示对应的英文章节标题', 'Click to jump; the same chapter titles appear top-right in the video'),
    status: { done: L('已完成', 'Done'), accept: L('已部署', 'Deployed'), open: L('未解决', 'Open'), proposal: L('仅为方案', 'Proposal only') },
    footer: L('所有截图均来自本项目实际运行画面；示意图已单独标注。', 'All screenshots are real captures of this project; diagrams are labelled as such.'),
    contact: L('联系方式', 'Contact'),
    backTop: L('回到顶部', 'Back to top'),
    mapHint: L('悬停查看 Actor 名称与坐标；窄屏可左右滑动', 'Hover for actor names & coordinates; swipe sideways on small screens'),
    planView: L('俯视', 'Plan'),
    sectionView: L('侧视（高度）', 'Section (height)')
  },

  /* ---------------- 01 Playthrough ---------------- */
  hero: {
    kicker: L('单项目关卡设计案例 · Level Design Case Study', 'Single-project Level Design Case Study'),
    oneLiner: L('一艘出现异常的邮轮上，特工带着机密硬盘，穿过门禁、电力、机械与激光系统，抵达船体中央最高处的直升机停机坪撤离。',
      'Aboard a cruise ship gone wrong, an agent carrying a classified drive works through access gates, power, machinery and laser systems to reach the helipad at the highest point amidships.'),
    facts: [
      { k: L('项目名称', 'Project'), v: 'projectName' },
      { k: L('类型', 'Type'), v: L('第三人称动作解谜关卡', 'Third-Person Action Puzzle Level') },
      { k: L('引擎', 'Engine'), v: L('Unreal Engine 5.8', 'Unreal Engine 5.8') },
      { k: L('职责', 'Role'), v: L('关卡策划（Level Designer）', 'Level Designer') },
      { k: L('目标时长', 'Target duration'), v: L('12–15 分钟（设计目标）', '12–15 min (design target)') },
      { k: L('项目状态', 'Status'), v: 'status' },
      { k: L('年份', 'Year'), v: 'year' }
    ],
    measured: L('参考：视频所用的编辑器内单次录屏中，设计者本人（已知全部解法）从起点到撤离完成约 11 分 19 秒。',
      'For reference: in the single in-editor capture used for the video, the designer (who knows every solution) went from spawn to extraction in about 11 min 19 s.'),
    videoNote: L('视频时长 14 分 41 秒：连续实机流程 + 中文设计解析字幕，保留游戏原声，无配音；只剪掉失误与空跑，定格解析与慢动作在画面右上角标出。本页所有时间点都对应这条视频，点击即可跳转。',
      'Video (14 min 41 s): a continuous playthrough with burned-in Chinese design notes and game audio, no voice-over. Only mistakes and idle running were cut; freezes and slow motion are labelled top-right. English subtitles: turn on CC. Every timestamp on this page refers to this video and is clickable.')
  },

  /* ---------------- 02 Overview ---------------- */
  overview: {
    title: L('关卡概览', 'Level Overview'),
    lead: L('这是一条从封闭舱室到直升机停机坪的「撤离线」。玩家不是在打败谁，而是在一艘逐渐失控的船上，一步步取得通行能力并离开。',
      'This is an extraction line, from a sealed cabin to a helipad. The player is not out to defeat anyone: on a ship slipping out of control, they earn the right to pass, one system at a time, and leave.'),
    blocks: [
      { type: 'cols', items: [
        { h: L('背景（来自游戏内无线电）', 'Premise (from in-game radio)'),
          t: L('特工已拿到机密硬盘。任务随即更新为「紧急撤离：前往二层甲板，搭乘直升机撤离」。2:04 情况升级：船上有武装人员和防弹机器人，电击武器可以暂时瘫痪它们。',
               'The agent has secured a classified drive. The objective updates to “Emergency extraction: reach the upper deck and board the helicopter.” At 2:04 the stakes rise: armed personnel and bulletproof robots are aboard, and the electric weapon can temporarily disable them.') },
        { h: L('玩家目标', 'Player goal'),
          t: L('抵达船体中段最高处（z ≈ 1280 cm）的停机坪并登机。终点在离开起始舱室后就已经可见（0:41），之后在甲板战斗中再次出现（7:58）。',
               'Reach and board the helicopter on the helipad, the highest point amidships (z ≈ 1280 cm). The goal is visible as soon as the player leaves the start cabin (0:41) and reappears during the deck fight (7:58).') },
        { h: L('核心循环', 'Core loop'),
          t: L('观察锁 → 在空间里找到控制它的系统 → 用电击射击、色片、拉杆或电池操作系统 → 看到远处的变化（镜头、激光、破墙）→ 通过并取得新的能力（权限升级 / 奖励）→ 进入下一段。',
               'Read the lock → find the system that controls it somewhere in the space → operate it with an electric shot, colour plate, lever or battery → see the remote result (camera, beam, wall breach) → pass through and earn a new capability (access upgrade / reward) → next zone.') }
      ]},
      { type: 'h3', t: L('四种「锁」，一个动词', 'Four kinds of lock, one verb') },
      { type: 'table', head: [L('锁的类型', 'Lock'), L('玩家读到的信息', 'What the player reads'), L('解开方式', 'How it opens'), L('首次出现', 'First seen')], rows: [
        [L('门禁等级 L1–L3', 'Access level L1–L3'), L('门板大号等级标识；交互提示「所需权限 / 当前权限」', 'Large level plate on the door; prompt shows required vs current access'), L('拾取 L1 手环，在升级站升级到 L2、L3', 'Pick up the L1 wristband, upgrade to L2 / L3 at stations'), '3:47'],
        [L('激光颜色', 'Laser colour'), L('接收器的颜色光圈', 'Coloured ring on the receiver'), L('装色片、电击调向、混色', 'Install plates, rotate emitters by shot, mix'), '4:44'],
        [L('物理阻挡', 'Physical block'), L('带裂纹的墙', 'Cracked wall'), L('引导破墙车沿轨道撞开', 'Route a WallBreaker along rails into it'), '2:46'],
        [L('机关状态', 'Mechanism state'), L('红 / 绿状态灯与圆环', 'Red / green lamps and rings'), L('电击射击、电池、拉杆', 'Electric shot, battery, lever'), '0:12']
      ]},
      { type: 'p', t: L('四种锁都可以用同一个输入去解：**电击射击**。它在开场（0:12）作为开门教学出现，随后变成对付机器人的战斗规则，再变成转动转盘、调整激光、移动楼梯的机关操作。教学成本被分摊到整关。',
        'All four locks answer to the same input: the **electric shot**. It is introduced at 0:12 as a door tutorial, becomes the combat rule against robots, then the way to turn turntables, aim lasers and move the staircase. Teaching cost is spread across the whole level.') },
      { type: 'h3', t: L('设计约束', 'Constraints') },
      { type: 'list', items: [
        L('单人制作的白盒关卡：重点是空间、机制和节奏，而不是最终美术。', 'Solo whitebox level: the focus is space, mechanics and pacing, not final art.'),
        L('模型上不放文字，只用图形标识（如「人群 → 目标」撤离图示），避免靠阅读理解空间。', 'No lettering on models; pictograms only (e.g. “crowd → target” evacuation sign), so the space never relies on reading.'),
        L('不允许用隐形墙、强制传送或禁用移动来掩盖空间问题；发现的夹人点只报告，按设计方式解决。', 'No invisible walls, forced teleports or movement locks to hide spatial problems; pinch points are reported and solved by design.'),
        L('灯光只用自发光 + Lumen，每一盏灯都要写出设计用途。', 'Lighting is emissive + Lumen only, and every fixture must have a written purpose.'),
        L('机关优先复用已有蓝图和已学规则，不为单个房间发明新规则。', 'Mechanisms reuse existing Blueprints and learned rules first; no one-off rules for a single room.')
      ]}
    ]
  },

  /* ---------------- 03 Macro layout ---------------- */
  layout: {
    title: L('宏观布局与关键路线', 'Macro Layout & Critical Path'),
    lead: L('下图不是手绘地图：每一个地面块和标记都来自 TB 关卡的真实坐标（2026-12-21 在编辑器中只读导出，共 2127 个 Actor，其中 257 个玩法 Actor）。',
      'The map below is not hand-drawn: every floor block and marker comes from real coordinates in the TB map (read-only export from the editor on 2026-12-21: 2,127 actors, 257 of them gameplay actors).'),
    mapNote: L('路线编号按作品集视频中的游玩顺序排列，标记放在对应 Actor 的实际位置；连线是示意，不是逐帧轨迹。空心标记表示对应关系由位置推断。',
      'Route numbers follow the order of play in the portfolio video and sit on the real position of the corresponding actor; connecting lines are schematic, not a frame-by-frame trace. Hollow markers are inferred from position.'),
    layers: [
      { id: 'path', t: L('关键路线', 'Critical path'), on: true },
      { id: 'gate', t: L('门禁与阻挡', 'Gating'), on: false },
      { id: 'mech', t: L('关键机关', 'Key mechanisms'), on: false },
      { id: 'enemy', t: L('敌人遭遇', 'Encounters'), on: false },
      { id: 'vert', t: L('垂直连接', 'Vertical links'), on: false },
      { id: 'reward', t: L('奖励', 'Rewards'), on: false },
      { id: 'sight', t: L('地标与视线', 'Landmark & sightlines'), on: false }
    ],
    // Critical path: [order, x, y, z, Chinese name, English name, video time, inferred?]
    path: [
      [1, -9030, -1110, 96, '起点舱室', 'Start cabin', '0:00', 0],
      [2, -1890, 460, 120, '中庭电池解谜', 'Atrium battery puzzle', '0:53', 0],
      [3, 1960, 120, 86, 'B-02 破墙车教学', 'B-02 WallBreaker intro', '2:46', 0],
      [4, 5300, -700, 0, '厨房（降压）', 'Kitchen (release)', '3:17', 0],
      [5, 6360, -850, 150, 'L1 门', 'L1 gate', '3:47', 1],
      [6, 7950, -1940, 400, '激光教学 + 电梯', 'Laser intro + elevator', '4:44', 0],
      [7, 6470, -2770, 0, '安保下层 · L2', 'Security lower hall · L2', '5:39', 0],
      [8, 4780, 1410, 800, '甲板激光', 'Deck laser', '7:27', 0],
      [9, 2600, 450, 800, '甲板战斗', 'Deck combat', '7:45', 0],
      [10, 10584, -960, 807, '甲板破墙车', 'Deck WallBreaker', '8:24', 0],
      [11, 12860, -1190, 600, 'VIP 大厅', 'VIP hall', '8:49', 0],
      [12, 14690, -120, 900, 'L3 升级', 'L3 upgrade', '12:03', 0],
      [13, 8880, 450, 481, 'L3 区域 · 最后的破墙', 'L3 area · last breach', '12:32', 1],
      [14, 2530, 1390, 890, '外甲板 · 滑索链', 'Outer promenade · ziplines', '13:17', 1],
      [15, 7150, -140, 1280, '停机坪撤离', 'Helipad extraction', '14:15', 0]
    ],
    // Landmark sightlines: [x, y, time, Chinese, English]. Start points are approximate positions within each zone.
    sight: [
      [-5200, -600, '0:41', '开场远景：走廊开口框住远处直升机', 'Opening vista: corridor opening frames the distant helicopter', 0],
      [3000, 600, '7:58', '甲板战斗中抬头再次看到', 'Seen again mid-fight on the deck', 800]
    ],
    findings: [
      { h: L('终点放在中央高处，而不是动线尽头', 'The goal sits high in the middle, not at the end of the line'),
        t: L('停机坪 x = 7150、z = 1280，位于船体中段、全关最高的平台。正因为它在中间，玩家在西侧开场和中部甲板战斗时都能看到它——直升机作为地标出现三次（0:41、7:58、14:15）。',
             'The helipad (x 7150, z 1280) is the highest platform, amidships. Because it is central, it is visible from the western opening and from the mid-ship deck fight: the helicopter appears as a landmark three times (0:41, 7:58, 14:15).') },
      { h: L('动线：东进 → 折返 → 登顶', 'Flow: push east → turn back → climb'),
        t: L('起点在最西端（x −9030），一路东进到最东端的 VIP 大厅（x 11450–17030），再折回中段外甲板，最后登上中段顶部。玩家绕着目标走完整个船体，再从已经走过的区域上方离开。',
             'Spawn is at the far west (x −9030); the route pushes east to the VIP hall at the far east (x 11450–17030), doubles back along the outer promenade and finally climbs to the top amidships. The player circles the goal through the whole hull, then leaves above ground already covered.') },
      { h: L('高度：先下潜，再上浮', 'Height: dive first, then rise'),
        t: L('z 0（舱室、中庭、B-02、厨房）→ z 400（激光教学）→ 电梯下到 z 0（安保下层）→ z 800（甲板）→ z 400–900（VIP 大厅多层）→ z 1280（停机坪）。全关唯一一次明确的下行放在第一次权限升级之前，形成「下潜取得权限 → 上浮推进」。',
             'z 0 (cabin, atrium, B-02, kitchen) → z 400 (laser intro) → elevator down to z 0 (security lower hall) → z 800 (decks) → z 400–900 (layered VIP hall) → z 1280 (helipad). The only deliberate descent comes right before the first access upgrade: dive to earn access, then rise.') },
      { h: L('机关成组，用过渡空间隔开', 'Mechanisms come in clusters, separated by transitions'),
        t: L('4 组激光（z 400 教学组、z 800 甲板组、VIP 大厅两组）、6 台破墙车各对应 1 面可破坏墙、2 个腕表升级站（下层与 VIP 大厅）。机关组之间是厨房、走廊等低压过渡空间。',
             'Four laser clusters (z 400 intro, z 800 deck, two in the VIP hall), six WallBreakers each paired with one breakable wall, two wristband upgrade stations (lower hall and VIP hall). Low-pressure transitions such as the kitchen and corridors sit between clusters.') }
    ],
    analysis: [
      { k: L('关键路线 Critical Path', 'Critical Path'), t: L('一条带门禁的线性主线，按 15 个节点串联（见上图），没有必须二选一的分叉。', 'A gated linear spine of 15 beats (map above) with no mandatory either/or branch.') },
      { k: L('辅助路线 Secondary', 'Secondary path'), t: L('滑索路线旁的隔间藏有宝箱（13:34、13:57）。', 'Side alcoves along the zipline route hold hidden chests (13:34, 13:57).') },
      { k: L('门禁 Gating', 'Gating'), t: L('L1 → L2 → L3 三档权限；激光颜色；裂纹墙；机关状态（详见案例 D）。', 'Three access tiers L1 → L2 → L3; laser colour; cracked walls; mechanism states (Case D).') },
      { k: L('回溯 Backtracking', 'Backtracking'), t: L('3:30 看到附近没有破墙车的裂纹墙，6:37 从安保下层一侧把它撞开（视频中的前后对比）：TB 坐标显示这面墙（推断为 BP_BreakableWall2）正处在厨房南缘与下层转盘 4 的轨道延长线上，两区由此回连。', 'At 3:30 the player sees a cracked wall with no WallBreaker nearby; at 6:37 they breach it from the security lower hall (before/after shown in the video). TB coordinates put that wall (inferred: BP_BreakableWall2) on the kitchen’s south edge, in line with lower-hall turntable 4: the two zones loop back together.') },
      { k: L('捷径 Shortcuts', 'Shortcuts'), t: L('捷径不是预先摆好的门，而是玩家用破墙车亲手开辟的通路：6:37 一次；12:38 又一次，最后一台破墙车撞开的墙通向早先走过的楼梯间，沿原路即可回到第一扇 L3 门。录屏中没有传统的回头单向门。', 'Shortcuts are not pre-placed doors: the player opens them with the WallBreaker, once at 6:37 and again at 12:38, where the last breach opens into a stairwell walked earlier and leads back to the first L3 door. No classic one-way return door appears in the capture.') },
      { k: L('空间复用 Reuse', 'Spatial reuse'), t: L('VIP 大厅先作为战斗空间（8:49–9:22），再作为综合解谜空间（9:22–12:03），玩家在战斗中已熟悉地形。', 'The VIP hall is first a combat space (8:49–9:22), then the combined puzzle space (9:22–12:03); the fight has already taught the player its layout.') },
      { k: L('地标 Landmarks', 'Landmarks'), t: L('直升机 / 停机坪（全局）；B-02「SHIP MAINTENANCE TRANSFER」区域标识；VIP 大厅指挥岛与无文字看板（局部）。', 'Helicopter / helipad (global); B-02 “SHIP MAINTENANCE TRANSFER” zone sign; VIP hall command island and pictogram boards (local).') },
      { k: L('正负空间 Positive / Negative', 'Positive / negative space'), t: L('收放交替：黑暗舱室 → 走廊尽头的开阔远景；窄白走廊 → 开向外部建筑的大窗；甲板门洞 → 多层 VIP 大厅；窄楼梯 → 停机坪。', 'Compression and release alternate: dark cabin → open vista; narrow white corridor → large window onto the next building; deck doorway → layered VIP hall; tight stair → helipad.') }
    ]
  },

  /* ---------------- 04 Flow & pacing ---------------- */
  pacing: {
    title: L('关卡流程与节奏', 'Level Flow & Pacing'),
    lead: L('条带按作品集视频的时间轴排列（悬停查看，点击跳转到视频）；灰色条是视频里的定格解析、前后对比和慢动作，不属于游戏时间。白色曲线是设计预期的压力，只是定性示意，不是测量值。',
      'Bars follow the portfolio video timeline (hover for details, click to jump to the video); grey bars are the video’s freezes, before/after inserts and slow motion, not gameplay. The white curve is the intended pressure: a qualitative sketch, not a measurement.'),
    caveat: L('录屏为设计者本人单次通关（已知解法），按画面人工标注，误差约 ±2 秒；表中时长按实机计算，不含视频定格。实机从出生到撤离完成约 11 分 19 秒。',
      'Single run by the designer (solutions known), hand-labelled from the footage, ±2 s; lengths are gameplay seconds and exclude the video’s freezes. Spawn to extraction takes about 11 min 19 s of gameplay.'),
    lanes: [
      { id: 'explore', t: L('探索', 'Exploration') },
      { id: 'observe', t: L('观察', 'Observation') },
      { id: 'puzzle', t: L('解谜', 'Puzzle Solving') },
      { id: 'combat', t: L('战斗', 'Combat') },
      { id: 'travel', t: L('移动与跨越', 'Traversal') },
      { id: 'reward', t: L('奖励', 'Reward') },
      { id: 'trans', t: L('过渡', 'Transition') },
      { id: 'extract', t: L('撤离', 'Extraction') },
      { id: 'analysis', t: L('视频解析', 'Video notes') }
    ],
    // [lane, video start s, video end s, Chinese, English, gameplay seconds]  (tools/gen_pacing.py)
    beats: [
      ['observe', 0.0, 35.8, '起始舱室 · 无线电教学', 'Start cabin · radio tutorial', 23],
      ['puzzle', 11.0, 25.8, '射击舱门绿环', 'Shoot the hatch ring', 2],
      ['observe', 35.8, 53.3, '开场远景：停机坪', 'Opening vista: the helipad', 6],
      ['puzzle', 53.3, 123.0, '中庭电池解谜', 'Atrium battery puzzle', 59],
      ['combat', 81.3, 100.0, '守卫遭遇', 'Guard encounter', 8],
      ['observe', 123.0, 142.0, '敌情升级无线电', 'Threat briefing', 19],
      ['combat', 142.0, 164.6, '机器人教学战', 'First robot', 10],
      ['puzzle', 164.6, 194.9, 'B-02 破墙车教学', 'B-02 WallBreaker intro', 30],
      ['trans', 194.9, 209.8, '厨房 · 压力释放区', 'Kitchen · release', 13],
      ['observe', 209.8, 235.4, '裂纹墙 · L1 门禁', 'Cracked wall · L1 gate', 5],
      ['explore', 235.4, 251.4, '运筹室与露台 · 取得 L1', 'Ops room & balcony · get L1', 16],
      ['reward', 241.4, 245.4, '宝箱 · L1 手环', 'Chest · L1 wristband', 4],
      ['trans', 251.4, 269.4, '通过 L1 门 · 二级门锁定', 'Through L1 · L2 door locked', 18],
      ['observe', 269.4, 284.1, '窗口预览混色器', 'Window preview of the mixer', 6],
      ['puzzle', 284.1, 322.1, '激光混色教学', 'Laser mixing intro', 24],
      ['reward', 322.1, 327.1, '宝箱', 'Chest', 5],
      ['travel', 327.1, 339.1, '电梯下行', 'Elevator down', 12],
      ['combat', 339.1, 347.1, '下层机器人', 'Lower-hall robot', 8],
      ['puzzle', 347.1, 397.0, '旋转门 + 破墙车', 'Rotating door + WallBreaker', 40],
      ['reward', 373.0, 378.0, '腕表升级 L2', 'Wristband → L2', 5],
      ['trans', 397.0, 425.4, '回到风扇走廊 · 二级门开启', 'Back to the fan corridor · L2 door opens', 14],
      ['observe', 425.4, 447.3, '窗景预告 · 三级门锁定', 'Window preview · L3 door locked', 12],
      ['puzzle', 447.3, 464.3, '甲板激光', 'Deck laser', 17],
      ['combat', 465.3, 494.0, '甲板战斗', 'Deck combat', 16],
      ['trans', 494.0, 498.0, '战后过渡', 'After the fight', 4],
      ['reward', 498.0, 504.0, '宝箱', 'Chest', 6],
      ['puzzle', 504.0, 529.0, '甲板破墙车', 'Deck WallBreaker', 25],
      ['combat', 529.0, 562.3, 'VIP 大厅战斗', 'VIP hall fight', 20],
      ['puzzle', 562.3, 720.8, 'VIP 大厅综合解谜', 'VIP hall combined puzzle', 127],
      ['travel', 638.7, 644.7, '室内滑索教学', 'Indoor zipline intro', 6],
      ['reward', 720.8, 724.8, '腕表升级 L3', 'Wristband → L3', 4],
      ['trans', 724.8, 741.8, 'L3 门', 'L3 door', 17],
      ['reward', 741.8, 746.8, '宝箱', 'Chest', 5],
      ['puzzle', 746.8, 757.8, '最后一次破墙', 'Last breach', 11],
      ['trans', 757.8, 795.5, '第二个循环 · 首个三级门开启', 'Second loop · first L3 door opens', 20],
      ['combat', 795.5, 800.5, '外甲板机器人', 'Outer-deck robot', 5],
      ['travel', 800.5, 849.5, '三段室外滑索', 'Three outdoor ziplines', 49],
      ['reward', 812.5, 816.5, '隐藏宝箱', 'Hidden chest', 4],
      ['reward', 835.5, 838.5, '隐藏宝箱', 'Hidden chest', 3],
      ['extract', 849.5, 881.0, '停机坪 · 撤离演出', 'Helipad · extraction sequence', 32],
    ],
    // freezes / compare inserts / slow motion in the video: [start, end, kind]
    analysis: [[12.0, 24.8, 'freeze'], [40.8, 52.3, 'freeze'], [84.3, 95.0, 'freeze'], [143.5, 156.1, 'freeze'], [194.3, 198.1, 'slow'], [210.3, 224.2, 'freeze'], [227.2, 233.9, 'freeze'], [271.9, 280.6, 'freeze'], [307.6, 321.6, 'freeze'], [354.4, 364.2, 'freeze'], [397.0, 411.4, 'compare'], [435.9, 445.8, 'freeze'], [478.3, 491.0, 'freeze'], [546.5, 559.8, 'freeze'], [607.8, 611.0, 'slow'], [611.0, 617.5, 'freeze'], [675.5, 685.0, 'freeze'], [704.7, 718.3, 'freeze'], [758.3, 776.0, 'compare']],
    // Intended pressure (0–1, qualitative): [video s, value]
    intent: [[0.0, 0.15], [38.8, 0.1], [53.3, 0.3], [84.3, 0.5], [123.0, 0.25], [159.6, 0.55], [187.6, 0.35], [199.8, 0.15], [235.4, 0.2], [294.1, 0.35], [325.1, 0.15], [343.1, 0.5], [388.0, 0.45], [417.4, 0.2], [447.3, 0.35], [473.3, 0.8], [500.0, 0.25], [520.0, 0.4], [538.0, 0.75], [631.7, 0.6], [720.8, 0.3], [749.8, 0.45], [782.5, 0.2], [798.5, 0.5], [822.5, 0.35], [852.5, 0.55], [881.0, 0.9]],
    share: [
      [L('解谜 / 机关', 'Puzzle / mechanisms'), 325, 48],
      [L('探索 / 移动 / 奖励 / 过渡', 'Exploration / traversal / reward / transition'), 183, 27],
      [L('叙事 / 引导 / 撤离演出', 'Narrative / guidance / extraction'), 103, 15],
      [L('战斗', 'Combat'), 67, 10]
    ],
    shareNote: L('按画面人工标注的实机时间占比，共约 678 秒（不含视频定格）。', 'Share of gameplay time, hand-labelled from the footage; ~678 s, excluding the video’s freezes.'),
    points: [
      { h: L('为什么要降压', 'Why pressure drops'), t: L('每个新机制前后都留了低压段。3:17 的厨房是专门设计的压力释放区：紧跟在第一次机器人战和破墙车教学之后，没有敌人和机关，只有可阅读的生活空间。', 'Every new mechanic has a low-pressure beat around it. The kitchen at 3:17 is a deliberate release room: right after the first robot fight and the WallBreaker intro, with no enemies or devices, just a readable living space.') },
      { h: L('为什么不连续堆叠', 'Why puzzles and fights alternate'), t: L('战斗之后紧接奖励（8:18）或换成解谜（9:22），让高压与思考交替出现，避免同一种疲劳。', 'Fights are followed by a reward (8:18) or a switch to puzzles (9:22), so pressure and thinking alternate instead of one kind of fatigue piling up.') },
      { h: L('新机制何时引入', 'When new mechanics arrive'), t: L('电击 0:12 → 破墙车 2:46 → 门禁 3:47 → 激光 4:44 → 滑索 10:40。实机前约 3.5 分钟集中教学，之后以复用与组合为主，滑索是后半段唯一的新机制，并先在室内安全教学。', 'Shock 0:12 → WallBreaker 2:46 → L1 gate 3:47 → laser 4:44 → zipline 10:40. Teaching is concentrated in the first ~3.5 minutes of play; after that the level mostly reuses and combines, and the zipline, the only late newcomer, is taught indoors first.') },
      { h: L('奖励如何划分阶段', 'How rewards mark chapters'), t: L('两次权限升级（6:15、12:03）都放在大谜题完成之后：权限本身就是奖励，也是下一阶段的钥匙。宝箱放在「学会后、战斗后、探索中」。', 'Both access upgrades (6:15, 12:03) come right after a major puzzle: the upgrade is the reward and the key to the next chapter. Chests sit after learning, after fighting and off the path.') },
      { h: L('撤离如何成为高潮', 'How extraction becomes the climax'), t: L('最后一段用三段连续滑索把速度拉到全关最高，再从窄楼梯登上停机坪；约 23 秒的撤离演出复用直升机已有功能收尾，与开场远景首尾呼应。', 'The final stretch chains three ziplines for the fastest movement in the level, then climbs a tight stair onto the helipad; a ~23 s extraction sequence, built on the helicopter’s existing functions, closes the loop opened by the first vista.') }
    ]
  },

  /* ---------------- 05 Guidance ---------------- */
  guidance: {
    title: L('玩家引导与寻路', 'Player Guidance & Wayfinding'),
    lead: L('以下截图都来自实机录屏。打开「设计标注」可以看到我想让玩家注意到的东西；关闭后对比原始画面。',
      'All shots below are real captures. Turn annotations on to see what each frame is designed to make the player notice; turn them off to compare with the raw frame.'),
    items: [
      { tags: L('目标预览 · 地标 · 构图', 'Goal preview · Landmark · Framing'), img: KF('00m41s'), src: SRC.rec('0:41'),
        h: L('出门第一眼就是终点', 'The first view outside is the destination'),
        t: L('离开起始舱室后，第一个开阔视野就把远处的停机坪和直升机框在建筑开口中。它同时是方位基准和长期目标：之后在甲板战斗中（7:58）还会再次出现，最后在 14:15 抵达。',
             'Leaving the start cabin, the first open view frames the distant helipad and helicopter inside an architectural opening. It is both a compass and a long-term goal: it returns mid-fight on the deck (7:58) and is finally reached at 14:15.'),
        marks: [
          { t: 'box', x: 21, y: 29, w: 44, h: 28, label: L('建筑开口构图', 'Architectural frame') },
          { t: 'pt', x: 50, y: 49, label: L('终点：直升机 / 停机坪', 'Goal: helicopter / helipad') },
          { t: 'arrow', x1: 76, y1: 78, x2: 55, y2: 53, label: L('视线', 'Sightline') }
        ] },
      { tags: L('交互可供性 · 颜色语言 · 因果', 'Affordance · Colour language · Cause & effect'), img: KF('00m12s'), src: SRC.rec('0:12'),
        h: L('最小教程：一个绿环', 'A minimal tutorial: one green ring'),
        t: L('按键提示只有两行：「滚轮向下 切换至电击模式」「按住右键 瞄准绿环，按左键射击」。绿环是画面里唯一的饱和色，弹药 HUD 同时显示当前是电击弹。之后全关的「绿 = 可触发，红 = 锁定或运动中」都从这里学起。',
             'The key hint has two lines: scroll down to switch to shock mode; hold right-click to aim at the green ring, left-click to fire. The ring is the only saturated colour in frame and the ammo HUD confirms shock mode. Every later “green = usable, red = locked or moving” cue is learned here.'),
        marks: [
          { t: 'pt', x: 50, y: 46, label: L('唯一高饱和目标', 'The only saturated target') },
          { t: 'box', x: 2, y: 24, w: 25, h: 9, label: L('按键提示 = 操作说明', 'Key hint = instruction') },
          { t: 'box', x: 42, y: 82, w: 16, h: 10, label: L('弹药模式反馈', 'Ammo mode feedback') }
        ] },
      { tags: L('门禁信息 · 视觉层级', 'Gate readability · Visual hierarchy'), img: KF('03m47s'), src: SRC.rec('3:47'),
        h: L('远处认等级，近处看差距', 'Read the tier from afar, the gap up close'),
        t: L('门板上的大号「L1」远处就能认出；靠近后提示「权限不足，需要一级权限」，玩家立刻知道缺什么，而不是只知道「打不开」。到三级门（7:16）时，提示同时列出所需权限与当前权限。',
             'The large “L1” plate reads from a distance; up close the prompt says “Insufficient access, Level 1 required”, so the player learns what is missing, not just that the door is shut. At the L3 door (7:16) the prompt lists both required and current access.'),
        marks: [
          { t: 'box', x: 36, y: 18, w: 14, h: 16, label: L('远距等级标识', 'Long-range tier plate') },
          { t: 'box', x: 39, y: 36, w: 22, h: 6, label: L('权限提示', 'Access prompt') },
          { t: 'pt', x: 66, y: 51, label: L('门边读卡器', 'Card reader') }
        ] },
      { tags: L('视线设计 · 目标预览', 'Sightline · Goal preview'), img: KF('04m32s'), src: SRC.rec('4:32'),
        h: L('先看见，后到达', 'See it before you reach it'),
        t: L('拿到 L1 之后，走廊的长窗先让玩家看到激光区的发射器和混色器，然后才进入。这一手法在 7:05（窗外的下一段建筑）和 10:21（从上层俯视下层色片）反复出现。',
             'After L1, a long corridor window shows the laser room’s emitter and mixer before the player can enter. The same move recurs at 7:05 (the next building through a window) and 10:21 (plates seen from the floor above).'),
        marks: [
          { t: 'box', x: 30, y: 12, w: 69, h: 48, label: L('窗口取景：下一个谜题', 'Window frame: the next puzzle') },
          { t: 'pt', x: 70, y: 49, label: L('混色器', 'Mixer') }
        ] },
      { tags: L('颜色语言 · 引导线', 'Colour language · Leading line'), img: KF('05m08s'), src: SRC.rec('5:08'),
        h: L('激光本身就是引导线', 'The beam is the leading line'),
        t: L('激光是高亮、有方向的线条，把视线从发射器拉向混色器与目标门。颜色同时就是状态：绿光与红光在混色器合成黄光，黄光命中接收器后门才打开。',
             'A beam is a bright, directional line that pulls the eye from emitter to mixer and target door. Colour is also state: green and red combine into yellow at the mixer, and the door opens only when yellow reaches the receiver.'),
        marks: [
          { t: 'pt', x: 21, y: 49, label: L('混色器', 'Mixer') },
          { t: 'arrow', x1: 1, y1: 54, x2: 16, y2: 50, label: L('绿光', 'Green') },
          { t: 'arrow', x1: 70, y1: 50, x2: 25, y2: 50, label: L('红光', 'Red') },
          { t: 'box', x: 42, y: 33, w: 28, h: 22, label: L('黄光 → 门打开', 'Yellow → door opens') }
        ] },
      { tags: L('因果反馈 · 机关镜头', 'Cause & effect · Reveal camera'), img: KF('01m20s'), src: SRC.rec('1:20'),
        h: L('操作在这里，结果在那里', 'Act here, see the result there'),
        t: L('放入电池后（1:19），带上下黑边的短镜头切到远处，展示升降门打开，再回到玩家。它回答的是「我刚才改变了哪里」，详见案例 E。',
             'After the battery is placed (1:19), a short letterboxed shot cuts to the distant lift door as it opens, then returns to the player. It answers “what did I just change, and where?” (Case E).'),
        marks: [
          { t: 'box', x: 0, y: 0, w: 100, h: 3, label: L('黑边 = 非玩家视角', 'Letterbox = not the player view') },
          { t: 'box', x: 38, y: 2, w: 34, h: 60, label: L('远处被改变的门', 'The remote door that changed') }
        ] }
    ],
    lighting: {
      h: L('灯光引导：只在需要的地方变亮', 'Lighting: brighter only where it matters'),
      t: L('VIP 大厅原本亮度均匀、没有主次，两个上层空间和楼梯的关系看不出来，激光室还被晚霞染成粉色。我把灯分成 4 层用途：目标 → 空间可读性 → 交互可供性 → 路径与氛围，每一盏都写明「希望玩家理解什么」。',
           'The VIP hall was evenly lit with no hierarchy, the relation between its two upper areas and the stair was unreadable, and the sunset tinted the laser room pink. I split fixtures into four purposes: goal → spatial readability → affordance → path & ambience, each with a written “what the player should understand”.'),
      compare: { ...BA('light_vip_goal'), cap: L('平台 A 望向目标门：门顶光让远处的门成为全大厅最亮的面（固定曝光下目标墙面亮度 57 → 149，与近处地面的亮度比 1.0 → 2.4）。', 'From platform A towards the goal door: the top light makes the distant door the brightest surface in the hall (fixed exposure: goal wall 57 → 149, ratio to nearby floor 1.0 → 2.4).'), src: SRC.copy },
      notes: [
        L('控制台地面灯带第二版亮度 0.45 抢过了绿色按钮，降到 0.14：按钮必须始终是最醒目的。', 'The console floor strip at 0.45 out-shone the green button; it was cut to 0.14 so the button stays the most salient thing.'),
        L('A、B 两个楼梯停靠口用完全相同的灯：楼梯停在哪边就遮住哪边的灯，空着的一端整条露出——暗示楼梯可以在两个同类接口之间移动，但不直接给答案。', 'Stair docks A and B get identical lights: whichever end the stair occupies hides its light, the empty end shows a full strip. It implies the stair moves between two equal interfaces without spelling it out.'),
        L('激光室只用中性白，颜色只来自 RGB 装置：画面红 / 绿比 1.37 → 1.09，偏色基本消除。', 'The laser room uses neutral white only, so colour comes solely from the RGB devices: frame red/green ratio 1.37 → 1.09.'),
        L('战斗区有意不加灯：一次墙面洗光测试没有帮助，而且紧挨守卫出生点，最后没有采用。', 'The combat area deliberately gets no lamp: a wall-wash test did not help and sat next to guard spawns, so it was dropped.')
      ]
    }
  },

  /* ---------------- 06 Mechanics ---------------- */
  mechanics: {
    title: L('机制设计与递进', 'Mechanic Design & Progression'),
    lead: L('核心理念：尽量复用玩家已经学会的规则，通过新的空间关系和机制组合增加深度，而不是不断引入新规则。',
      'Guiding principle: reuse rules the player already knows, and add depth through new spatial relationships and combinations rather than new rules.'),
    matrixNote: L('格子里的时间点对应作品集视频，点击格子查看画面，点击下方文字中的时间跳转视频。「—」表示该阶段在本次录屏中没有出现，不代表设计上已规划。',
      'Timestamps refer to the portfolio video; click a cell to see the frame. “—” means that stage does not appear in this capture, not that it is planned.'),
    stages: [L('引入', 'Introduce'), L('发展', 'Develop'), L('独立考验', 'Test'), L('组合', 'Combine'), L('综合运用', 'Mastery')],
    // Each row: name, cells[5] = [time, Chinese, English, keyframe] or null
    rows: [
      { n: L('电击射击 / 电击球', 'Electric shot'), c: [
        ['0:12', '射击舱门绿环（无线电教学）', 'Shoot the hatch ring (radio tutorial)', '00m12s'],
        ['2:41', '变成战斗规则：电击瘫痪防弹机器人', 'Becomes a combat rule: shock the bulletproof robot', '02m41s'],
        ['2:57', '射击转盘终端改变破墙车方向', 'Shoot the turntable terminal to redirect the WallBreaker', '02m57s'],
        ['5:03', '用电击球转动激光发射头', 'Rotate laser emitters with shock orbs', '05m03s'],
        ['9:51', 'VIP 大厅：在打过仗的空间里调向、破墙', 'VIP hall: aiming and breaching in the space just fought through', '09m51s']] },
      { n: L('破墙车 + 轨道 + 转盘', 'WallBreaker + rails + turntables'), c: [
        ['2:46', 'B-02 开阔无压力场地：拉杆、转盘、撞墙', 'Open, safe B-02 yard: lever, turntable, breach', '02m52s'],
        ['5:54', '加入障碍：旋转门挡轨，先把门转开', 'Add an obstacle: a rotating door blocks the rail', '05m54s'],
        ['8:42', '室外远距离射击转盘按钮', 'Outdoors, long-range shot on the turntable button', '08m42s'],
        ['10:09', '与激光联动：墙倒下后激光穿过缺口', 'Linked with lasers: the beam passes through the breach', '10m10s'],
        null] },
      { n: L('RGB 激光混色', 'RGB laser mixing'), c: [
        ['5:08', '绿 + 红 = 黄，开门', 'Green + red = yellow opens the door', '05m08s'],
        ['5:28', '同一规则驱动电梯', 'Same rule now drives an elevator', '05m29s'],
        ['7:27', '换场地、换一组颜色独立完成', 'Solved alone in a new space with new colours', '07m42s'],
        ['9:46', '色片需在空间中寻找 + 激光升降', 'Plates must be found in space + laser lift', '09m47s'],
        ['10:54', '紫色 + 发射头调向', 'Purple + emitter rotation', '11m14s']] },
      { n: L('三级腕表权限', 'Three-tier wristband access'), c: [
        ['3:47', 'L1 门：先见锁，再找钥匙', 'L1 door: lock before key', '03m47s'],
        ['6:15', 'L2 升级 = 下层谜题奖励', 'L2 upgrade = reward for the lower-hall puzzle', '06m16s'],
        ['7:16', 'L2 门放行（6:59）后紧接 L3 门锁定，建立跨半关的目标', 'Right after the L2 door (6:59), an L3 door locks: a goal spanning half the level', '07m16s'],
        ['12:03', 'L3 升级 = VIP 谜题奖励', 'L3 = reward for the VIP puzzle', '12m03s'],
        ['13:09', '经第二个循环回到 L3 门，门开启', 'Back at the L3 door via the second loop: it opens', '13m09s']] },
      { n: L('电池供电 + 升降门', 'Battery power + lift doors'), c: [
        ['0:53', '红锁门 → 侧向找电池 → 镜头展示开门', 'Locked door → find battery to the side → reveal shot', '01m20s'],
        ['1:54', '第二道升降门，同样的机关镜头', 'Second lift door, same reveal shot', '01m54s'],
        null, null, null] },
      { n: L('防弹机器人（电击冻结窗口）', 'Bulletproof robot (freeze window)'), c: [
        ['2:22', '无线电讲规则后立刻给一个练手', 'Briefed by radio, then one to practise on', '02m41s'],
        ['5:39', '下层大厅设备之间', 'Among the lower-hall equipment', '05m43s'],
        ['13:17', '外甲板长直走廊', 'Long, straight outer-deck corridor', '13m18s'],
        null, null] },
      { n: L('移动楼梯 + 激光升降', 'Moving stair + laser lift'), c: [
        null, null, null,
        ['9:46', '只在 VIP 大厅出现：作为综合解谜的空间变量', 'VIP hall only: spatial variables inside the combined puzzle', '09m47s'],
        null] },
      { n: L('滑索', 'Zipline'), c: [
        ['10:40', '室内短距离，低风险', 'Short, indoor, low risk', '10m42s'],
        null,
        ['13:22', '室外三段连续，途中隐藏宝箱', 'Three linked outdoor runs, hidden chests en route', '13m24s'],
        null, null] },
      { n: L('直升机撤离', 'Helicopter extraction'), c: [
        ['0:41', '作为远景目标出现', 'Shown as a distant goal', '00m41s'],
        ['7:58', '战斗中再次看到', 'Seen again mid-fight', '07m58s'],
        null, null,
        ['14:15', '抵达、登机、撤离演出', 'Arrive, board, extraction sequence', '14m25s']] }
    ],
    notes: [
      { h: L('一个动词，五种用途', 'One verb, five uses'), t: L('电击射击贯穿开门、战斗、转盘、激光调向和楼梯按钮。玩家在战斗里练出来的瞄准，在解谜里继续有用；反过来，解谜中的射击也在为战斗热身。', 'The electric shot runs through doors, combat, turntables, laser aiming and the stair button. Aim practised in fights stays useful in puzzles, and puzzle shots keep the player warmed up for fights.') },
      { h: L('先预告，再教学', 'Foreshadow, then teach'), t: L('3:30 先给玩家看一面附近没有破墙车的裂纹墙，建立预期；6:37 在下层从另一侧兑现。', 'At 3:30 the player sees a cracked wall with no WallBreaker in sight, which sets up an expectation that is paid off from the other side at 6:37.') }
    ]
  },

  /* ---------------- 07 Case studies ---------------- */
  cases: {
    title: L('重点设计案例', 'Featured Design Case Studies'),
    lead: L('每个案例按同一个问题顺序回答：设计问题 → 设计意图 → 设计方案 → 玩家体验。',
      'Each case answers the same questions in order: design problem → intent → solution → player experience.'),
    labels: { problem: L('设计问题', 'Design Problem'), intent: L('设计意图', 'Design Intent'), solution: L('设计方案', 'Design Solution'), experience: L('玩家体验', 'Player Experience'), open: L('仍未解决', 'Still open') },
    list: [
      { id: 'a', code: 'A', h: L('VIP 撤离控制大厅：移动楼梯与垂直空间解谜', 'VIP Evacuation Control Hall: a moving stair and vertical puzzle'),
        problem: L('全关最大的室内空间要同时承担一场战斗和最后的综合解谜。大厅分为下层（z 400）、安保平台（z 600）和两个相互隔离的上层区域；原来是一座由 31 块静态模型组成的固定楼梯，空间关系是固定的，玩家也很难看出两个上层区域和楼梯之间的关系。',
          'The largest interior has to host both a fight and the final combined puzzle. It has a lower floor (z 400), a security platform (z 600) and two separate upper areas; originally a fixed 31-piece static stair, so the spatial relationship never changed and the link between the two upper areas and the stair was hard to read.'),
        intent: L('把「理解空间」本身变成谜题：一座楼梯、两个停靠位，决定玩家能到达哪一个上层区域。触发方式不引入新规则——仍然是电击射击绿色按钮。',
          'Make understanding the space the puzzle itself: one stair, two docking positions, deciding which upper area the player can reach. No new rule to trigger it: it is still an electric shot on a green button.'),
        solution: L('BP_MovingStaircase 沿 +X 方向移动 1390 cm，单程 2.5 秒，控制台在安保平台上；绿色按钮表示可触发，运动中变红并忽略输入。A、B 两个停靠口用同型号、同亮度的灯，空着的一端露出整条灯带。大厅守卫的巡逻重新排布，在楼梯控制台留出可操作的安全窗口（排练副本中实测 3.7 → 11.7 秒）。',
          'BP_MovingStaircase travels 1390 cm along +X in 2.5 s, driven from a console on the security platform; the green button means ready, turns red while moving and ignores input. Docks A and B get identical fixtures, and the empty dock shows a full light strip. Hall guards were re-routed to leave a workable safe window at the console (measured in the rehearsal copy: 3.7 → 11.7 s).'),
        experience: L('视频中：8:49–9:22 在楼梯和回廊上与守卫交战，熟悉地形；9:46 激光升降装置把光路抬到另一层；10:09 破墙车撞开墙体，红色激光随即穿过缺口；10:21 从上层俯视下层色片；10:40 室内滑索；10:54 发现需要紫色；11:58 最后一步回到绿 + 红；12:03 腕表升到 L3。',
          'In the video: 8:49–9:22 fighting guards on the stairs and gallery (learning the layout); 9:46 the laser lift carries the beam to another floor; 10:09 a WallBreaker opens a wall and the red beam passes straight through; 10:21 spotting the plates below from above; 10:40 indoor zipline; 10:54 realising purple is needed; 11:58 the last step returns to green + red; 12:03 the wristband reaches L3.'),
        why: { h: L('为什么出口不是最终目标', 'Why the exit is not the goal'),
          t: L('这个大厅的目标是 L3 权限升级站（在一扇激光折叠门后面），而不是离开。L3 是一种能力：它回收了 7:16 就锁在玩家面前的 L3 门。谜题的终点是「我变强了」，离开大厅反而成为玩家主动去用这份能力的选择。',
            'The hall’s objective is the L3 upgrade station behind a laser folding door, not the way out. L3 is a capability that pays off the L3 door locked in front of the player at 7:16. The puzzle ends in “I am stronger now”, and leaving becomes the player’s own decision to use it.') },
        reuse: { h: L('其他机制只做辅助', 'Other mechanics only support'),
          t: L('激光混色、电击调向、破墙车都是前面学过的规则；激光升降装置只是把发射器抬高 248 cm，让光路在顶端才能接通混色器。没有为这个大厅发明新的交互方式。',
            'Laser mixing, shot-aiming and the WallBreaker are all rules learned earlier; the laser lift only raises an emitter 248 cm so the beam reaches the mixer at the top. No new interaction was invented for this hall.') },
        widget: 'stair',
        figs: [
          { img: FG('stair_on'), cap: L('玩家站在移动楼梯上', 'Player riding the moving stair'), src: SRC.copy },
          { img: BA('patrol_map').after, cap: L('大厅三层守卫的巡逻路线（修改后，工程记录图）', 'Guard loops on three levels (after; production record)'), src: SRC.doc }
        ]
        },

      { id: 'b', code: 'B', h: L('RGB 激光混色：用旧规则搭新问题', 'RGB laser mixing: new problems from old rules'),
        problem: L('激光谜题很容易变成「面板上的颜色题」。我希望它是空间问题：玩家要在房间、楼层之间观察光路，再重新组织它。',
          'Laser puzzles easily become a colour quiz on a panel. I wanted a spatial problem: the player reads beam paths across rooms and floors and reorganises them.'),
        intent: L('规则只有几条且始终不变：发射器固定（不可搬运）；色片决定发射颜色；电击球转动发射头；混色器按加色法合成；接收器要求特定颜色。难度只来自空间关系。',
          'A handful of fixed rules: emitters are fixed (never carried); plates set the emitted colour; shock orbs rotate the emitter head; the mixer combines additively; receivers demand one colour. Difficulty comes only from space.'),
        solution: L('教学 → 应用 → 独立 → 组合 → 扩展五步：绿 + 红 = 黄开门（5:08）；同一类接收器驱动电梯（5:28）；甲板换场地、换一组颜色独立完成（7:27）；VIP 大厅色片要在空间中寻找，并用单层激光升降装置把发射口从 z 782 抬到 z 1030，只有在顶端才能射入混色器（9:46）；紫色需要转动发射头（10:54）；最后一步回到教学阶段的绿 + 红，但光路要在多层空间中拼接（11:58）。',
          'Five steps: green + red = yellow opens a door (5:08); the same kind of receiver drives an elevator (5:28); solved alone on the deck with new colours (7:27); in the VIP hall plates must be found in space, and a single-deck laser lift raises the emitter from z 782 to z 1030, so the beam reaches the mixer only at the top (9:46); purple needs emitter rotation (10:54); the last step returns to the tutorial’s green + red, assembled across floors (11:58).'),
        experience: L('玩家读到的是：接收器光圈的颜色 = 目标；激光线条 = 当前光路；HUD 上的「当前混合颜色」= 状态。',
          'What the player reads: the receiver ring colour = goal; the beam = current path; HUD “current mix” = state.'),
        widget: 'laser',
        figs: [
          { img: FG('laser_lift_bottom'), cap: L('升降装置在最低位：光被楼梯扶手挡住', 'Lift at the bottom: the beam is blocked by the stair handrail'), src: SRC.pie },
          { img: FG('laser_lift_top'), cap: L('升到顶端：光束射入混色器', 'Raised to the top: the beam enters the mixer'), src: SRC.pie },
          { img: FG('laser_receiver_grid'), cap: L('接收器发光修复前后（红、绿、蓝、黄、品红、青、白与「颜色不符」）', 'Receiver glow before / after (R, G, B, Y, M, C, W and “wrong colour”)'), src: SRC.pie }
        ]
        },

      { id: 'c', code: 'C', h: L('破墙车与轨道：玩家亲手制造通路', 'WallBreaker & rails: the player builds the route'),
        problem: L('我想让「通路」本身成为玩家的作品：路不是关卡给的，而是玩家把一台重型破墙车沿轨道送到墙上撞出来的。但第一版轨道系统在体验上有四个问题：玩家必须跳过轨道；破墙车在轨道接缝处卡顿、跳位；转盘只能从一端进入；普通轨道与转盘高度不一致、出现悬空。',
          'I wanted the route itself to be the player’s work: not handed over by the level, but made by sending a heavy WallBreaker along rails into a wall. The first rail system had four experience problems: players had to jump over rails; the machine stuttered and jumped at joints; turntables could only be entered from one end; rails and turntables sat at different heights and floated.'),
        intent: L('让玩家通过「看轨道」就能推理出机器会去哪里：轨道走向 = 路线，转盘角度 = 分岔选择，墙上的裂纹 = 终点。系统必须可靠，玩家的注意力才会放在推理上，而不是怀疑机器出错。',
          'The player should be able to reason about where the machine will go just by reading the track: rail direction = route, turntable angle = branch, cracked wall = destination. The system must be dependable so attention stays on reasoning, not on doubting the machine.'),
        solution: L('建立统一几何标准：轴心贴地，轨面与连接点在地面 +6 cm，玩家行走面 +5 cm、两侧约 21° 缓坡（原轨道侧面 45°，超过角色 44.765° 的可行走上限）；接缝容差沿向 15 cm、横向 5 cm、约 11°；转盘两端都可进出，未对准或旋转中机器停在安全位；机器正在跨缝时按下转盘按钮，转盘会等机器离开再转。',
          'One geometry standard: pivot on the ground, rail top and connectors at +6 cm, walk surface at +5 cm with ~21° side slopes (the old 45° sides exceeded the character’s 44.765° walkable limit); joint tolerance 15 cm along, 5 cm sideways, ~11°; turntables accept either end, and the machine stops safely when misaligned or rotating; if a button is pressed while the machine straddles a joint, the turntable waits until it has left.'),
        experience: L('递进链：2:46 B-02 开阔场地无压力教学 → 3:30 看到附近没有破墙车的裂纹墙 → 5:54 旋转门挡住轨道，要先把门转开 → 6:37 从下层撞开那面裂纹墙，两区形成循环 → 8:42 室外远距离射击转盘按钮 → 10:09 墙倒下后激光穿过缺口，两个机制首次联动 → 12:38 最后一次破墙接回早先走过的楼梯间，形成第二个循环。',
          'The chain: 2:46 safe, open B-02 tutorial → 3:30 a cracked wall with no WallBreaker → 5:54 a rotating door blocks the rail and must be turned first → 6:37 that cracked wall is breached from below, looping two zones → 8:42 long-range turntable shot outdoors → 10:09 the wall falls and a laser passes through, the first link between two mechanics → 12:38 the last breach reconnects to an earlier stairwell, a second loop.'),
        compares: [
          { ...BA('rail_turntable'), cap: L('转盘 1：统一高度后，轨道与转盘平齐，不再悬空', 'Turntable 1: rails and disc now sit flush, nothing floats'), src: SRC.copy },
          { ...BA('rail_side'), cap: L('普通轨道侧面：从高起的轨枕变为贴地低坡，玩家直接走过', 'Rail side: raised sleepers become a low ramp the player simply walks over'), src: SRC.copy },
          { ...BA('rail_joint'), cap: L('轨道接缝：消除重叠与缝隙', 'Rail joint: overlap and gap removed'), src: SRC.copy }
        ],
        figs: [
          { img: FG('wb_terminal_rotating'), cap: L('转盘终端旋转中：红色 = 不可操作', 'Turntable terminal rotating: red = not ready'), src: SRC.pie },
          { img: FG('wb_strike'), cap: L('破墙车撞击', 'WallBreaker strike'), src: SRC.pie },
          { img: KF('05m54s'), cap: L('5:54 旋转门挡住轨道', '5:54 a rotating door blocks the rail'), src: SRC.rec('5:54') }
        ],
        evidence: L('功能回归检查（排练副本，自动化 PIE 脚本，非玩家测试）：玩家跨越轨道 44/46 通过（2 项失败是走过轨道后撞上门柱，单独复测正常）；破墙车过缝 27/27；转盘四个角度与两端进出 45/45；拉杆、按钮与 6 面墙 33/33。正式编辑器中复测 8/8。F 键为控制台模拟输入，未用实体键盘测试。',
          'Functional regression checks (rehearsal copy, scripted PIE, not playtests): rail crossing 44/46 (the 2 failures were a door post hit after crossing; re-tested fine); joint passes 27/27; turntable angles and both-end entry 45/45; levers, buttons and six walls 33/33. Re-checked 8/8 in the live editor. F was simulated through the console, not a physical keyboard.')
        },

      { id: 'd', code: 'D', h: L('三级腕表权限：用「缺什么」驱动探索', 'Three-tier access: exploration driven by what you lack'),
        problem: L('线性关卡容易让玩家只是「跟着走」。我需要一种长期目标，让玩家在前半段就开始期待后半段。',
          'A linear level easily turns into following a corridor. I needed a long-term goal that makes the player anticipate the second half while still in the first.'),
        intent: L('先给锁，再给钥匙；权限升级本身就是谜题奖励；高级权限要改变可达区域，而不是只开一扇门。',
          'Lock before key; each upgrade is itself a puzzle reward; a higher tier should change where you can go, not just open one door.'),
        solution: L('L1：在门前先看到「所需权限：一级 · 当前权限：无」，再去附近的运筹室与露台找到手环（4:05，环境叙事解释了它为何在那里）。L2：安保下层的破墙车谜题完成后，升级站把权限提到 L2。L3：7:16 门已出现并锁定，直到 VIP 大厅综合谜题完成（12:03）才得到 L3，最后经由第二个循环回到这扇门（13:09）。',
          'L1: the door first shows “Required: Level 1 · Current: none”; the wristband is past the nearby operations room (4:05; its environment explains why it is there). L2: after the lower-hall WallBreaker puzzle, a station raises access to L2. L3: the door appears locked at 7:16 and only opens once the VIP puzzle grants L3 (12:03), reached again through the second loop (13:09).'),
        experience: L('L3 门从出现到打开间隔实机约 4.5 分钟和两个大谜题，形成跨越半关的悬念；两次升级都有进度反馈（「正在升级腕表，请稍候」「腕表权限已提升至 L2」）。',
          'The L3 door stays shut for ~4.5 minutes of play and two major puzzles: suspense across half the level. Both upgrades have progress feedback (“Upgrading wristband, please wait” / “Access raised to L2”).'),
        widget: 'access',
        figs: [
          { img: KF('03m47s'), cap: L('3:47 L1 门：权限不足', '3:47 L1 door: access insufficient'), src: SRC.rec('3:47') },
          { img: KF('06m16s'), cap: L('6:16 腕表升级 L1 → L2', '6:16 wristband L1 → L2'), src: SRC.rec('6:16') },
          { img: KF('07m16s'), cap: L('7:16 L3 门：权限不足，改走右侧', '7:16 L3 door: insufficient, go right'), src: SRC.rec('7:16') }
        ]
        },

      { id: 'e', code: 'E', h: L('机关触发分镜：把远处的结果带到玩家眼前', 'Mechanism reveal cameras: bring the remote result to the player'),
        problem: L('第一个空间谜题里，电池放置点和它打开的升降门不在同一个视野里。玩家放下电池后，如果什么都看不到，就不知道操作是否成功、改变了哪里。',
          'In the first spatial puzzle the battery slot and the lift door it opens are not in the same view. If nothing visible happens after placing the battery, the player cannot tell whether it worked or what changed.'),
        intent: L('镜头不是为了好看，而是为了建立因果：触发 → 切到目标 → 目标变化 → 新路线被揭示 → 回到玩家。',
          'The camera is not decoration; it establishes cause and effect: trigger → cut to target → target changes → new route revealed → back to the player.'),
        solution: L('可复用的 BP_MechanismShot（单目标）与 BP_PairShot（两处目标）放在关卡中，视频 1:20、1:44、1:54 可见三段带上下黑边的短镜头。黑边明确告诉玩家「这不是你的视角」；升降门本身也改成了有锁舌、驱动和状态灯的机械门，让「门开了」在远处也能看懂。',
          'Reusable BP_MechanismShot (one target) and BP_PairShot (two targets) are placed in the level; the video shows three short letterboxed shots at 1:20, 1:44 and 1:54. The letterbox says “this is not your view”; the lift door itself was rebuilt as a mechanical door with lock bolts, drive and status lamps so “it opened” reads even at a distance.'),
        experience: L('玩家放下电池后，镜头切到远处的门打开，再回到玩家；无线电系统在镜头期间自动暂停，不会和演出抢话。',
          'After placing the battery the player sees the remote door open, then control returns; the radio system pauses itself while the view target is not the player, so lines never talk over the shot.'),
        widget: 'cine',
        figs: [
          { img: FG('safety_door_pair_shot'), cap: L('2 号门的双机关镜头（正式关卡运行截图）', 'Door 2 paired reveal shot (official map, in play)'), src: SRC.pie },
          { img: FG('safety_door_open_close'), cap: L('1 号门开启与关闭：锁舌、导轨、状态灯', 'Door 1 opening and closing: bolts, guides, status lamp'), src: SRC.pie }
        ]
        }
    ]
  },

  /* ---------------- 08 Encounters ---------------- */
  encounters: {
    title: L('遭遇设计与战斗空间', 'Encounter Design & Combat Spaces'),
    lead: L('关卡中共 5 名预置守卫、3 个防弹机器人和 6 个刷怪点。每一处遭遇承担不同的设计作用，而不是单纯叠加难度。',
      'The level holds 5 placed guards, 3 bulletproof robots and 6 spawners. Each encounter has a different job; none exists just to add difficulty.'),
    robotRule: L('机器人规则：普通子弹无效 → 电击使其冻结（约 4 秒）→ 冻结期间切换普通弹输出。空间要给玩家「观察 → 躲避 → 冻结 → 输出」的余地。',
      'Robot rule: bullets do nothing → a shock freezes it (~4 s) → switch to bullets during the freeze. The space has to leave room to observe, evade, freeze and deal damage.'),
    rows: [
      { where: L('中庭电池解谜（1:22）', 'Atrium battery puzzle (1:22)'), who: L('2 名守卫', '2 guards'),
        role: L('在解谜途中第一次出现威胁，让玩家意识到这艘船上不只有机关。', 'First threat mid-puzzle: the ship holds more than machinery.'),
        note: L('已知：一名守卫会在拉杆 2 处向玩家开火（未改动，待调整）。', 'Known: one guard shoots the player at lever 2 (unchanged, to be tuned).') },
      { where: L('B-02 入口（2:22）', 'B-02 entrance (2:22)'), who: L('1 个机器人', '1 robot'),
        role: L('规则检验：无线电刚讲完「先电击、再换普通弹」，立刻给一个在开阔场地里练手的机器人。', 'Rule check: right after the radio explains shock-then-bullets, one robot in an open yard to practise on.'),
        note: L('已知：机器人从触发点冲刺约 9 秒就到，而无线电最后一句在 14.8 秒才开始，可能在讲完前接战。已报告，未改动。', 'Known: the robot arrives ~9 s after the trigger, but the last radio line starts at 14.8 s, so the fight can begin mid-briefing. Reported, unchanged.') },
      { where: L('安保下层大厅（5:39）', 'Security lower hall (5:39)'), who: L('1 个机器人，6 点循环巡逻', '1 robot, 6-point loop'),
        role: L('环境叙事与战斗合一：维护站一个工位空着、夹具被挣开——机器人是自己挣脱出来的。三个低掩体和电池架提供遮挡与绕行。', 'Story and fight in one: an empty maintenance bay with its clamp torn open shows the robot broke loose. Three low covers and a battery rack give cover and flanking routes.'),
        note: L('原大厅没有导航，机器人不动：补了 3 个导航范围；解冻后穿墙的问题已在机器人蓝图中根治（解冻改为普通行走模式），回归 10/10。', 'The hall had no navigation and the robot stood still: three nav volumes added. Wall clipping after thaw was fixed at the root in the robot Blueprint (thaw → walking mode); regression 10/10.') },
      { where: L('上层甲板（7:45）', 'Upper deck (7:45)'), who: L('6 个刷怪点，A / B / C 三区', '6 spawners, zones A / B / C'),
        role: L('全关第一场多敌人战斗：冷却机组、配电柜、压力容器、水泵组和维修站组成掩体走廊；战斗中抬头能看到直升机。', 'First multi-enemy fight: cooling units, power cabinets, pressure vessels, pumps and a maintenance station form a cover corridor; the helicopter is visible overhead.'),
        note: L('枪声会惊动全图所有敌人，因此敌人按 A / B / C 区域分别生成，玩家推进到哪一区，哪一区才进入战斗。', 'Gunfire alerts every enemy on the map, so enemies spawn per zone (A / B / C) and only the zone the player reaches joins the fight.') },
      { where: L('VIP 大厅（8:49）', 'VIP hall (8:49)'), who: L('3 名守卫，分别在 z 400 / 600 / 900', '3 guards at z 400 / 600 / 900'),
        role: L('利用高低差：守卫占据楼梯顶和回廊，玩家从下往上推进；战斗结束后同一空间转为综合解谜。', 'Height advantage: guards hold the stair top and gallery and the player pushes upward; afterwards the same space becomes the puzzle.'),
        note: L('原问题：下层守卫因为没有导航 70 秒不动；平台守卫在一条直线上来回。重排后三条路线互不重叠，也不经过玩家进入平台的路线。', 'Before: the lower guard stood still for 70 s (no nav) and the platform guard paced a straight line. Now three non-overlapping loops that avoid the player’s entry route.') },
      { where: L('外甲板长廊（13:17）', 'Outer promenade (13:17)'), who: L('1 个机器人，3 点循环', '1 robot, 3-point loop'),
        role: L('最后一次机器人遭遇，放在撤离前的长直走廊：给出约 9–10 m 的入场缓冲作为反应距离，巡逻纵深约 14 m（该段约 26 m）。', 'The last robot, in a long straight run before extraction: a ~9–10 m entry buffer as reaction distance, a ~14 m patrol depth within a ~26 m section.'),
        note: L('机器人位置由设计者在编辑器中直接指定，巡逻路线围绕该位置补齐。', 'The robot’s spot was chosen by the designer in the editor; the loop was built around it.') }
    ],
    windows: {
      h: L('VIP 大厅：给操作留出安全窗口', 'VIP hall: leaving safe windows for interaction'),
      t: L('守卫站立视距 900 cm（蹲下 1800 cm，为原有行为未改动）。重排巡逻前后，玩家在关键操作点不被看见的时间：', 'Guards see standing players at 900 cm (crouched at 1,800 cm; existing behaviour, unchanged). Time the player stays unseen at key interaction points, before vs after re-routing:'),
      head: [L('位置', 'Spot'), L('修改前', 'Before'), L('修改后', 'After'), L('依据', 'Basis')],
      rows: [
        [L('楼梯控制台', 'Stair console'), '3.7 s', '11.7 s', L('前：计算；后：副本实测', 'Before: calculated; after: measured in copy')],
        [L('激光折叠门前', 'Laser folding door'), L('一直被看见', 'Always seen'), '≈ 10 s', L('同上', 'Same')],
        [L('电控门前', 'Powered door'), L('一直被看见', 'Always seen'), '≈ 18 s', L('计算', 'Calculated')],
        [L('移动楼梯 A 顶端', 'Stair A top'), '5.5 s', L('最长 9.7 s', 'Up to 9.7 s'), L('前：计算；后：副本实测', 'Before: calculated; after: measured in copy')],
        [L('上层混色器', 'Upper mixer'), '3.4 s', '4.2 s', L('计算（改善最小：通道窄，闭环必须经过）', 'Calculated (smallest gain: narrow walkway the loop must pass)')]
      ]
    },
    compare: { ...BA('patrol_map'), cap: L('VIP 大厅巡逻路线修改前 / 后（工程记录图，坐标来自关卡）', 'VIP hall patrols before / after (production record; coordinates from the map)'), src: SRC.doc },
    figs: [
      { img: FG('combat_topdown'), cap: L('甲板战斗区俯视：掩体与 A / B / C 区', 'Deck combat area from above: cover and zones A / B / C'), src: SRC.pie },
      { img: FG('sec_frozen'), cap: L('安保下层：机器人被电击冻结', 'Security lower hall: robot frozen by a shock'), src: SRC.pie },
      { img: FG('robot_patrol_map'), cap: L('外甲板机器人巡逻路线（工程记录图）', 'Outer promenade robot loop (production record)'), src: SRC.doc }
    ]
  },

  /* ---------------- 09 Environment ---------------- */
  environment: {
    title: L('环境叙事与灯光', 'Environmental Storytelling & Lighting'),
    lead: L('白盒里的占位方块被替换为有功能的正空间物体。规则是：原方块不删除、不移动，只关闭显示、保留碰撞——所以遮挡、通道和可站立高度都不变，动线和正负空间关系不被改写。',
      'Placeholder cubes were replaced with functional positive-space objects. The rule: the original cube is never deleted or moved, only hidden with its collision kept, so cover, passages and standable heights stay identical and the flow and positive/negative space are untouched.'),
    method: [
      { h: L('功能 → 事件 → 玩法', 'Function → event → gameplay'), t: L('每个房间按三层写：它平时是做什么的（功能陈设）、发生了什么（事件痕迹）、和玩家的目标有什么关系（玩法关联）。', 'Each room is written in three layers: what it was for (function), what happened (event traces), and how it ties to the player’s goal (gameplay link).') },
      { h: L('不用文字', 'No lettering'), t: L('所有模型只用人形、箭头、停机坪圆环等图形符号，避免玩家靠阅读理解空间。', 'Every model uses pictograms only (figures, arrows, helipad rings), so the space never depends on reading.') },
      { h: L('不抢玩法', 'Never compete with play'), t: L('陈设统一用白 / 灰材质，饱和色只留给可交互机关；避免做出「看起来能用的门」。', 'Set dressing stays white / grey; saturated colour is reserved for interactive devices; nothing should look like a usable door.') }
    ],
    stories: [
      { h: L('贵宾撤离运筹室：撤离进行到一半，人就走了', 'VIP evacuation ops room: evacuation abandoned halfway'),
        t: L('调度台、清单柜、监视器墙、进度板说明这里负责安排登机；拆到一半的监视器、少一份的清单、没运走的资料箱说明走得很急；掉落的纸一路通向瞭望平台，L1 手环放在值守柜上——解释了一级权限为什么在这里。', 'Dispatch desk, manifest cabinet, monitor wall and progress board say this room scheduled boarding; a half-removed monitor, a missing manifest and abandoned crates say they left in a hurry; dropped papers lead to the lookout, and the L1 wristband sits on the duty cabinet, which explains why Level 1 access is here.'),
        cmp: { ...BA('env_ops'), src: SRC.copy } },
      { h: L('厨房：最后一餐做好了，没送出去', 'Kitchen: the last meal was cooked and never served'),
        t: L('满载的餐盘架和备餐岛把厨房变成降压区里可以「阅读」的生活空间，同时保留了原来的通道宽度。', 'Full plate racks and prep islands make the release room a readable piece of ship life, with the original passage widths intact.'),
        cmp: { ...BA('env_kitchen'), src: SRC.copy } },
      { h: L('安保下层：机器人是自己挣脱出来的', 'Security lower hall: the robots broke themselves free'),
        t: L('双工位维护站一个空着、夹具被挣开、线缆扯断；一排移动护栏有两块被撞倒——工作人员试过封锁，没有拦住。', 'One bay of the twin maintenance station is empty, its clamp torn and cables ripped; two barriers of a portable cordon are knocked over: the crew tried to lock it down and failed.'),
        cmp: { ...BA('env_sec_maint'), src: SRC.copy } },
      { h: L('VIP 大厅指挥岛', 'VIP hall command island'),
        t: L('把大厅中央的方块变成撤离指挥岛和无文字看板（船、人数、直升机图示），让「撤离控制中心」这个名字在空间中成立。', 'The central cube becomes an evacuation command island with pictogram boards (ship, headcount, helicopter), so the name “evacuation control hall” is true in the space itself.'),
        cmp: { ...BA('env_vip_island'), src: SRC.copy } },
      { h: L('甲板坍塌的设备舱与救生艇', 'Collapsed deck equipment bay and lifeboats'),
        t: L('外甲板的方块变成坍塌的设备舱和吊在吊艇架上的救生艇，解释事故并呼应撤离主题。', 'Deck cubes become a collapsed equipment bay and davit-hung lifeboats, explaining the accident and echoing the evacuation theme.'),
        cmp: { ...BA('env_deck'), src: SRC.copy } }
    ],
    validation: L('试点验证（运筹室）：可行走空间 22101 个网格点中只有两只资料箱所在角落的 186 点变化，主通道不变；眼睛高度 5 个位置 600 条视线 0 条变化。这是自动化几何检查，不是玩家测试。',
      'Pilot check (ops room): of 22,101 walkable grid points only 186 changed, in the corner holding two crates, with the main passage unchanged; 600 sightlines at eye height from 5 positions, 0 changed. These are scripted geometry checks, not playtests.'),
    light: {
      h: L('灯具同时服务照明、引导、可读性与合理性', 'Fixtures serve light, guidance, readability and plausibility at once'),
      t: L('全关 28 盏灯，全部是自发光灯具 + Lumen，不使用点光源。灯装在门洞之后或转角上方，否则出口会读成黑洞；墙灯亮度超过约 0.25 会出现 Lumen 噪点，需要更亮时加大发光面积。灯具实测显卡开销约 0.01 ms / 帧。',
        'Twenty-eight fixtures level-wide, all emissive + Lumen with no point lights. Lamps sit beyond doorways or above turns, otherwise exits read as black holes; wall lamps above ~0.25 show Lumen grain, so brighter means larger emitters. Measured GPU cost ≈ 0.01 ms per frame.'),
      cmp: { ...BA('light_cabin'), cap: L('出生舱与客舱走廊：统一偏橙的环境光变为中性白，路线与门更容易辨认', 'Spawn cabin and corridor: the orange cast becomes neutral white, so route and doors read clearly'), src: SRC.copy }
    },
    credits: L('资产来源说明：本页模型由 AI 工具辅助制作（Blender 脚本建模、少量 Meshy 生成），并非本人独立手工建模。我负责的是资产功能规划、空间布置、玩法适配、引导设计与实际验证。',
      'Asset credits: the models on this page were made with AI-assisted tools (scripted Blender modelling, some Meshy generation), not hand-modelled by me. My part is functional asset planning, placement, gameplay fit, guidance design and verification.')
  },

  /* ---------------- 10 Iteration ---------------- */
  iteration: {
    title: L('设计迭代与问题解决', 'Design Iteration & Problem Solving'),
    lead: L('每个案例按「问题 → 分析 → 决策 → 实施 → 结果」记录。数字都来自工程记录中的实际检查。',
      'Each case runs Problem → Analysis → Decision → Implementation → Result. Numbers come from checks recorded in the project.'),
    steps: [L('问题', 'Problem'), L('分析', 'Analysis'), L('决策', 'Decision'), L('实施', 'Implementation'), L('结果', 'Result')],
    list: [
      { h: L('轨道系统：从卡顿、单向、悬空到可靠', 'Rail system: from stutter, one-way and floating to dependable'), status: 'accept',
        s: [L('玩家要跳过轨道；破墙车在接缝处卡顿跳位；转盘只能一端进入；轨道与转盘高度不一致、悬空。', 'Players jumped over rails; the machine stuttered at joints; turntables had one entry; heights mismatched and floated.'),
            L('轨道侧面 45° 超过角色 44.765° 的可行走上限；接缝的重叠 / 缝隙导致位置跳变；转盘只匹配「终点接起点」；转盘盘面偏高。', 'Rail sides at 45° exceeded the 44.765° walk limit; joint overlap/gaps caused position jumps; turntables only matched end-to-start; the disc sat too high.'),
            L('先定几何标准，再改逻辑：贴地 +6 cm、行走面 +5 cm、21° 缓坡；按世界坐标自动判断两端连接。', 'Set a geometry standard first, then fix logic: +6 cm rail, +5 cm walk surface, 21° slopes; ends connect by world position automatically.'),
            L('BP_Rail、BP_RailTurntable、BP_WallBreaker、BP_RailLever 四个蓝图；几何由构造脚本统一给出。', 'Four Blueprints (Rail, Turntable, WallBreaker, RailLever); geometry is issued by construction scripts.'),
            L('副本回归检查 151 项中 149 项通过（2 项为门柱碰撞，与轨道无关），正式编辑器复测 8/8，已部署到正式关卡。', '149 of 151 regression checks pass in the copy (2 were a door-post collision, unrelated), 8/8 in the live editor; deployed to the official map.')],
        cmp: { ...BA('rail_turntable4'), cap: L('转盘 4 修改前 / 后', 'Turntable 4 before / after'), src: SRC.copy } },
      { h: L('红色方块门 → 工业升降门', 'Red cube door → industrial lift door'), status: 'accept',
        s: [L('电池谜题的门是一个红色方块：远处看不出它是门，也看不出它「开了」。', 'The battery puzzle door was a red cube: from afar it did not read as a door, nor as opened.'),
            L('问题在可读性而不在玩法：触发、时长、镜头时间都是对的。', 'The problem was readability, not gameplay: trigger, timing and camera timing were right.'),
            L('只升级外观和动画，不改玩法；原 Cube 保留为碰撞体。', 'Upgrade visuals and animation only; keep the original cube as collision.'),
            L('门板、门框、导轨、电机卷筒、钢索、锁舌、状态灯；开启顺序：锁舌收回 → 驱动 → 加速上升 → 减速 → 上锁；红 = 关闭或运动中，绿 = 打开并停稳。', 'Panel, frame, guides, motor drum, cables, lock bolts, status lamp; sequence: bolts retract → drive → accelerate → decelerate → lock; red = closed or moving, green = open and settled.'),
            L('已部署；升降保持 1 秒，改为缓起缓停，读起来更像真实的重型门。', 'Deployed; travel stays at 1 s, now eased so it reads as a heavy industrial door.')],
        fig: { img: FG('safety_door_open_close'), cap: L('改造后：1 号门开启与关闭', 'After: door 1 opening and closing'), src: SRC.pie } },
      { h: L('机关模型与交互可供性', 'Mechanism models and affordance'), status: 'accept',
        s: [L('拉杆、楼梯护栏、破墙车、转盘终端都是简单几何，看不出能否交互、处于什么状态。', 'Levers, stair barrier, WallBreaker and turntable terminal were plain geometry: no read on interactivity or state.'),
            L('玩家需要的是「能不能用」和「现在是什么状态」，而不是更多细节。', 'Players need “can I use it?” and “what state is it in?”, not more detail.'),
            L('只改外观与反馈，不改触发、时序、距离和引用。', 'Visuals and feedback only; no change to triggers, timing, distances or references.'),
            L('拉杆 0.6 秒推动动画与待机 / 中间 / 锁定状态；护栏改为齿轮齿条驱动；转盘终端在真正停止旋转时才变回绿色（去掉了原来固定的 1 秒延迟）。', '0.6 s lever throw with idle / mid / locked states; rack-and-pinion barrier; the terminal turns green only when rotation actually ends (the old fixed 1 s delay was removed).'),
            L('已部署到正式关卡，所有机关的触发与时序保持不变。', 'Deployed to the official map with every trigger and timing unchanged.')],
        cmp: { ...BA('barrier'), cap: L('楼梯护栏：红色条杆 → 机械栅栏', 'Stair barrier: red bars → mechanical gate'), src: SRC.copy },
        cmp2: { ...BA('lever'), cap: L('拉杆 1 同角度对比', 'Lever 1, same angle'), src: SRC.copy } },
      { h: L('激光接收器发光过强', 'Laser receiver glow too strong'), status: 'done',
        s: [L('接收器激活后把周围墙面染色，颜色本身也发白，玩家难以分辨红、黄、白。', 'Active receivers tinted the walls and washed out their own colour; red, yellow and white were hard to tell apart.'),
            L('在本项目的自动曝光下，建议起始值 1.0 仍会冲淡颜色；超过约 0.2 红色发橙；圆盘还参与了 Lumen 间接光。', 'Under this project’s auto exposure even 1.0 washed colours out; above ~0.2 red turned orange; the discs also fed Lumen GI.'),
            L('只改接收器：颜色和亮度分开控制，并让圆盘不参与间接光；激光束与门灯不动。', 'Receiver only: split colour from intensity and remove the discs from GI; beams and door lamps untouched.'),
            L('接收器专用材质，激活 0.06 / 未激活 0.015，作为实例参数可调。', 'Receiver-only material; active 0.06 / inactive 0.015, exposed per instance.'),
            L('正式关卡运行检查 12/12 通过。', '12/12 checks pass in the official map.')],
        fig: { img: FG('laser_receiver_grid'), cap: L('修复前 / 后：七种颜色与「颜色不符」', 'Before / after: seven colours and “wrong colour”'), src: SRC.pie } },
      { h: L('过暗与无主次的区域：有目的的灯光', 'Dark, flat areas: purposeful lighting'), status: 'done',
        s: [L('VIP 大厅亮度均匀无主次；激光室被晚霞染粉；出生舱和走廊偏暗、偏色。', 'VIP hall evenly lit with no hierarchy; laser room tinted pink; spawn cabin and corridors dark and tinted.'),
            L('玩家需要的是主次，而不是整体更亮：自动曝光下平均亮度几乎不变，变的是明暗关系。', 'Players need hierarchy, not more light: average brightness barely changes under auto exposure; the contrast relationship does.'),
            L('先做 VIP 大厅试点，确认风格后分 5 批推进；每盏灯写明用途、目标视线和希望玩家理解的内容。', 'Pilot in the VIP hall, then 5 batches; each fixture documents purpose, target sightline and intended reading.'),
            L('三种 Blender 制作的灯具（大面板、长条灯、地面灯带）+ 一个可复用灯具蓝图。', 'Three Blender-made fixtures (panel, strip, floor band) + one reusable fixture Blueprint.'),
            L('全部批次已确认；我在试点中删去了 2 盏，全关现为 28 盏。', 'All batches approved; I removed 2 from the pilot, leaving 28 level-wide.')],
        cmp: { ...BA('light_vip_platform'), cap: L('安保平台全景：A、B 停靠口灯带与目标门顶光', 'Security platform: dock strips A / B and the goal door top light'), src: SRC.copy } },
      { h: L('移动楼梯：从路线切换到机制综合', 'Moving stair: from route switch to combined mechanic'), status: 'accept',
        s: [L('31 块静态楼梯只能固定连接一个方向，大厅里两个上层区域的关系没有被利用。', 'The 31-piece static stair fixed one connection; the relation between the two upper areas went unused.'),
            L('如果楼梯能在两个位置之间移动，同一个大厅就能产生「到 A 还是到 B」的空间问题，而且只需要已学过的电击射击。', 'If the stair moves between two positions, one hall yields an “A or B?” spatial problem using only the shot the player already knows.'),
            L('用移动楼梯和控制台替换原楼梯，并与激光、破墙车组合成大厅的综合谜题。', 'Replace it with a moving stair + console and combine it with lasers and the WallBreaker.'),
            L('BP_MovingStaircase + BP_StaircaseController，移动距离、时长、方向、起始位置都是实例参数。', 'BP_MovingStaircase + BP_StaircaseController; distance, duration, direction and start position are instance parameters.'),
            L('已放入正式关卡，楼梯可在 A / B 两个位置之间移动，并作为 VIP 大厅综合谜题的一部分。', 'In the official map: the stair moves between A and B and is part of the VIP hall combined puzzle.')],
        cmp: { ...BA('stair_ab'), cap: L('楼梯在 A 位 / B 位（同一机位）', 'Stair at A / at B (same camera)'), src: SRC.copy, labels: [L('A 位', 'At A'), L('B 位', 'At B')] } },
      { h: L('机器人与守卫的位置和巡逻', 'Robot and guard placement & patrols'), status: 'accept',
        s: [L('VIP 下层守卫 70 秒不动；平台守卫直线来回；安保下层机器人没有导航不动、解冻后穿墙。', 'VIP lower guard idle for 70 s; platform guard pacing a line; lower-hall robot idle without nav and clipping walls after thaw.'),
            L('原因在空间数据而非 AI：缺导航范围、巡逻点重叠或共线；机器人解冻后切到导航行走模式，不再理会墙体。', 'Causes were spatial data, not AI: missing nav, overlapping or collinear points; after thaw the robot switched to nav-walking and ignored walls.'),
            L('按空间功能给每个敌人一个职责（看守接口、巡查门、守登记台），路线互不重叠、避开玩家入场路线。', 'Give each enemy a spatial job (guard interfaces, sweep doors, hold the desk); loops never overlap and avoid the player’s entry.'),
            L('新增巡逻点与导航范围；守卫巡逻速度修复为 150；机器人解冻节点改为普通行走（经批准修改蓝图）。', 'New patrol points and nav volumes; guard patrol speed fixed at 150; robot thaw node changed to walking (approved Blueprint edit).'),
            L('三名守卫循环 38 / 27 / 16.5 秒；控制台安全窗口 3.7 → 11.7 秒（副本实测）；安保下层回归 10/10。', 'Loops of 38 / 27 / 16.5 s; console safe window 3.7 → 11.7 s (measured in copy); lower-hall regression 10/10.')],
        cmp: { ...BA('guard_lower'), cap: L('VIP 下层守卫初始位置修改前 / 后', 'VIP lower guard start, before / after'), src: SRC.copy } },
      { h: L('环境资产替换与正负空间', 'Environment replacement vs positive / negative space'), status: 'accept',
        s: [L('白盒中大量红色 / 灰色方块占位，空间不可信，也说不出发生了什么。', 'Many placeholder cubes: the space was not believable and told no story.'),
            L('替换的风险是改变碰撞、遮挡和通道宽度，从而破坏已调好的动线与战斗空间。', 'Replacing them risks changing collision, cover and passage width, breaking tuned flow and combat spaces.'),
            L('原方块只隐藏、保留碰撞；新模型贴合原方块尺寸、本身不带碰撞。', 'Hide originals but keep their collision; new meshes match their bounds and carry no collision.'),
            L('先做运筹室试点定风格，再推进到整关（厨房、客舱、救生艇甲板、VIP 大厅等）。', 'Pilot the ops room for style, then the whole level (kitchen, cabins, lifeboat deck, VIP hall…).'),
            L('试点：可行走网格 186 / 22101 点变化、视线 0 / 600 条变化；整关已放入。', 'Pilot: 186 / 22,101 walkable points and 0 / 600 sightlines changed; whole level placed.')],
        cmp: { ...BA('env_lifeboat'), cap: L('右舷救生艇', 'Starboard lifeboat'), src: SRC.copy } }
    ]
  },

  /* ---------------- 11 Technical ---------------- */
  tech: {
    title: L('技术实现（辅助信息）', 'Technical Implementation (supporting)'),
    lead: L('技术服务于把设计想法变成可玩的结果。下表区分了我负责的部分与工具辅助完成的部分。',
      'Technology serves turning design ideas into something playable. The table separates what I own from what tools helped with.'),
    items: [
      { k: 'Unreal Engine 5.8', t: L('关卡搭建、Lumen 全局光照、导航网格、PIE 测试。', 'Level building, Lumen GI, navigation, PIE testing.') },
      { k: L('Blueprint 可视化脚本', 'Blueprint scripting'), t: L('所有玩法都用 Blueprint 实现，不使用 C++；Timeline 驱动门、拉杆、升降与楼梯。', 'All gameplay in Blueprint, no C++; Timelines drive doors, levers, lifts and the stair.') },
      { k: L('可复用机关', 'Reusable mechanisms'), t: L('破墙车、轨道、转盘、激光发射器 / 混色器 / 接收器、门禁门、升级站、滑索、宝箱、灯具都是可复用蓝图，关键数值作为 Instance Editable 参数（如楼梯 MoveDistance、升降 LiftTravelDistance、接收器亮度）。', 'WallBreaker, rails, turntables, laser emitter / mixer / receiver, access doors, upgrade stations, ziplines, chests and fixtures are reusable Blueprints with Instance Editable parameters (e.g. stair MoveDistance, lift LiftTravelDistance, receiver intensity).') },
      { k: L('接口兼容', 'Interface compatibility'), t: L('接收器通过事件名驱动不同目标（门、电梯、激光升降），同一套激光规则可以接到不同结果上。', 'Receivers drive different targets (doors, elevator, laser lift) by event name, so one laser rule can plug into different outcomes.') },
      { k: L('AI 与导航', 'AI & navigation'), t: L('基于 ProAI 插件的守卫，以及项目中的防弹机器人蓝图；巡逻路线、导航范围按空间功能配置。', 'Guards from the ProAI plugin plus the project’s bulletproof robot Blueprint; patrol routes and nav volumes configured per spatial role.') },
      { k: L('镜头系统', 'Camera system'), t: L('BP_MechanismShot / BP_PairShot 机关镜头；撤离结尾使用 Level Sequence。', 'BP_MechanismShot / BP_PairShot reveal cameras; the extraction ending uses a Level Sequence.') },
      { k: L('Meshy 与 Blender', 'Meshy & Blender'), t: L('部分道具由 Meshy 生成后在 Blender 中整理；灯具、机关外观等由 Blender 脚本建模。', 'Some props generated in Meshy and cleaned up in Blender; fixtures and mechanism shells modelled by Blender scripts.') },
      { k: L('AI 编程助手', 'AI coding assistants'), t: L('在我的规格和审批下，AI 编程助手（Claude Code、Codex）承担了大量蓝图实现、模型脚本、自动化测试与调试工作；每次修改前备份，修改后我在编辑器中验收。', 'Under my specs and approval, AI coding assistants (Claude Code, Codex) carried out much of the Blueprint implementation, modelling scripts, automated tests and debugging; every change was backed up first and accepted by me in the editor.') }
    ],
    ownership: {
      head: [L('部分', 'Area'), L('我负责', 'Mine'), L('工具辅助', 'Tool-assisted')],
      rows: [
        [L('关卡布局、动线、节奏、门禁顺序', 'Layout, flow, pacing, gate order'), L('设计与搭建', 'Design & build'), L('—', '—')],
        [L('机制规则与组合方式', 'Mechanic rules & combinations'), L('设计、规格、验收', 'Design, specs, sign-off'), L('蓝图实现与修复', 'Blueprint implementation & fixes')],
        [L('敌人位置与巡逻职责', 'Enemy placement & patrol roles'), L('指定位置与职责、验收', 'Placement, roles, sign-off'), L('巡逻点布置与回归测试', 'Patrol point setup & regression tests')],
        [L('环境叙事与灯光', 'Environment story & lighting'), L('主题方向、约束、取舍（如删减灯具）', 'Direction, constraints, cuts (e.g. removing lamps)'), L('模型制作、摆放执行、测量', 'Modelling, placement, measurement')],
        [L('测试', 'Testing'), L('设计者自测、录屏', 'Designer playthroughs, capture'), L('自动化 PIE 功能检查', 'Scripted PIE functional checks')]
      ]
    }
  },

  /* ---------------- 12 Reflection ---------------- */
  reflection: {
    title: L('总结与反思', 'Reflection & Future Improvements'),
    achieved: { h: L('实现了什么', 'What works'), items: [
      L('一条完整可通关的撤离线：从封闭舱室到停机坪，终点在开场就可见。', 'A complete, playable extraction line from sealed cabin to helipad, with the goal visible from the start.'),
      L('一个核心动词（电击射击）贯穿开门、战斗与三类机关。', 'One core verb (the electric shot) spans doors, combat and three device types.'),
      L('五套机制都有「教学 → 递进 → 组合」的链，并在 VIP 大厅汇合。', 'Five mechanic sets each follow teach → develop → combine and converge in the VIP hall.'),
      L('早先的分析录屏中 29 条设计意图里，25 条能在画面中看到效果（1 条依据关卡坐标推断）。', 'In the earlier analysis capture, 25 of 29 stated design intents are visible on screen (1 inferred from map coordinates).'),
      L('一条约 15 分钟的作品集视频：连续实机流程配设计解析字幕，前后对比只用实机画面。', 'A 15-minute portfolio video: a continuous playthrough with design-note subtitles, and before/after inserts built only from real footage.')
    ]},
    best: { h: L('最值得展示的决策', 'Decisions worth showing'), items: [
      L('把终点放在船体中央最高处，让同一个地标在全关出现三次。', 'Putting the goal at the highest point amidships so one landmark recurs three times.'),
      L('运用「通路制造」：让玩家用破墙车亲手开辟通路，并用「先看见、后打通」形成两处跨区循环（6:37、12:38）。', 'Path creation: the player opens routes with the WallBreaker, and see-first, breach-later forms two loops across zones (6:37, 12:38).'),
      L('同一个大厅先战斗、后解谜；谜题的终点是获得能力而不是出口。', 'One hall that is first a fight, then a puzzle, ending in a capability rather than an exit.')
    ]},
    learned: { h: L('获得的经验', 'Lessons'), items: [
      L('空间问题常常不是 AI 或逻辑问题：守卫不动、机器卡顿，根源是导航范围和几何标准。', 'Spatial problems are often not logic problems: idle guards and stuttering machines came from nav volumes and geometry standards.'),
      L('引导靠的是主次，不是亮度：降低一条地面灯带，比增加三盏灯更有效。', 'Guidance comes from hierarchy, not brightness: dimming one floor strip did more than adding three lamps.'),
      L('先写下「希望玩家理解什么」，再去摆灯、摆陈设，取舍会更容易。', 'Writing down what the player should understand before placing lights or props makes every cut easier.')
    ]},
    next: { h: L('如果进入商业级开发', 'If this went into production'), items: [
      L('组织外部玩家测试，记录迷路点、首次解题时间与失败次数，用数据替代设计者自测。', 'Run external playtests, logging where players get lost, first-solve times and failures, replacing designer self-tests with data.'),
      L('为每段建立度量标准（通道宽度、掩体高度、视距、跳跃距离）并形成文档。', 'Document metrics per section (corridor width, cover height, sight range, jump distance).'),
      L('作品集视频目前在编辑器内录制；下一步在打包版本中重录，并补充每个案例的分段短片。', 'The portfolio video is captured in the editor; next, re-record it in a packaged build and add per-case clips.'),
      L('性能预算与打包版本测试。', 'Performance budgets and packaged-build testing.')
    ]}
  }
};
})();
