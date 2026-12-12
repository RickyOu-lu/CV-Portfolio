import { useId } from 'react';
import { photos, prop } from './content';
import { EditorialTrail } from './EditorialTrail';
import { useWords } from './i18n';
import { experience } from './portfolioData';
import './experience.css';

const curve = 'M340 32C380 75 376 108 351 146S325 204 351 242 380 300 350 341 329 399 354 438 371 483 352 515 337 557 365 569 435 573 419 552 368 560 320 588';

const accentPaths = {
  mountain: 'M3 32l10-12 4 4 8-11 17 19H3Zm30-9V9m0 1c5-5 9 3 15 0l-2 5c-6 3-9-4-13 0',
  folder: 'M4 30V12a4 4 0 014-4h9l5 5h16a4 4 0 014 4v3M4 31l4-12a4 4 0 014-3h29a4 4 0 014 5l-4 12a4 4 0 01-4 3H8a4 4 0 01-4-5Z',
  car: 'M10 29H5a3 3 0 01-3-3v-3a4 4 0 013-4l6-1 5-6a5 5 0 014-2h13a7 7 0 014 2l7 6 6 2a4 4 0 013 4v2a3 3 0 01-3 3h-4m-7 0H18m0 0a4 4 0 11-8 0 4 4 0 018 0Zm28 0a4 4 0 11-8 0 4 4 0 018 0Z',
};

function ExperienceAccent({ type }: { type: (typeof experience)[number]['accent'] }) {
  const { word } = useWords();
  if (type === 'engagement') return <span className="experience-accent experience-metric" aria-hidden="true">↗ +21%</span>;
  if (type === 'deliverables') return <span className="experience-accent experience-metric experience-counts" aria-hidden="true">
    <span><i>5</i>{word('项目宣传册', 'Brochures')}</span><span><i>6</i>{word('客户提案 PPT', 'Client proposals')}</span>
  </span>;
  return <svg className="experience-accent experience-icon" viewBox="0 0 55 44" fill="none" aria-hidden="true">
    <path d={accentPaths[type]} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

export function ExperienceSection() {
  const { lang, word } = useWords();
  const title = useId();

  return <section id="home-experience" className="experience-spread" aria-labelledby={title}>
    <div className="experience-layout">
      <header className="experience-lead">
        <p className="experience-eyebrow"><span lang="en">Experience</span> <span aria-hidden="true">/</span> <span lang="zh-CN">实习经历</span></p>
        <h2 id={title} lang="en">My Journey<em>So Far</em></h2>
        <svg className="experience-flourish" viewBox="0 0 120 72" fill="none" aria-hidden="true">
          <path d="M4 40C35 47 55 33 82 14M3 70C44 60 80 51 116 59" stroke="currentColor" strokeWidth="1.6" />
          <path d="M86 2c1 9 4 12 12 13-8 2-11 5-12 14-2-9-5-12-13-14 8-1 11-4 13-13Z" fill="currentColor" />
        </svg>
        <p className="experience-intro">{word('从实践到成长，\n一步一个脚印。', 'From practice to growth,\nstep by step.')}</p>
        <div className="experience-collage" aria-hidden="true">
          <figure className="experience-photo"><img src={photos[1].src} alt="" loading="lazy" /></figure>
          <img className="experience-film" src={prop('film')} alt="" loading="lazy" />
        </div>
      </header>
      <EditorialTrail className="experience-curve" viewBox="0 0 1000 590" curve={curve} pencilArtwork start="top 10%" />
      <ol className="experience-timeline">
        {experience.map((item) => <li key={item.period}>
          <span className="experience-date">{item.period}</span>
          <span className="experience-node" aria-hidden="true" />
          <article className="experience-entry">
            <ExperienceAccent type={item.accent} />
            <div className="experience-entry-copy">
              <h3><span lang="en">{item.title.en}</span><span lang="zh-CN">{item.title.zh}</span></h3>
              <p className="experience-company">{item.company[lang]}</p>
              <ul>{item.details.map((detail) => <li key={detail.en}>{detail[lang]}</li>)}</ul>
            </div>
          </article>
        </li>)}
      </ol>
    </div>
  </section>;
}
