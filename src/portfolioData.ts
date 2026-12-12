export type Bilingual = { zh: string; en: string };

export const education = [
  {
    period: '2019 — 2023',
    school: { zh: '广州南方学院', en: 'Nanfang College, Guangzhou' },
    degree: { zh: '数字媒体技术 · 工学学士', en: 'Bachelor of Engineering in Digital Media Technology' },
    detail: { zh: '围绕数字媒体、交互设计与视觉表达建立跨学科设计基础。', en: 'Built a cross-disciplinary foundation in digital media, interaction design and visual communication.' },
    note: { zh: '学习重点：数字内容、界面体验与视觉叙事。', en: 'Focus: digital content, interface experience and visual storytelling.' },
    image: 'photography/photo-03.png',
  },
  {
    period: '2026 — 2027 · Expected',
    school: { zh: '香港岭南大学', en: 'Lingnan University, Hong Kong' },
    degree: { zh: '艺术、科技与商业理学硕士在读', en: 'MSc in Arts, Technology and Business' },
    detail: { zh: '在艺术、科技、商业与人的交叉领域继续探索体验设计。', en: 'Exploring experience design at the intersection of art, technology, business and people.' },
    note: { zh: '关注跨学科研究、用户体验与创意实践。', en: 'Focus: interdisciplinary research, user experience and creative practice.' },
    image: 'photography/photo-04.png',
  },
];

export const skills = [
  { title: { zh: '视觉传达与品牌设计', en: 'Visual Communication & Branding' }, detail: { zh: '品牌识别、包装设计、信息设计与视觉叙事。', en: 'Brand identity, packaging, information design and visual storytelling.' }, icon: '▱' },
  { title: { zh: '用户体验与交互设计', en: 'User Experience & Interaction' }, detail: { zh: '用户研究、需求梳理、HMI 设计与交互流程优化。', en: 'User research, requirements mapping, HMI design and interaction-flow optimisation.' }, icon: '⌁' },
  { title: { zh: '动态与数字媒体', en: 'Motion & Digital Media' }, detail: { zh: '车载动效、音乐可视化、数字内容与创意表达。', en: 'In-car motion, music visualisation, digital content and creative expression.' }, icon: '▷' },
  { title: { zh: '内容与体验运营', en: 'Content & Experience Operations' }, detail: { zh: '从内容策划到视觉落地，持续优化信息传达与使用体验。', en: 'From content planning to visual delivery, improving clarity and experience across touchpoints.' }, icon: '▥' },
  { title: { zh: '研究、整理与协作', en: 'Research, Organisation & Collaboration' }, detail: { zh: '田野调查、访谈整理、设计流程推进与跨团队协作。', en: 'Fieldwork, interview synthesis, design-process coordination and cross-team collaboration.' }, icon: '♧' },
];

export const honors = [
  {
    period: '待补充 · To be updated',
    title: { zh: '荣誉与奖项', en: 'Honors & Achievements' },
    detail: { zh: '奖项名称、时间与证书图片将根据简历最终核对后补充。', en: 'Award names, dates and certificate images will be added after final résumé verification.' },
    image: 'photography/photo-05.png',
  },
];

type ExperienceEntry = {
  period: string;
  title: Bilingual;
  company: Bilingual;
  details: Bilingual[];
  accent: 'mountain' | 'folder' | 'engagement' | 'deliverables' | 'car';
};

export const experience: ExperienceEntry[] = [
  {
    period: '2026.05 – 08',
    title: { en: 'Content Operations', zh: '内容运营' },
    company: { en: 'Hangzhou Zhixing Outdoor Sports Planning Co., Ltd.', zh: '杭州智行户外运动策划有限公司' },
    details: [
      { en: 'Sourced visual materials and designed graphics for product needs, supporting the Zhilu Roadbook account on RED.', zh: '根据产品需求搜集视觉素材、设计图文内容，支持小红书「知路路书」账号的内容运营。' },
    ],
    accent: 'mountain',
  },
  {
    period: '2024.06 – 2026.03',
    title: { en: 'Data Management Operations', zh: '数据管理运营' },
    company: { en: 'Yibo Garment Factory, Boluo County, Guangdong', zh: '广东博罗 Yibo Garment Factory' },
    details: [
      { en: 'Standardised digital records for customer and order data to improve organisation and operational efficiency.', zh: '建立标准化数字记录体系，管理客户及订单数据，提升信息组织与运营效率。' },
      { en: 'Used digital tools to process bulk orders and size data for accurate warehouse allocation.', zh: '利用数字工具处理批量订单与尺码数据，支持仓储分配的准确性。' },
    ],
    accent: 'folder',
  },
  {
    period: '2024.02 – 06',
    title: { en: 'New Media Operations Intern', zh: '新媒体运营实习' },
    company: { en: 'Huizhou Shengshi Blue Whale Culture Media Co., Ltd.', zh: '惠州盛世蓝鲸文化传媒有限公司' },
    details: [
      { en: 'Tracked social media trends and shared weekly reports to inform content and engagement strategy.', zh: '跟踪社交媒体趋势，整理分析报告并在周会汇报，提供内容创作与运营策略参考。' },
      { en: 'Managed a social account and used audience data to improve content formats and visuals, increasing engagement by 21% year on year.', zh: '运营一个社媒账号，分析用户行为数据，优化内容形式与视觉设计，粉丝互动度同比提升 21%。' },
    ],
    accent: 'engagement',
  },
  {
    period: '2023.07 – 12',
    title: { en: 'Design Assistant', zh: '设计助理' },
    company: { en: 'Shenzhen Painting Nest Villa Design and Research Institute', zh: '深圳画巢别墅设计研究院' },
    details: [
      { en: 'Created five brochures for architectural projects covering villas, interior and exterior design, and landscaping.', zh: '制作 5 份建筑设计项目宣传册，涵盖别墅设计、室内外装饰与景观设计。' },
      { en: 'Helped the lead designer refine the structure and visual presentation of six client proposals.', zh: '协助主创设计师完成 6 份客户提案 PPT，优化内容结构与视觉表达。' },
    ],
    accent: 'deliverables',
  },
  {
    period: '2022.07 – 11',
    title: { en: 'Visual Designer Assistant', zh: '视觉设计助理' },
    company: { en: 'SYNCORE AUTOTECH Co., Ltd.', zh: 'SYNCORE AUTOTECH Co., Ltd.' },
    details: [
      { en: 'Contributed preliminary user research and visual concepts for the A8E iQIYI in-car HMI.', zh: '参与 A8E 爱奇艺车载屏幕 HMI 设计的前期用户研究与视觉方案输出。' },
      { en: 'Built ADiGO SOUND music visualisations in After Effects and delivered the assets to the development team.', zh: '使用 AE 制作 ADiGO SOUND 项目的动态音乐可视化并交付开发团队。' },
      { en: 'Coordinated visual effects with R&D, supplied interaction assets and recorded issues found during vehicle testing.', zh: '与研发部门沟通视觉效果，提供交互所需素材，并记录测试问题以推动修复。' },
    ],
    accent: 'car',
  },
];

export const tools = ['Photoshop', 'Illustrator', 'InDesign', 'After Effects', 'Sketch', 'Cinema 4D'];
