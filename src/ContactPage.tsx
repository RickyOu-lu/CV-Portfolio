import { useId, useLayoutEffect, useState } from 'react';
import { BotanicalSprig, InkFlourish } from './BotanicalSprig';
import { contacts, photos, prop, resume } from './content';
import { EditorialTrail } from './EditorialTrail';
import { useWords } from './i18n';

function ContactGuide({ stage, target }: { stage: HTMLElement | null; target: HTMLSpanElement | null }) {
  const [path, setPath] = useState<{ curve: string; viewBox: string }>();
  useLayoutEffect(() => {
    const page = stage;
    const seal = target;
    if (!page || !seal) return;
    const measure = () => {
      const { left, top, width: w, height: h } = page.getBoundingClientRect();
      const sealBox = seal.getBoundingClientRect();
      const x = sealBox.left + sealBox.width / 2 - left;
      const y = sealBox.top + sealBox.height / 2 - top;
      const mobile = w < 760;
      const endX = x + sealBox.width * .39;
      const endY = y + sealBox.height * .36;
      const curve = mobile
        ? `M0 ${y + 150}C${w * .21} ${y + 188} ${w * .14} ${y + 100} ${x - 21} ${y + 31}`
        : `M${w * .02} ${h * .88}C${w * .13} ${h * .98} ${w * .28} ${h * .83} ${w * .42} ${h * .89}
          S${w * .65} ${h * .99} ${w * .78} ${h * .9}
          S${w * .97} ${h * .79} ${w * .94} ${h * .68}
          C${w * .92} ${h * .6} ${x + w * .07} ${y + h * .17} ${endX} ${endY}`;
      const viewBox = `0 0 ${w} ${h}`;
      setPath((previous) => previous?.curve === curve && previous.viewBox === viewBox ? previous : { curve, viewBox });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(page);
    return () => observer.disconnect();
  }, [stage, target]);

  return path && <EditorialTrail className="contact-guide" viewBox={path.viewBox} curve={path.curve} pencilArtwork
    start="top 94%" end="clamp(bottom 61%)" pencilVisibility="before-end" />;
}

const icons = {
  mail: 'M5 10h38v27H5zM6 12l18 15 18-15',
  phone: 'M11 5c-3 0-7 4-6 9 2 13 14 25 27 29 5 1 10-2 11-6 1-3-2-5-8-10-2-1-4 1-7 4-6-3-11-8-14-14 3-3 5-5 4-7-2-4-4-5-7-5Z',
  document: 'M11 4h20l11 11v29H11zM31 4v11h11M17 24h18m-18 8h13',
};

export function ContactPage({ embedded = false }: { embedded?: boolean }) {
  const { word, lang } = useWords();
  const [opened, setOpened] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const [stage, setStage] = useState<HTMLElement | null>(null);
  const [target, setTarget] = useState<HTMLSpanElement | null>(null);
  const card = useId();
  const Container = embedded ? 'div' : 'main';
  const Title = embedded ? 'h2' : 'h1';
  const [email, ...phones] = contacts;
  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(word('已复制', 'Copied'));
    } catch {
      setCopyStatus(word('可直接选中联系方式。', 'Select the contact details to copy them.'));
    }
  };
  const icon = (name: keyof typeof icons) => <svg className="contact-card-icon" viewBox="0 0 48 48" aria-hidden="true">
    <path d={icons[name]} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" />
  </svg>;

  return <Container><section ref={setStage} id={embedded ? 'home-contact' : undefined} className={`paper-stage contact-paper${opened ? ' mail-open' : ''}`}>
    <div className="contact-paper-hero">
      <header className="contact-paper-copy">
        <p className="scene-kicker">07 / {word('联系', 'Contact')}</p>
        <Title>{word('一起创造', 'Let’s Create')}<br />{word('有意义的体验。', 'Something Together')}</Title>
        <InkFlourish className="contact-flourish" />
        <p>{word('期待新的项目、合作与创意交流，欢迎随时联系我。', 'I’m open to opportunities, collaborations and creative conversations. Feel free to reach out!')}</p>
      </header>
      <div className="mail-scene">
        <div className="mail-shadow-paper" />
        <div className="mail-body" />
        <div className="mail-hinge">
          <div className="mail-flap" />
          <BotanicalSprig className="mail-lavender" />
          <span className="mail-stamp"><img src={photos[1].src} alt="" loading="lazy" /></span>
          <img className="mail-binder" src={prop('home-binder')} alt="" loading="lazy" />
        </div>
        <div className="mail-letter" id={card} aria-hidden={!opened} inert={!opened}>
          <strong>Ricky Studio</strong>
          <a href={email.href}>{email.value}</a>
        </div>
        <div className="mail-front" />
        <span ref={setTarget} className="mail-target" aria-hidden="true" />
        <button type="button" className="mail-seal" aria-controls={card} aria-expanded={opened}
          aria-label={opened ? word('合上信封', 'Close the envelope') : word('点击火漆封印，打开信封', 'Open the envelope by its wax seal')}
          onClick={() => setOpened((value) => !value)}><span>R</span></button>
      </div>
    </div>
    <div className="mail-contact-list">
      <div>{icon('mail')}<h3>{word('邮箱', 'Email')}</h3><a href={email.href}>{email.value}</a>
        <button onClick={() => void copy(email.value)} type="button">{word('复制', 'Copy')}</button>
      </div>
      <div>{icon('phone')}<h3>{word('电话', 'Mobile')}</h3>
        {phones.map((phone) => <span className="mail-phone" key={phone.href}><a href={phone.href} aria-label={`${phone.label[lang]} ${phone.value}`}>{phone.value}</a>
          <button type="button" aria-label={word(`复制 ${phone.value}`, `Copy ${phone.value}`)} onClick={() => void copy(phone.value)}>{word('复制', 'Copy')}</button></span>)}
      </div>
      <div>{icon('document')}<h3>{word('简历', 'Résumé')}</h3><a href={resume} download>{word('下载 PDF', 'Download PDF')}</a></div>
    </div>
    <p className="mail-copy-status" role="status">{copyStatus}</p>
    {!embedded && <ContactGuide stage={stage} target={target} />}
  </section></Container>;
}
