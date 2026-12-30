/* ============================================================
 * Frequently updated settings — edit this file only.
 * Text is in content/content.js; images are in assets/img/.
 * ============================================================ */
window.SITE_CONFIG = {
  // Official project name: edit here once it is decided. The page title follows it.
  projectName: { zh: 'Cruise Ship Evacuation', en: 'Cruise Ship Evacuation' },
  projectNameNote: { zh: '', en: '' },   // optional tag after the title (e.g. 暂定名); empty = hidden

  author: {
    name: { zh: '刘曜铭', en: 'Yaoming Liu' },
    line: { zh: '犹他大学 Games 专业 · 本科三年级 · 关卡策划方向', en: 'Games (BS), University of Utah · Junior · Level Design' }
  },

  // Contact details: entries left empty are hidden automatically.
  contact: {
    email: 'lym20051111@gmail.com',
    linkedin: '',     // full URL
    resume: '',       // e.g. 'assets/resume.pdf'
    artstation: '',
    github: ''
  },

  /* Full playthrough video. Two sources, switchable under the player:
   *   hls    the 1080p copy on this site (default). Segments live in _artifact/hls3 and are copied by tools/build_deploy.py
   *   src    local single-file copy, only used when the segments are missing (local preview)
   *   bili   Bilibili BV ID: the backup source, used automatically when the site copy does not load
   */
  video: {
    hls: 'assets/video/hls/index.m3u8',
    src: 'assets/video/walkthrough_cn.mp4',
    bili: 'BV1x4UkzvETH',
    subtitlesEn: 'assets/video/walkthrough_en.vtt?v=3',   // English subtitles (CC); Chinese ones are burned in
    poster: 'assets/img/vf/poster.jpg',
    // Chapter timestamps (seconds) = the chapter titles shown top-right in the video
    chapters: [
      { t: 0,   zh: '一个动作，安全地教', en: 'One Verb, Taught Safely' },
      { t: 37,  zh: '先给终点', en: 'Show the Goal First' },
      { t: 54,  zh: '同一扇门，不同状态', en: 'Same Door, New State' },
      { t: 123, zh: '先讲规则，再给压力', en: 'Rules Before Pressure' },
      { t: 166, zh: '通路由玩家开辟', en: 'The Player Makes the Path' },
      { t: 199, zh: '压力释放', en: 'Room to Breathe' },
      { t: 208, zh: '埋下期待，而非阻挡', en: 'A Promise, Not an Obstacle' },
      { t: 283, zh: '分步学习规则', en: 'Learn the Rule in Small Steps' },
      { t: 336, zh: '旧工具，新变量', en: 'Old Tool, New Variable' },
      { t: 392, zh: '兑现期待 · 第一个循环', en: 'Paying Off the Promise' },
      { t: 448, zh: '同一规则，不同答案', en: 'Same Rule, New Answer' },
      { t: 466, zh: '高压下的地标', en: 'Landmark Under Pressure' },
      { t: 532, zh: '同一空间，两种用法', en: 'One Space, Two Readings' },
      { t: 563, zh: '综合考核', en: 'The Combination Exam' },
      { t: 758, zh: '闭合循环', en: 'Closing the Loops' },
      { t: 791, zh: '节奏放缓', en: 'Release' },
      { t: 849, zh: '抵达终点', en: 'Arrival' }
    ]
  },

  // Project status: describes the actual state; edit when it changes.
  status: {
    zh: '可完整通关的白盒版本，持续迭代中',
    en: 'Playable end-to-end whitebox, in active iteration'
  },
  year: '2026',
  lastUpdated: '2026-12-29'
};
