import { StrictMode, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { asset, cases, filters, page, photos, prop } from './content';
import { AboutPage } from './AboutPage';
import { JournalPage } from './JournalPage';
import { HomePencil } from './HomePencil';
import { HomeStoryTrail } from './HomeStoryTrail';
import { ContactPage } from './ContactPage';
import { BotanicalSprig, InkFlourish } from './BotanicalSprig';
import { useWords } from './i18n';
import { DragPiece, LineScene, reducedMotion } from './motion';
import './studio.css';
import './editorial.css';
import './scenes.css';

type Photo = (typeof photos)[number];
type Preview = { src: string; alt: string };
const navigation = ['home', 'about', 'works', 'journal', 'contact'] as const;
const routeFor = (name: typeof navigation[number]) => name === 'home' ? '/' : `/${name}`;

function Artwork({ name, className, eager = false }: { name: string; className?: string; eager?: boolean }) {
  return <img className={className} src={prop(name)} alt="" draggable={false} loading={eager ? 'eager' : 'lazy'} />;
}
function SwatchCard({ tone, label }: { tone: 'rose' | 'lilac' | 'sand'; label: string }) {
  const [jiggling, setJiggling] = useState(false);
  return <button type="button" className={`swatch-card swatch-${tone} ${jiggling ? 'is-jiggling' : ''}`}
    onClick={() => setJiggling(true)} onAnimationEnd={() => setJiggling(false)} aria-label={label}>
    <span>{label}</span>
  </button>;
}
function PhotoFrame({ src, label }: { src?: string; label: string }) {
  return src ? <img src={src} alt={label} loading="lazy" draggable={false} /> : <span className="photo-placeholder">{label}</span>;
}
function Lightbox({ preview, onClose }: { preview: Preview; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { t } = useWords();
  useEffect(() => { dialog.current?.showModal(); }, []);
  return <dialog className="lightbox" ref={dialog} onCancel={(event) => { event.preventDefault(); onClose(); }}
    onClick={(event) => { if (event.currentTarget === event.target) onClose(); }}>
    <button className="pill close" onClick={onClose} autoFocus>{t('close')}</button>
    <img src={preview.src} alt={preview.alt} />
  </dialog>;
}
function Shell({ children }: { children: ReactNode }) {
  const { t, lang, flip } = useWords();
  const location = useLocation();
  const aboutAnchor = location.pathname === '/about' && ['#home-experience', '#home-education'].includes(location.hash) ? location.hash.slice(1) : undefined;
  const anchorLanguage = aboutAnchor ? lang : undefined;
  const [homeSection, setHomeSection] = useState<(typeof navigation)[number]>('home');
  const [intro, setIntro] = useState(() => !sessionStorage.getItem('ricky-intro') && !reducedMotion());
  useEffect(() => {
    if (!intro) return;
    sessionStorage.setItem('ricky-intro', '1');
    const timer = window.setTimeout(() => setIntro(false), 2700);
    return () => window.clearTimeout(timer);
  }, [intro]);
  useEffect(() => {
    if (aboutAnchor) {
      document.getElementById(aboutAnchor)?.scrollIntoView({ behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location.pathname, aboutAnchor, anchorLanguage]);
  useEffect(() => { document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN'; }, [lang]);
  useEffect(() => {
    if (location.pathname !== '/') {
      setHomeSection('home');
      return;
    }
    const updateHomeSection = () => {
      const chapters = [['contact', 'home-contact'], ['journal', 'home-journal'], ['works', 'home-selected-works'], ['about', 'home-resume']] as const;
      const current = chapters.find(([, id]) => {
        const chapter = document.getElementById(id);
        return chapter && chapter.getBoundingClientRect().top <= window.innerHeight * .45;
      });
      setHomeSection(current?.[0] ?? 'home');
    };
    updateHomeSection();
    window.addEventListener('scroll', updateHomeSection, { passive: true });
    window.addEventListener('resize', updateHomeSection);
    return () => {
      window.removeEventListener('scroll', updateHomeSection);
      window.removeEventListener('resize', updateHomeSection);
    };
  }, [location.pathname]);
  return <>
    <svg className="studio-filters" width="0" height="0" aria-hidden="true">
      <filter id="studio-ink" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0 0 0 0 .34  0 0 0 0 .15  0 0 0 0 .32  -.68 -1.52 -.20 0 2.05" />
      </filter>
    </svg>
    <header className="topbar">
      <Link to="/" className="wordmark">Ricky Studio</Link>
      <nav aria-label={lang === 'zh' ? '主导航' : 'Main navigation'}>
        {navigation.map((name) => {
          const target = routeFor(name);
          const active = location.pathname === '/'
            ? homeSection === name
            : location.pathname === target || (name === 'works' && /^\/(selected|projects)(\/|$)/.test(location.pathname));
          return <Link key={name} to={target} className={active ? 'active' : undefined}
            aria-current={active ? (location.pathname === target ? 'page' : 'location') : undefined}
            onClick={() => {
              if (name === 'home' && location.pathname === '/' && !location.search) {
                window.scrollTo({ top: 0, behavior: reducedMotion() ? 'instant' : 'smooth' });
              }
            }}>{t(name)}</Link>;
        })}
      </nav>
      <button className="pill language" onClick={flip} aria-label={lang === 'zh' ? 'Switch to English' : '切换到中文'}>EN / 中文</button>
    </header>
    {children}
    <footer className="site-end"><Link to="/">Ricky Studio</Link><span>Follow the Line</span></footer>
    {intro && <div className="opening">
      <div className="opening-lockup"><span>Ricky Studio</span>
        <svg viewBox="0 0 360 48" aria-hidden="true"><path d="M5 30Q85 4 168 24T350 11" /></svg>
        <p>Every idea starts with a line.</p>
      </div>
      <button className="pill" onClick={() => setIntro(false)}>{t('skip')}</button>
    </div>}
  </>;
}

function ChapterHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return <div className="chapter-heading">
    <span>{eyebrow}</span>
    <h2>{title}</h2>
    {intro && <p>{intro}</p>}
  </div>;
}

function HomeWorksSection() {
  const { word, lang } = useWords();
  return <section id="home-selected-works" className="home-chapter selected-chapter">
    <div className="line-scene line-selected">
      <ChapterHeading eyebrow={word('作品', 'SELECTED WORKS')} title={word('精选作品', 'Selected Works.')} intro={word('把想法转化为有意义的体验。', 'Ideas turned into meaningful experiences.')} />
      <div className="selected-list">{cases.slice(0, 3).map((project) => <article className="selected-item" data-line-node key={project.no}><img src={page(project.cover, 'full')} alt="" loading="lazy" /><div><span>{project.no} · {project.label[lang]}</span><p>{project.intro[lang]}</p><Link className="pill" to={`/projects/${project.no}`}>{word('查看项目', 'View Project')}</Link></div></article>)}</div>
    </div>
  </section>;
}

function Home() {
  const { word } = useWords();
  const location = useLocation();
  const [receipt, setReceipt] = useState<{ photo: Photo; key: number }>({ photo: photos[0], key: 0 });
  const [preview, setPreview] = useState<Preview>();
  const stage = useRef<HTMLDivElement>(null);
  const pencilButton = useRef<HTMLButtonElement>(null);
  const resumeSection = useRef<HTMLElement>(null);
  const [drawing, setDrawing] = useState(false);
  const [storyChapter, setStoryChapter] = useState<HTMLElement | null>(null);
  const [pencilRun, setPencilRun] = useState(0);
  const onPencilArrival = useCallback(() => setDrawing(false), []);
  useEffect(() => {
    const section = new URLSearchParams(location.search).get('section');
    if (!section) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const target = document.getElementById(section === 'about' ? 'home-resume' : 'home-contact');
    if (target) window.setTimeout(() => target.scrollIntoView({
      behavior: section === 'contact' || reducedMotion() ? 'instant' : 'smooth',
    }), 40);
  }, [location.search]);

  const followPencil = () => {
    if (drawing) return;
    setDrawing(true);
    setPencilRun((run) => run + 1);
  };

  const deck = photos.filter((photo, index) => photo.src && photos.findIndex((item) => item.printKey === photo.printKey) === index);
  const print = () => setReceipt((last) => {
    const choices = deck.filter((photo) => photo.id !== last?.photo.id);
    const options = choices.length ? choices : deck;
    return { photo: options[Math.floor(Math.random() * options.length)] ?? photos[0], key: (last?.key ?? 0) + 1 };
  });
  return <main className="home-page">
    <div className="home-stage paper-stage" ref={stage}>
        <div className="desk-left" aria-label={word('工作台物件', 'Studio desk objects')}>
          <figure className="polaroid desk-photo-shadow" aria-hidden="true"><img src={asset('desk-objects/reference/home-sunset-print.jpg')} alt="" loading="lazy" /></figure>
          <BotanicalSprig className="desk-flowers desk-flowers-upper" />
          <BotanicalSprig className="desk-flowers desk-flowers-lower" />
          <button type="button" className="polaroid desk-photo jiggle-target"
            aria-label={word('查看摄影原图', 'View the original photograph')}
            onClick={() => setPreview({ src: photos[1].src, alt: word('树影下的海边长椅', 'A bench by the water under a tree') })}>
            <PhotoFrame src={photos[1].src} label={word('树影下的海边长椅', 'A bench by the water under a tree')} />
          </button>
          <Artwork name="cutting-mat" className="desk-mat jiggle-target" eager />
          <button className={`desk-pencil pencil-trigger ${drawing ? 'drawing' : ''}`} type="button"
            ref={pencilButton} aria-controls="home-resume" aria-label={word('点击铅笔，画线查看个人简历', 'Click the pencil to draw a line to my résumé')}
            aria-disabled={drawing} onClick={followPencil}><Artwork name="pencil" eager /></button>
          <div className="desk-swatches" aria-label={word('三张色卡', 'Three colour cards')}>
            <DragPiece className="swatch-drag swatch-drag-rose"><SwatchCard tone="rose" label="ROSE" /></DragPiece>
            <DragPiece className="swatch-drag swatch-drag-lilac"><SwatchCard tone="lilac" label="LILAC" /></DragPiece>
            <DragPiece className="swatch-drag swatch-drag-sand"><SwatchCard tone="sand" label="SAND" /></DragPiece>
          </div>
        </div>
        <div className="home-copy">
          <h1 className="hero-logo"><span>Ricky Studio</span></h1>
          <div className="manifesto-wrap"><svg className="manifesto-loop" viewBox="0 0 330 100" aria-hidden="true"><path d="M4 66C95 26 247-25 306 13S255 105 134 90 78 59 122 46" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg><p className="manifesto">{word('每一个创意，都始于一条线。', 'Every idea starts with a line.')}</p></div>
          <p className="home-description">{word('以好奇心与共情为驱动，在艺术、设计与科技之间探索，创造能够建立情感连接的体验。', 'Driven by curiosity and empathy,\nI explore art, design and technology\nto create experiences that connect.')}</p>
          <Link className="pill" to="/works">{word('探索作品', 'Explore My Works')}<span aria-hidden="true"> →</span></Link>
        </div>
        <div className="printer-scene">
          <button className="printer-button jiggle-target" onClick={print} aria-label={word('打印摄影照片', 'Print a photograph')}><Artwork name="home-printer" eager /></button>
          <div className="paper-slot">
            {receipt && <button type="button" key={receipt.key} className={`photoprint${receipt.key === 0 ? ' resting-print' : ''}`} disabled={!receipt.photo.src}
              onClick={() => setPreview({ src: receipt.photo.src, alt: word('摄影原图', 'Original photograph') })}>
              <PhotoFrame src={receipt.photo.src} label={receipt.photo.src ? word('打印的摄影作品', 'Printed photograph') : word('摄影原图待添加', 'Original photograph pending')} />
            </button>}
          </div>
        </div>
        <div className="home-film"><DragPiece axis="x"><Artwork name="film" /></DragPiece></div>
        {pencilRun === 0 && <svg className="desk-guide" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true"><path d="M180 32C322 173 429 135 529 100S666 56 759 87 879 144 982 112 1112 31 1200 26" fill="none" stroke="currentColor" strokeWidth="1.1" vectorEffect="non-scaling-stroke" /></svg>}
    </div>
    <section id="home-resume" className="home-resume" ref={resumeSection} tabIndex={-1} aria-label={word('个人简历', 'Résumé')}>
      <AboutPage embedded interactiveIntro={pencilRun > 0 && !reducedMotion()} />
    </section>
    {pencilRun > 0 && <HomePencil stage={stage} trigger={pencilButton} destination={resumeSection} run={pencilRun} onArrival={onPencilArrival} />}
    <section className="home-story" ref={setStoryChapter} aria-label={word('作品、摄影手记与联系', 'Works, journal and contact')}>
      <HomeWorksSection />
      <JournalPage embedded />
      <ContactPage embedded />
      <HomeStoryTrail chapter={storyChapter} />
    </section>
    {preview && <Lightbox preview={preview} onClose={() => setPreview(undefined)} />}
  </main>;
}

function Works() {
  const { word, t, lang } = useWords();
  const [selected, setSelected] = useState<(typeof cases)[number]>();
  const [dispensing, setDispensing] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const machine = useRef<HTMLDivElement>(null);
  const motion = useRef<Animation | undefined>(undefined);
  const navigate = useNavigate();
  useEffect(() => () => motion.current?.cancel(), []);
  const choose = async (project: (typeof cases)[number]) => {
    if (leaving) return;
    motion.current?.cancel();
    setSelected(project);
    setDispensing(true);
    const source = machine.current?.querySelector<HTMLButtonElement>(`[data-project="${project.no}"]`);
    const slot = machine.current?.querySelector('.machine-slot');
    if (!reducedMotion() && source && slot) {
      const from = source.getBoundingClientRect();
      const to = slot.getBoundingClientRect();
      const book = source.cloneNode(true) as HTMLButtonElement;
      book.disabled = true;
      book.setAttribute('aria-hidden', 'true');
      Object.assign(book.style, { position: 'fixed', left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`, zIndex: '20', pointerEvents: 'none' });
      document.body.append(book);
      const x = to.left + to.width / 2 - from.left - from.width / 2;
      const y = to.top + to.height / 2 - from.top - from.height / 2;
      const animation = book.animate([
        { transform: 'translate(0, 0)' },
        { transform: `translate(${x * .65}px,${y * .78}px) rotate(-8deg) scale(.75)` },
        { transform: `translate(${x}px,${y}px) scale(.42)`, opacity: 0 },
      ], { duration: 620, easing: 'ease-in' });
      motion.current = animation;
      try { await animation.finished; } catch { return; } finally { book.remove(); }
    }
    setDispensing(false);
  };
  const collect = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !selected || reducedMotion()) return;
    event.preventDefault();
    if (leaving) return;
    setLeaving(true);
    const target = event.currentTarget;
    motion.current = target.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.2)', opacity: .3 }], { duration: 230, easing: 'ease-out' });
    try { await motion.current.finished; } catch { return; }
    navigate(`/projects/${selected.no}`);
  };
  return <main className="works-page paper-stage"><LineScene kind="works">
    <div className="works-layout">
      <div className="works-copy"><p className="scene-kicker">03 / {word('作品', 'Works')}</p><h1>{word('精选', 'Selected')}<br />{word('作品。', 'Works.')}</h1><InkFlourish className="works-flourish" /><p>{word('选择封面或编号，从取物口取阅。', 'Choose a cover or number, then collect it below.')}</p>
        <Link className="pill" to="/selected">{t('all')}<span aria-hidden="true"> →</span></Link>
        <Artwork name="works-travel-stamps" className="works-stamps" />
      </div>
      <div className="machine" ref={machine}>
        <Artwork name="works-machine" eager />
        <div className="machine-books">{cases.map((project) =>
          <button className="book" key={project.no} data-project={project.no} aria-pressed={selected?.no === project.no} onClick={() => void choose(project)}>
            <img src={page(project.cover)} alt="" loading="lazy" /><span>{project.no} · {project.label[lang]}</span>
          </button>)}</div>
        <div className="machine-screen" role="status">{selected ? `${selected.no} · ${dispensing ? word('出书中', 'Dispensing') : word('可取阅', 'Ready')}` : 'Ricky\nStudio'}</div>
        <div className="machine-keys">{cases.map((project) => <button key={project.no} aria-label={`${project.no} ${project.label[lang]}`} aria-pressed={selected?.no === project.no} onClick={() => void choose(project)}>{project.no}</button>)}</div>
        <div className="machine-slot">{selected && !dispensing
          ? <Link to={`/projects/${selected.no}`} onClick={(event) => void collect(event)}>{word('取阅', 'Collect')} · {selected.label[lang]}</Link>
          : <span>{word('取物口', 'Pickup')}</span>}</div>
      </div>
    </div>
  </LineScene></main>;
}

function Selected() {
  const { word, lang } = useWords();
  const [filter, setFilter] = useState(0);
  return <main className="page-shell">
    <h1>{word('精选作品', 'Selected Works')}</h1>
    <div className="filter-list" aria-label={word('按类别筛选', 'Filter by category')}>
      {filters.map((item, i) => <button className="pill" key={item.en} aria-pressed={filter === i} onClick={() => setFilter(i)}>{item[lang]}</button>)}
    </div>
    <div className="project-grid">{cases.filter((project) => !filter || project.categories.includes(filter)).map((project) =>
      <Link key={project.no} to={`/projects/${project.no}`}>
        <figure><img src={page(project.cover)} alt="" loading="lazy" /></figure>
        <h2>{project.label[lang]}</h2><p>{project.intro[lang]}</p>
      </Link>)}</div>
  </main>;
}

function Detail() {
  const { id } = useParams();
  const { word, lang, t } = useWords();
  const [preview, setPreview] = useState<Preview>();
  const [current, setCurrent] = useState('overview');
  const project = cases.find((item) => item.no === id);
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setCurrent('overview');
    if (!body.current) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
    }, { rootMargin: '-18% 0px -58% 0px' });
    body.current.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [id]);
  if (!project) return <main className="page-shell"><h1>{word('找不到该项目', 'Project not found')}</h1><Link className="pill" to="/selected">{t('all')}</Link></main>;
  const next = cases[(cases.indexOf(project) + 1) % cases.length];
  const sections = [
    ['overview', word('项目概述', 'Overview')],
    ['context', word('背景与机会', 'Context & Opportunity')],
    ['research', word('研究洞察', 'Research & Insights')],
    ['strategy', word('设计策略', 'Design Strategy')],
    ['outcome', word('设计成果', 'Outcome')],
    ['reflection', word('项目反思', 'Reflection')],
  ];
  const title = lang === 'zh' ? project.zh : project.en;
  return <main className="page-shell detail-page">
    <Link to="/selected">{t('all')}</Link>
    <div className="detail-layout">
      <div ref={body}>
        <section id="overview" className="detail-hero"><h1>{title}</h1><p>{project.intro[lang]}</p>
          <button className="art-button" onClick={() => setPreview({ src: page(project.cover, 'full'), alt: title })}><img src={page(project.cover, 'full')} alt={title} fetchPriority="high" /></button>
        </section>
        {sections.slice(1).map(([key, label]) => <section id={key} key={key}><h2>{label}</h2>
          {key === 'context' && <p>{project.intro[lang]}</p>}
          {key === 'strategy' && <p>{project.categories.map((category) => filters[category][lang]).join(' · ')}</p>}
          {key === 'research' && <p>{word('原始过程资料见下方作品页。', 'See the original project pages below for documented process material.')}</p>}
          {key === 'reflection' && <p>{word('项目反思待补充。', 'Project reflection pending.')}</p>}
          {key === 'outcome' && <div className="detail-gallery">
            {Array.from({ length: project.pages[1] - project.pages[0] + 1 }, (_, i) => project.pages[0] + i).map((number) =>
              <button className="art-button" key={number} onClick={() => setPreview({ src: page(number, 'full'), alt: `${title} · ${number}` })}>
                <img src={page(number, 'full')} alt={`${title} · ${number}`} loading="lazy" />
              </button>)}
            {project.video && <video src={project.video} controls preload="metadata" />}
          </div>}
        </section>)}
        <Link className="pill" to={`/projects/${next.no}`}>{word('下一个项目', 'Next Project')} · {next.label[lang]}</Link>
      </div>
      <nav className="section-index" aria-label={word('章节导航', 'Sections')}>
        {sections.map(([key, label]) => <button type="button" key={key} aria-current={current === key ? 'location' : undefined}
          onClick={() => {
            setCurrent(key);
            document.getElementById(key)?.scrollIntoView({ behavior: reducedMotion() ? 'instant' : 'smooth' });
          }}>{label}</button>)}
      </nav>
    </div>
    {preview && <Lightbox preview={preview} onClose={() => setPreview(undefined)} />}
  </main>;
}

function App() {
  return <HashRouter><Shell><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/works" element={<Works />} />
    <Route path="/selected" element={<Selected />} />
    <Route path="/projects/:id" element={<Detail />} />
    <Route path="/journal" element={<JournalPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="*" element={<Home />} />
  </Routes></Shell></HashRouter>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
