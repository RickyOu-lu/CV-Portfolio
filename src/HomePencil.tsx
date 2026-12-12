import { useLayoutEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { educationEntry, educationHandoff } from './EducationTrail';
import { prop } from './content';
import { reducedMotion } from './motion';

type PencilProps = {
  stage: RefObject<HTMLDivElement | null>;
  trigger: RefObject<HTMLButtonElement | null>;
  destination: RefObject<HTMLElement | null>;
  run: number;
  onArrival: () => void;
};

export function HomePencil({ stage, trigger, destination, run, onArrival }: PencilProps) {
  const overlay = useRef<SVGSVGElement>(null);
  const entrance = useRef<SVGPathElement>(null);
  const continuous = useRef<SVGPathElement>(null);
  const marker = useRef<SVGImageElement>(null);

  useLayoutEffect(() => {
    const cover = stage.current;
    const button = trigger.current;
    const section = destination.current;
    const svg = overlay.current;
    const prefix = entrance.current;
    const path = continuous.current;
    const pencil = marker.current;
    const intro = section?.querySelector<HTMLElement>('.intro-spread');
    if (!cover || !button || !section || !svg || !prefix || !path || !pencil || !intro) return;

    if (reducedMotion()) {
      section.scrollIntoView({ behavior: 'instant' });
      section.focus({ preventScroll: true });
      onArrival();
      return;
    }

    const playhead = { entrance: 0, follow: 0 };
    const from = window.scrollY;
    let followScroll: ScrollTrigger | undefined;
    let allowScroll = true;
    let arrived = false;
    let leadLength = 0;
    let length = 0;
    let originalWidth = 0;
    const imageRatio = 373 / 341;
    const interrupt = () => { allowScroll = false; };
    const signals = new AbortController();
    for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
      window.addEventListener(event, interrupt, { passive: true, signal: signals.signal });
    }

    const render = () => {
      const traveled = playhead.entrance * leadLength + playhead.follow * (length - leadLength);
      const tip = path.getPointAtLength(traveled);
      const before = path.getPointAtLength(Math.max(0, traveled - 1));
      const after = path.getPointAtLength(Math.min(length, traveled + 1));
      const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI;
      const blend = Math.min(1, playhead.entrance * 13);
      const rotation = (((angle + 134 + 540) % 360) - 180) * blend;
      const width = gsap.utils.interpolate(originalWidth, Math.min(94, originalWidth), blend);
      const height = width * imageRatio;
      path.style.strokeDashoffset = String(length - traveled);
      pencil.style.opacity = playhead.follow === 1 ? '0' : '1';
      pencil.setAttribute('width', String(width));
      pencil.setAttribute('height', String(height));
      pencil.setAttribute('transform', `translate(${tip.x} ${tip.y}) rotate(${rotation}) translate(${-width * .03} ${-height * .02})`);
    };

    const measure = () => {
      const surface = cover.getBoundingClientRect();
      const book = intro.getBoundingClientRect();
      const nib = button.getBoundingClientRect();
      const width = surface.width;
      const seam = book.top - surface.top;
      const height = book.height;
      const left = book.left - surface.left;
      const x = left + book.width * .12;
      const join = seam + Math.min(125, height * .15);
      const y = nib.top - surface.top + nib.height * .02;
      originalWidth = nib.width;

      // One continuous stroke crosses the chapter boundary. The second part follows the résumé on scroll.
      const lead = `M${nib.left - surface.left + nib.width * .03} ${y}
        C${width * .13} ${seam * .96} ${width * .25} ${seam * .87} ${width * .39} ${seam * .89}
        S${width * .6} ${seam * .91} ${width * .68} ${seam * .85}
        C${width * .82} ${seam * .75} ${width * .92} ${seam * .94} ${width * .79} ${seam * .985}
        S${x + width * .09} ${seam + 13} ${x} ${join}`;
      const tail = `S${left + book.width * .15} ${seam + height * .69} ${left + book.width * .31} ${seam + height * .81}
        S${left + book.width * .71} ${seam + height * .7} ${left + book.width * .87} ${seam + height * .76}
        C${left + book.width * .97} ${seam + height * .79} ${left + book.width * .56} ${seam + height * .83} ${left + book.width * .45} ${seam + height * .9}
        Q${left + book.width * .36} ${seam + height * .965} ${left + book.width * educationEntry} ${seam + height}`;
      svg.setAttribute('viewBox', `0 0 ${width} ${seam + height}`);
      svg.style.height = `${seam + height}px`;
      prefix.setAttribute('d', lead);
      path.setAttribute('d', `${lead} ${tail}`);
      leadLength = prefix.getTotalLength();
      length = path.getTotalLength();
      path.style.strokeDasharray = `${length} ${length}`;
      render();
    };

    const headerHeight = () => document.querySelector('.topbar')?.getBoundingClientRect().height ?? 0;
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(cover);
    resize.observe(intro);
    const tween = gsap.to(playhead, {
      entrance: 1, duration: 2.45, ease: 'power1.inOut',
      onUpdate: () => {
        render();
        if (!allowScroll) return;
        const target = section.getBoundingClientRect().top + window.scrollY - headerHeight();
        const scrollProgress = gsap.utils.clamp(0, 1, (playhead.entrance - .55) / .45);
        window.scrollTo({ top: gsap.utils.interpolate(from, target, scrollProgress), behavior: 'instant' });
      },
      onComplete: () => {
        if (allowScroll) section.focus({ preventScroll: true });
        arrived = true;
        signals.abort();
        followScroll = ScrollTrigger.create({
          trigger: intro,
          start: () => `top top+=${headerHeight()}`,
          end: `bottom ${educationHandoff}`,
          onUpdate: (self) => {
            playhead.follow = self.progress;
            render();
          },
        });
        playhead.follow = followScroll.progress;
        render();
        onArrival();
      },
    });
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    preference.addEventListener('change', (change) => {
      if (change.matches && !arrived) tween.progress(1);
    }, { signal: signals.signal });

    return () => {
      tween.kill();
      followScroll?.kill();
      signals.abort();
      resize.disconnect();
    };
  }, [stage, trigger, destination, run, onArrival]);

  return <svg className="home-trail" ref={overlay} aria-hidden="true">
    <path ref={entrance} fill="none" stroke="none" />
    <path ref={continuous} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
    <image ref={marker} href={prop('pencil')} />
  </svg>;
}
