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

  /* Full Playthrough video
   * type: 'none' | 'file' | 'youtube' | 'bilibili'
   *   file      src = 'assets/video/playthrough.mp4' (H.264 MP4 recommended; place the file in assets/video/)
   *   youtube   src = video ID, e.g. 'dQw4w9WgXcQ'
   *   bilibili  src = BV ID, e.g. 'BV1xx411c7mD'
   * YouTube is unreachable in mainland China: Bilibili is recommended for the Chinese version, and can be set separately via srcZh.
   */
  video: {
    type: 'file',
    src: 'assets/video/walkthrough_cn.mp4',   // 1080p web encode of Portfolio_Video/Cruise_Level_Design_Walkthrough_CN.mp4
    typeZh: 'bilibili',   // Chinese page plays the Bilibili copy
    srcZh: 'BV1x4UkzvETH',   // Bilibili BV ID; leave empty to make the Chinese page use the self-hosted video below
    // English page keeps the self-hosted video (it has English CC subtitles); on GitHub Pages it streams the HLS segments
    hls: 'assets/video/hls/index.m3u8',   // fallback when the mp4 is not deployed (hosts with a per-file size limit): HLS segments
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
  lastUpdated: '2026-12-22'
};
