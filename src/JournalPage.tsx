import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { prop } from './content';
import { journalCopy, journalPhotos } from './editorialCopy';
import { EditorialTrail } from './EditorialTrail';
import { useWords } from './i18n';
import { reducedMotion } from './motion';

type JournalPhoto = (typeof journalPhotos)[number];

async function downloadStrip(strip: JournalPhoto[]) {
  const images = await Promise.all(strip.map(async ({ src }) => {
    const image = new Image();
    image.src = src;
    await image.decode();
    return image;
  }));
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 1880;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.fillStyle = '#fff9ed';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  images.forEach((image, i) => {
    const scale = Math.max(640 / image.width, 420 / image.height);
    const width = 640 / scale;
    const height = 420 / scale;
    ctx.drawImage(image, (image.width - width) / 2, (image.height - height) / 2, width, height, 40, 40 + i * 443, 640, 420);
  });
  ctx.fillStyle = '#684262';
  ctx.font = 'italic 31px Georgia';
  ctx.fillText('Ricky Studio · Through My Lens', 40, 1837);
  const png = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!png) throw new Error('PNG unavailable');
  const url = URL.createObjectURL(png);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ricky-studio-photo-strip.png';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const wrap = (index: number) => (index + journalPhotos.length) % journalPhotos.length;

