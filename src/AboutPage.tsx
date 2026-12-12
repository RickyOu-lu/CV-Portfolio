import { useState } from 'react';
import { asset, photos, profile, prop, resume } from './content';
import { aboutCopy, awardEntries, toolNames } from './editorialCopy';
import { EditorialTrail } from './EditorialTrail';
import { BotanicalSprig, InkFlourish } from './BotanicalSprig';
import { EducationTrail, educationEntry, educationHandoff } from './EducationTrail';
import { ExperienceSection } from './ExperienceSection';
import { useWords } from './i18n';

const focusIcons = [
  'M5 17h30v19H5zM5 17l-2-6 29-8 2 6-29 8m4-8 3 5m6-7 3 5m6-7 3 5M10 24h20m-20 5h12',
  'm20 4 17 9-17 9-17-9 17-9ZM3 20l17 9 17-9M3 27l17 9 17-9',
  'm20 4 16 9v16l-16 9-16-9V13l16-9ZM4 13l16 9 16-9M20 22v16',
];
const campusImages = ['nanfang-campus.jpg', 'lingnan-campus.jpg'];

const chapterPaths = {
  skills: 'M279 0C284 53 343 61 333 116S240 182 272 242 333 282 310 344 244 424 273 441 324 372 436 398 575 421 656 403 815 435 912 402 979 380 970 396',
  honors: 'M345 0C347 48 299 56 322 104S302 170 260 179 C180 225 94 320 124 424S323 599 477 552C564 506 629 513 691 527S821 510 873 499 957 503 953 519 920 523 950 507 980 500 1000 496',
};

