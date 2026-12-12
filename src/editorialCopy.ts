export const aboutCopy = {
  en: {
    title:'Hi, I’m Ricky.', role:'Creative Designer & Explorer',
    bio:[
      'With a background in Digital Media Technology, I am currently pursuing a master’s degree in Arts, Technology and Business at Lingnan University, Hong Kong.',
      'I am interested in the intersection of art, design, technology and human experience. I enjoy turning creative ideas into meaningful experiences, with a focus on user experience, visual communication and content operations.',
    ],
    quote:'Design with empathy. Explore with curiosity.',
    traits:['Empathetic','Curious','Optimistic'],
    traitNotes:['Understanding people','Exploring perspectives','Seeing possibilities'],
    focus:'My Focus', focuses:[['Creative Content','Content and communication'],['Art & Technology','Art and technology in practice'],['Product Management','Product thinking and experience design']],
    education:'Education', educationIntro:'A journey of learning and exploration.',
    schools:[['2019–2023','Nanfang College, Guangzhou','Bachelor of Engineering in Digital Media Technology'],['2026–2027 · Expected','Lingnan University, Hong Kong','MSc in Arts, Technology and Business']],
    campus:'Campus photograph pending',
    skills:'Skills', skillsIntro:'A multidisciplinary background that bridges design, technology and user experience.',
    capabilities:'My Creative Capabilities.',
    skillRows:[['Visual Communication','Branding, editorial design, information design and visual storytelling.'],['User Experience & Interaction','User research, HMI design, interaction design and experience optimisation.'],['Motion & Digital Media','Motion design, music visualisation and creative digital expression.'],['Content & Operations','Content planning, social media operations and user data analysis.'],['Data Management & Collaboration','Information organisation, process optimisation and cross-team collaboration.']],
    tools:'Design Tools', honors:'Honors & Achievements', honorsIntro:'Recognition along my creative journey.',
    certificate:'Certificate placeholder', portrait:'Portrait of Ricky',
  },
  zh: {
    title:'你好，我是 Ricky。', role:'创意设计师与探索者',
    bio:[
      '我拥有数字媒体技术专业背景，目前在香港岭南大学攻读艺术、科技与商业理学硕士课程。',
      '我关注艺术、设计、科技与人之间的关系，重视用户体验、视觉传达与内容运营，希望把创意转化为有意义的体验。',
    ],
    quote:'以共情理解用户，以好奇探索世界。',
    traits:['感性与共情','好奇与探索','积极与乐观'],
    traitNotes:['理解他人','探索不同视角','发现更多可能'],
    focus:'我的方向', focuses:[['创意内容','创意内容与传播'],['艺术科技','艺术与技术融合'],['产品管理','产品思维与体验设计']],
    education:'教育经历', educationIntro:'一段学习与探索的旅程。',
    schools:[['2019–2023','广州南方学院','数字媒体技术 · 工学学士'],['2026–2027 · 预计','香港岭南大学','艺术、科技与商业理学硕士']],
    campus:'校园照片待补充',
    skills:'专业能力', skillsIntro:'在设计、科技与用户体验之间展开跨学科探索。',
    capabilities:'我的创意能力',
    skillRows:[['视觉传达','品牌视觉、平面设计、信息设计与视觉叙事。'],['用户体验与交互','用户研究、HMI 设计、交互设计与体验优化。'],['动态与数字媒体','动态设计、音乐可视化和创意数字表达。'],['内容与运营','内容策划、社交媒体运营与用户数据分析。'],['数据管理与协作','信息整理、流程优化和跨团队协作。']],
    tools:'设计工具', honors:'荣誉与成就', honorsIntro:'创作旅程中的肯定。',
    certificate:'证书占位', portrait:'Ricky 的个人照片',
  },
};
export const toolNames = [['Ps','Photoshop'],['Ai','Illustrator'],['Id','InDesign'],['Ae','After Effects'],['◇','Sketch'],['◉','Cinema 4D']];
import { asset } from './content';

export const journalPhotos = [
  ['02', 'Bench by the water', '海边长椅'], ['01', 'Fountain and rainbow', '喷泉和彩虹'],
  ['03', 'Stairway beneath trees', '树影下的楼梯'], ['04', 'Bicycle by the coast', '海岸边的单车'],
  ['05', 'Sunlight on glass buildings', '玻璃建筑上的阳光'], ['06', 'Sunlight on glass buildings', '玻璃建筑上的阳光'],
].map(([id, en, zh]) => ({ src: asset(`photography/photo-${id}.png`), label: { en, zh } }));
export const journalCopy = {
  en: {home:'Home',about:'About',works:'Works',journal:'Journal',contact:'Contact',title:'Through\nMy Lens.',topics:'Travel / Photography / Daily Notes',summary:'A space to collect moments, explore new places, and discover different perspectives.',explore:'Explore the Journal',camera:'Journal Camera',cameraCopy:'Capture. Collect. Print. Keep.',print:'Print',collect:'Collect',collected:'Collected',printTitle:'Print My Journey.',printCopy:'Turn moments into something tangible.',reprint:'Print Again',save:'Save Strip',back:'Back to camera',close:'Close',previous:'Previous photo',next:'Next photo',error:'The strip could not be saved.'},
  zh: {home:'首页',about:'关于',works:'作品',journal:'摄影手记',contact:'联系',title:'透过\n我的镜头。',topics:'旅行 / 摄影 / 日常手记',summary:'收集日常片段，探索新的地方，也发现不同的视角。',explore:'探索摄影手记',camera:'手记相机',cameraCopy:'拍下、收藏、打印，留住每个片段。',print:'打印',collect:'收藏',collected:'已收藏',printTitle:'打印我的旅程。',printCopy:'把旅途片段变成可以握在手里的照片。',reprint:'再打印一次',save:'保存照片条',back:'返回相机',close:'关闭',previous:'上一张照片',next:'下一张照片',error:'照片条暂时无法保存。'},
};

export const awardEntries = [
  ['08/2023 – 09/2023', 'SGADC', 'SGADC Singapore Art Design Competition', 'SGADC 新加坡艺术设计大赛', 'Silver Award & Bronze Award', '银奖及铜奖'],
  ['05/2022 – 05/2023', 'ICDA', 'ICDA International Contemporary Youth Art Design Competition', 'ICDA 国际当代青年艺术设计大赛', 'Outstanding Award × 2', '优秀奖 × 2'],
  ['03/2022', 'HK', 'Fourth Hong Kong Contemporary Design Awards', '第四届香港当代设计奖', 'Bronze Award', '铜奖'],
  ['04/2021', 'PIFR', 'Third PIFR in Guangdong Colleges and Universities Competition', '第三届广东高校 PIFR 竞赛', 'Outstanding Award for Poster Design', '海报设计优秀奖'],
  ['2020/2021 – 2021/2022', 'EXCELLENT STUDENT', 'School-level Excellent Student', '校级优秀学生', 'Third Prize × 2', '三等奖 × 2'],
];