export function JournalPage({ embedded = false }: { embedded?: boolean }) {
  const { lang, word } = useWords();
  const t = journalCopy[lang];
  const Container = embedded ? 'section' : 'main';
  const Title = embedded ? 'h2' : 'h1';
  const dialog = useRef<HTMLDialogElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const printButton = useRef<HTMLButtonElement>(null);
  const reprintButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const [view, setView] = useState<'camera' | 'print' | 'original'>('camera');
  const [index, setIndex] = useState(0);
  const [collected, setCollected] = useState<number[]>([]);
  const [strip, setStrip] = useState<JournalPhoto[]>([]);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const [flippedCard, setFlippedCard] = useState<number>();
  const photo = journalPhotos[index];
  const marked = collected.includes(index);

  useLayoutEffect(() => {
    if (!open) return;
    const element = dialog.current;
    if (!element) return;
    if (!element.open) element.showModal();
    close.current?.focus();
    return () => { if (element.open) element.close(); };
  }, [open]);

  useEffect(() => {
    if (view !== 'print' || !paper.current || reducedMotion()) return;
    const animation = paper.current.animate([{ transform: 'translateY(-105%)' }, { transform: 'translateY(0)' }], { duration: 800, easing: 'cubic-bezier(.2,.7,.25,1)' });
    return () => animation.cancel();
  }, [view, strip]);

  function openCamera(event: React.MouseEvent<HTMLButtonElement>) {
    trigger.current = event.currentTarget;
    setView('camera');
    setOpen(true);
  }

  function closeDialog() {
    setOpen(false);
    window.requestAnimationFrame(() => trigger.current?.focus());
  }

  function print(startAt: number) {
    setSaveFailed(false);
    const sequence = Array.from({ length: journalPhotos.length }, (_, offset) => wrap(startAt + offset));
    setStrip([...new Set([...collected, ...sequence])].slice(0, 4).map((i) => journalPhotos[i]));
    setView('print');
  }

  useLayoutEffect(() => {
    if (open && view === 'print') reprintButton.current?.focus();
    if (open && view === 'original') close.current?.focus();
  }, [open, view]);

  async function save() {
    setSaving(true);
    setSaveFailed(false);
    try { await downloadStrip(strip); }
    catch { setSaveFailed(true); }
    finally { setSaving(false); }
  }

  return <Container id={embedded ? 'home-journal' : undefined} className="editorial journal-editorial">
    <section className="journal-stage">
      <div className="journal-intro">
        <p className="eyebrow">04 / {t.journal}</p>
        <Title>{t.title}</Title><p className="journal-topics">{t.topics}</p><p className="journal-summary">{t.summary}</p>
        <button className="pill launch" type="button" onClick={openCamera}>{t.explore}<span aria-hidden="true">→</span></button>
      </div>
      <div className="photo-stack">
        <figure className="polaroid back back-one" aria-hidden="true"><img src={journalPhotos[1].src} alt="" loading="lazy" /></figure>
        <figure className="polaroid back back-two" aria-hidden="true"><img src={journalPhotos[3].src} alt="" loading="lazy" /></figure>
        <button className="polaroid cover" type="button" aria-label={t.explore} onClick={openCamera}>
          <img src={journalPhotos[0].src} alt={journalPhotos[0].label[lang]} loading={embedded ? 'lazy' : 'eager'} fetchPriority={embedded ? undefined : 'high'} />
        </button>
      </div>
      {!embedded && <EditorialTrail className="journal-line" viewBox="0 0 1200 134" curve="M100 54C190 143 240 103 351 59S498 31 590 77 741 111 866 78 1037 32 1146 81" />}
      <img className="prop film" src={prop('film')} alt="" loading="lazy" />
      <img className="prop canisters" src={prop('home-film-canisters')} alt="" loading="lazy" />
    </section>
    <details className="journal-album">
      <summary>{word('浏览摄影明信片', 'Browse photo postcards')}</summary>
      <ul className="album-strip">
        {journalPhotos.map((item, i) => <li key={item.src} className="polaroid">
          <button type="button" className="album-card" aria-pressed={flippedCard === i}
            aria-label={word(`翻转明信片 ${i + 1}`, `Flip postcard ${i + 1}`)} onClick={() => setFlippedCard(flippedCard === i ? undefined : i)}>
            {flippedCard === i
              ? <span className="album-back"><strong>{item.label[lang]}</strong>{word('拍摄地点和故事待补充', 'Location and story pending')}</span>
              : <img src={item.src} alt={item.label[lang]} loading="lazy" />}
          </button>
          <button type="button" className="text-button" onClick={(event) => {
            trigger.current = event.currentTarget;
            setIndex(i);
            setView('original');
            setOpen(true);
          }}>{word('查看原图', 'View original')}</button>
        </li>)}
      </ul>
    </details>
    {open && <dialog className="journal-dialog" ref={dialog} aria-label={view === 'camera' ? t.camera : view === 'print' ? t.printTitle : photo.label[lang]}
      onCancel={(event) => { event.preventDefault(); if (view === 'original') setView('camera'); else closeDialog(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDialog();
      }}
      onKeyDown={(event) => {
        if (view !== 'camera' || !['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
        event.preventDefault();
        setIndex((current) => wrap(current + (event.key === 'ArrowRight' ? 1 : -1)));
      }}>
      <button type="button" className="close" ref={close} aria-label={t.close} onClick={closeDialog}>×</button>
      {view === 'camera' && <section className="camera-view">
        <aside className="modal-copy"><h2>{t.camera}</h2><p>{t.cameraCopy}</p></aside>
        <div className="camera-area">
          <div className="camera-body">
            <i className="viewfinder" aria-hidden="true" /><i className="dial" aria-hidden="true" />
            <button className="screen" type="button" aria-label={word('查看原图', 'View original')} onClick={() => setView('original')}>
              <img src={photo.src} alt={photo.label[lang]} /><span className="screen-corners" aria-hidden="true" />
            </button>
            <div className="camera-controls">
              <button type="button" className="camera-round" ref={printButton} onClick={() => print(index)}>{t.print}</button>
              <div className="camera-pad">
                <button type="button" aria-label={t.previous} onClick={() => setIndex(wrap(index - 1))}>‹</button>
                <span aria-live="polite">{String(index + 1).padStart(2, '0')} / {String(journalPhotos.length).padStart(2, '0')}</span>
                <button type="button" aria-label={t.next} onClick={() => setIndex(wrap(index + 1))}>›</button>
              </div>
              <button type="button" className="shutter" aria-pressed={marked} disabled={!marked && collected.length >= 4}
                onClick={() => setCollected((items) => marked ? items.filter((item) => item !== index) : [...items, index])}>
                <span aria-hidden="true">◎</span><span>{marked ? t.collected : t.collect}</span>
              </button>
            </div>
          </div>
          <p className="capture-status" role="status">{word(`已收藏 ${collected.length} / 4 张`, `${collected.length} / 4 collected`)}</p>
        </div>
      </section>}
      {view === 'original' && <section className="journal-original">
        <img src={photo.src} alt={photo.label[lang]} /><button className="pill" type="button" onClick={() => setView('camera')} autoFocus>{t.back}</button>
      </section>}
      {view === 'print' && <section className="print-view">
        <aside className="modal-copy"><h2>{t.printTitle}</h2><p>{t.printCopy}</p></aside>
        <div className="print-paper"><div className="printer-mouth" aria-hidden="true" />
          <div className="paper-feed"><div ref={paper} className="photo-strip">
            {strip.map((item) => <img key={item.src} src={item.src} alt={item.label[lang]} />)}
          </div></div>
        </div>
        <div className="print-actions">
          <figure className="polaroid"><img src={strip[0].src} alt={strip[0].label[lang]} /></figure>
          <button type="button" className="pill filled" ref={reprintButton} onClick={() => {
            const next = collected.length ? index : wrap(index + 1);
            setIndex(next);
            print(next);
          }}>{t.reprint}</button>
          <button type="button" className="pill" disabled={saving} onClick={() => void save()}>{t.save}</button>
          <button type="button" className="text-button" onClick={() => {
            setView('camera');
            window.requestAnimationFrame(() => printButton.current?.focus());
          }}>{t.back}</button>
          <p className="capture-status" role="status">{saveFailed ? t.error : ''}</p>
        </div>
      </section>}
    </dialog>}
  </Container>;
}
