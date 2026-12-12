import projects from './projects.json';

const assets = import.meta.glob<string>('../assets/**/*.{png,jpg,jpeg,webp,pdf,mp4,txt}', {
  eager: true, query: '?url', import: 'default',
});
export const asset = (path: string) => assets[`../assets/${path}`];
export const prop = (name: string) => asset(`desk-objects/${name}.png`);
export const page = (number: number, size = 'thumb') =>
  asset(`portfolio/${size}/page-${String(number).padStart(2, '0')}.webp`);
export const profile = asset('photography/portrait.png');
export const resume = asset('photography/resume.pdf');
export const photos = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1, src: asset(`photography/photo-0${i + 1}.png`),
  printKey: i === 5 ? 5 : i + 1,
  place: { zh: '', en: '' }, story: { zh: '', en: '' },
}));
export const filters = [
  { zh: '全部', en: 'All Projects' }, { zh: '交互体验', en: 'HMI & UX' },
  { zh: '视觉传播', en: 'Visual Communication' }, { zh: '创意内容', en: 'Creative Content' },
  { zh: '艺术科技', en: 'Art & Technology' },
];
const summaries = [
  'A women-centred in-vehicle interface combining emotional interaction, AI and multiple channels of input.',
  'Fieldwork and interviews in Liannan inform a visitor experience and brand identity based on Yao embroidery.',
  'A museum cultural product concept drawing on Chu culture and Mawangdui wellness practices, with packaging and an interactive installation.',
  'Motion and interface design for the ambient rhythm experience in the ADiGO SOUND in-car audio system.',
  'Interface and interaction design for an in-car video module, covering search, media library, fullscreen and night mode.',
];
const shortTitles = ['Women-centred Cockpit HMI', 'Millennium Yao Village', 'Phoenix Bearing Prescriptions', 'ADiGO SOUND', 'iQIYI In-car Video'];
const options = [[1, 4], [2, 3], [2, 3, 4], [1, 4], [1, 3]];
export const cases = projects.map((p, i) => ({
  ...p, label: { zh: ['女性智能座舱 HMI', '千年瑶寨', '凤鸟衔方', 'ADiGO SOUND', '爱奇艺车载视频'][i], en: shortTitles[i] },
  intro: { zh: p.summary, en: summaries[i] }, categories: options[i],
  video: asset(`portfolio/case-${p.no}.mp4`),
}));
export const contacts = [
  { label: { zh: '邮箱', en: 'Email' }, value: 'ouruiqirich666@outlook.com', href: 'mailto:ouruiqirich666@outlook.com' },
  { label: { zh: '中国内地', en: 'Chinese Mainland' }, value: '+86 18218829101', href: 'tel:+8618218829101' },
  { label: { zh: '中国香港', en: 'Hong Kong' }, value: '+852 84916630', href: 'tel:+85284916630' },
];
