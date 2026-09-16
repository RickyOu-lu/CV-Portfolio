/* =============================================================
   作品数据（首页与完整作品集页共用，改这里即可全站生效）
   -------------------------------------------------------------
   no      项目编号
   zh / en 中英文标题
   tags    标签
   pages   该项目在本作品集中的页码范围 [起, 止]（1-based）
   cover   封面所在页
   summary 一句话简介
   facts   案例元信息 [标签, 值]
   ============================================================= */

const PF_PROJECTS = [
  {
    no: '01',
    zh: '面向女性的车载智能交互设计',
    short: '车载 HMI',
    en: 'Vehicle-mounted intelligent interaction design for female',
    tags: ['HMI design', '用户研究', '车载交互'],
    pages: [2, 8],
    cover: 2,
    summary:
      '把 AI 与多通道界面整合进一套情绪化的智能驾驶系统，从女性驾驶者的真实使用场景出发，重新设计中央控制屏的交互体验。',
    facts: [
      ['类型', '个人项目'],
      ['方向', '车载 HMI'],
      ['职责', '用户研究 · 交互设计 · 视觉表达']
    ]
  },
  {
    no: '02',
    zh: '千年瑶寨 · 少数民族乡村振兴',
    short: '千年瑶寨',
    en: 'Millennium Yao Village — revitalization of ethnic minority villages',
    tags: ['Interaction design', 'Web design', '文化研究'],
    pages: [9, 15],
    cover: 9,
    summary:
      '以连南千年瑶寨的田野调查与访谈为起点，从瑶绣八角星形花中提炼出「疗愈」主题，把品牌识别一路延伸到可参与、可带走的体验生态。',
    facts: [
      ['类型', '个人项目'],
      ['方向', '乡村文旅品牌'],
      ['职责', '田野调查 · 品牌系统 · 交互设计']
    ]
  },
  {
    no: '03',
    zh: '凤凰衔方 · 本草香佩',
    short: '凤凰衔方',
    en: 'Phoenix Bearing Prescriptions — Hunan Museum cultural & creative design',
    tags: ['文创设计', '品牌设计', '交互装置'],
    pages: [16, 19],
    cover: 16,
    summary:
      '从湖南博物院的楚文化与马王堆养生文化出发，用凤凰元素重构「轻养生」文创产品线，并补上线下互动与场景化体验的一环。',
    facts: [
      ['类型', '个人项目'],
      ['方向', '博物馆文创'],
      ['职责', '品牌设计 · 包装设计 · 交互装置']
    ]
  },
  {
    no: '04',
    zh: 'ADiGO SOUND 智能音效系统动效设计',
    short: 'ADiGO SOUND',
    en: 'GAC ADiGO SOUND — original sound system motion design',
    tags: ['HMI design', '动效设计', '智能座舱'],
    pages: [20, 21],
    cover: 20,
    summary:
      '广汽研究院与星河智联联合打造的智能音效系统，构建全场景的声音交互生态；负责座舱环境律动空间的动效与交互界面设计。',
    facts: [
      ['类型', '实习项目'],
      ['时间', '2022.01'],
      ['合作', '广汽研究院 × 星河智联'],
      ['职责', '动效设计 · 界面交互']
    ]
  },
  {
    no: '05',
    zh: '爱奇艺车载视频模块界面设计',
    short: '爱奇艺车载视频',
    en: 'iQIYI in-vehicle video module interface design for A8E cockpit',
    tags: ['HMI design', '界面设计', '爱奇艺合作'],
    pages: [22, 24],
    cover: 23,
    summary:
      '为 A8E 智能座舱设计爱奇艺视频模块：搜索、媒体库、全屏操作引导到夜间模式，把影音资源与账号同步整合进座舱娱乐生态。',
    facts: [
      ['类型', '实习项目'],
      ['时间', '2022.07 – 08'],
      ['合作', '爱奇艺 × 星河智联'],
      ['职责', '界面设计 · 交互流程']
    ]
  }
];

const PF_TOTAL = 25;
const PF_COVER_PAGE = 1;
const PF_THANKS_PAGE = 25;
const PF_BASE = 'assets/portfolio/';

const pad2 = (n) => String(n).padStart(2, '0');
const pageSrc = (n, size = 'thumb') => `${PF_BASE}${size}/page-${pad2(n)}.webp`;

/* 某一页属于哪个项目 */
function projectOfPage(n) {
  const hit = PF_PROJECTS.find((p) => n >= p.pages[0] && n <= p.pages[1]);
  if (hit) return hit;
  if (n === PF_COVER_PAGE) return { no: '00', zh: '封面', en: 'Cover' };
  if (n === PF_THANKS_PAGE) return { no: '06', zh: '感谢观看', en: 'Thanks for watching' };
  return null;
}
