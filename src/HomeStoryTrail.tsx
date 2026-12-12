import { useLayoutEffect, useState } from 'react';
import { EditorialTrail } from './EditorialTrail';

export function HomeStoryTrail({ chapter }: { chapter: HTMLElement | null }) {
  const [path, setPath] = useState<{ curve: string; viewBox: string }>();
  useLayoutEffect(() => {
    if (!chapter) return;
    const works = chapter.querySelector('#home-selected-works');
    const journal = chapter.querySelector('#home-journal');
    const contact = chapter.querySelector('#home-contact');
    const seal = contact?.querySelector('.mail-target');
    if (!works || !journal || !contact || !seal) return;
    const measure = () => {
      const { width: w, height: h, left, top } = chapter.getBoundingClientRect();
      const a = works.getBoundingClientRect();
      const b = journal.getBoundingClientRect();
      const c = contact.getBoundingClientRect();
      const s = seal.getBoundingClientRect();
      const firstSeam = a.bottom - top;
      const secondSeam = b.bottom - top;
      const sealX = s.left - left + s.width * .9;
      const sealY = s.top - top + s.height * .78;
      const margin = w < 760 ? .975 : .952;
      const contactEntry = c.top - top + Math.min(c.height * .1, 85);
      const curve = `M${w * .055} ${Math.min(a.height * .18, 150)}
        C${w * .015} ${a.height * .38} ${w * .018} ${a.height * .77} ${w * .07} ${firstSeam - 52}
        S${w * .43} ${firstSeam - 10} ${w * .64} ${firstSeam - 37}
        S${w * margin} ${firstSeam - 26} ${w * margin} ${firstSeam + 43}
        C${w * .995} ${firstSeam + b.height * .28} ${w * .96} ${firstSeam + b.height * .68} ${w * margin} ${secondSeam - 76}
        Q${w * .934} ${secondSeam + 9} ${w * margin} ${contactEntry}
        Q${w * .985} ${sealY + 52} ${sealX} ${sealY}`;
      const viewBox = `0 0 ${w} ${h}`;
      setPath((previous) => previous?.curve === curve && previous.viewBox === viewBox ? previous : { curve, viewBox });
    };
    measure();
    const observer = new ResizeObserver(measure);
    [chapter, works, journal, contact, seal].forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [chapter]);

  return path && <EditorialTrail className="home-story-trail" viewBox={path.viewBox} curve={path.curve}
    pencilArtwork start="top 94%" end="clamp(bottom 47%)" pencilVisibility="after-start" />;
}