export function AboutPage({ embedded = false, interactiveIntro = false }: { embedded?: boolean; interactiveIntro?: boolean }) {
  const { lang, word } = useWords();
  const t = aboutCopy[lang];
  const Container = embedded ? 'div' : 'main';
  const Title = embedded ? 'h2' : 'h1';
  const [education, setEducation] = useState<HTMLElement | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const heading = (name: string, summary: string) => <header className="chapter-heading">
    <p className="eyebrow">{word('关于我', 'About Me')} / {name}</p><h2>{name}</h2><p className="chapter-intro">{summary}</p>
  </header>;

  return <Container className="editorial about-editorial">
    <section className="about-spread intro-spread">
      <div className="intro-portraits">
        <p className="eyebrow">{word('关于我', 'About Me')}</p>
        <figure className="polaroid behind-portrait" aria-hidden="true"><img src={asset('desk-objects/reference/home-sunset-print.jpg')} alt="" loading="lazy" /></figure>
        <figure className="polaroid portrait">
          <button className="portrait-flip" type="button" aria-pressed={flipped} aria-label={word('翻转个人照片卡', 'Flip portrait card')} onClick={() => setFlipped(!flipped)}>
            {flipped
              ? <span className="portrait-back"><strong>Ricky Ou</strong>{word('摄影 · 旅行 · 跨学科设计', 'Photography · Travel · Interdisciplinary Design')}</span>
              : <img src={profile} alt={t.portrait} loading={embedded ? 'lazy' : 'eager'} fetchPriority={embedded ? undefined : 'high'} />}
          </button>
          <figcaption>Ricky ♡</figcaption>
        </figure>
      </div>
      <div className="intro-copy">
        <div className="about-title-lockup"><Title>{t.title}</Title><InkFlourish className="about-title-flourish" /></div><p className="chapter-intro">{t.role}</p>
        {t.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <blockquote>{t.quote}</blockquote>
        <ul className="traits">{t.traits.map((trait, i) => <li key={trait}><i aria-hidden="true">{['♡', '✧', '☼'][i]}</i><strong>{trait}</strong><span>{t.traitNotes[i]}</span></li>)}</ul>
        <div className="actions">
          <button className="pill" aria-expanded={resumeOpen} onClick={() => setResumeOpen(!resumeOpen)}>{word('简历预览', 'Preview résumé')}</button>
          <a className="pill" href={resume || asset('photography/ricky-profile.txt')} download>{word('下载简历', 'Download résumé')}</a>
        </div>
      </div>
      {!interactiveIntro && <EditorialTrail className="chapter-trail about-intro-curve" viewBox="0 0 1000 1000"
        curve={`M0 190C115 151 129 405 224 577S467 731 535 741 723 728 783 763 745 841 626 858 487 880 453 910Q${educationEntry * 1000 - 21} 955 ${educationEntry * 1000} 1000`}
        pencilArtwork end={`bottom ${educationHandoff}`} pencilVisibility="before-end" />}
      <div className="about-botanical"><BotanicalSprig className="about-lavender-stems" /><span aria-hidden="true" /></div>
      <div className="focus"><h2>{t.focus}</h2><ul>{aboutCopy.en.focuses.map(([name], i) => <li key={name}>
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d={focusIcons[i]} stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round" /></svg>
        <div><strong lang="en">{name}</strong><span lang="zh-CN">{aboutCopy.zh.focuses[i][1]}</span></div>
      </li>)}</ul></div>
      {resumeOpen && <section className="resume-preview" aria-label={word('简历预览', 'Résumé preview')}>
        <iframe src={resume} title={word('简历 PDF', 'Résumé PDF')} />
      </section>}
    </section>
    <section className="about-spread split-spread education-spread" id="home-education" ref={setEducation}>
      <div>{heading(t.education, t.educationIntro)}
        <figure className="polaroid chapter-photo"><img src={asset('desk-objects/reference/education-campus-collage.jpg')} alt="" loading="lazy" /></figure>
        <img src={prop('film')} className="chapter-film" alt="" loading="lazy" />
      </div>
      <EducationTrail chapter={education} />
      <ol className="education-timeline">{t.schools.map(([date, school, degree], i) => <li key={school}>
        <span className="education-anchor" aria-hidden="true" />
        <span className="education-period"><time>{date.split(' · ')[0]}</time>{i === 1 && <small>{word('（预计）', '(Expected)')}</small>}</span>
        <div><h3>{school}</h3><p>{degree}</p>
          <p className="education-note">{i === 0 ? word('平均成绩 87.54 / 100 · GPA 3.7 / 5.0', 'GPA 3.7 / 5.0 · Average score 87.54 / 100') : word('在艺术、科技与商业之间开展跨学科探索。', 'Cross-disciplinary exploration in art, technology and business.')}</p>
        </div>
        <figure className="campus-print"><img src={asset(`desk-objects/reference/${campusImages[i]}`)} alt={school} loading="lazy" /></figure>
      </li>)}</ol>
    </section>
    <section className="about-spread split-spread skills-spread" id="home-skills">
      <div>{heading(t.skills, t.skillsIntro)}
        <figure className="polaroid chapter-photo"><img src={photos[0].src} alt="" loading="lazy" /></figure>
        <img src={prop('film')} className="chapter-film" alt="" loading="lazy" />
      </div>
      <EditorialTrail className="chapter-trail" viewBox="0 0 1000 560" curve={chapterPaths.skills} />
      <div><h3 className="capabilities">{t.capabilities}</h3>
        <ul className="skill-rows">{t.skillRows.map(([name, detail], i) => <li key={name}>
          <i aria-hidden="true">{['▱', '⌁', '▷', '▥', '♧'][i]}</i><strong>{name}</strong><span>{detail}</span>
        </li>)}</ul>
        <h3 className="tools-title">{t.tools}</h3>
        <ul className="tool-strip">{toolNames.map(([symbol, name], i) => <li key={name}><i className={`tool-${i}`} aria-hidden="true">{symbol}</i><span>{name}</span></li>)}</ul>
      </div>
    </section>
    <section className="about-spread split-spread honors-spread" id="home-honors">
      <div>{heading(t.honors, t.honorsIntro)}<div className="honors-props" aria-hidden="true">
        {['cutting-mat', 'home-pastel-swatches', 'home-binder', 'film'].map((name) => <img key={name} src={prop(name)} alt="" loading="lazy" />)}
      </div></div>
      <EditorialTrail className="chapter-trail" viewBox="0 0 1000 560" curve={chapterPaths.honors} />
      <ol className="honor-rows">{awardEntries.map(([date, mark, en, zh, awardEn, awardZh]) => <li key={mark}>
        <div className="certificate" aria-hidden="true"><span>✧</span><strong>{mark}</strong><small>{t.certificate}</small></div>
        <div><time className="honor-index">{date}</time><h3>{word(zh, en)}</h3><p><span aria-hidden="true">♧ </span>{word(awardZh, awardEn)}</p></div>
      </li>)}</ol>
    </section>
    <ExperienceSection />
  </Container>;
}
