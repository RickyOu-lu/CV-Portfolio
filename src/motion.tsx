import { useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { Draggable } from 'gsap/Draggable';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, Draggable);
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const paths = {
  about: 'M80 25 C110 88 24 104 82 167 S110 266 64 317 S55 425 89 462 S73 524 78 578',
  education: 'M140 12 C48 90 220 140 126 220 S62 355 162 430 S90 555 170 620',
  skills: 'M54 12 C180 88 42 162 154 238 S76 360 168 448 S70 548 190 628',
  honors: 'M820 18 C690 96 902 175 720 248 S590 380 760 450 S650 560 790 650',
  experience: 'M150 10 C50 100 240 160 110 260 S80 410 180 500 S90 620 200 690',
  selected: 'M40 115 C180 25 320 205 470 108 S760 28 960 124',
  works: 'M30 140 C165 25 257 209 388 129 S550 31 685 124 S856 206 969 118',
  journal: 'M30 169 C171 226 287 34 453 100 S672 212 969 104',
  contact: 'M125 118 L125 435 L875 435 L875 118 L125 118 L500 324 L875 118',
};
export function LineScene({ kind, children }: { kind: keyof typeof paths; children: ReactNode }) {
  const scene = useRef<HTMLElement>(null);
  const path = useRef<SVGPathElement>(null);
  const pencil = useRef<SVGGElement>(null);

  useLayoutEffect(() => {
    if (!scene.current || !path.current || !pencil.current || reducedMotion()) return;
    const curve = path.current;
    const length = curve.getTotalLength();
    const rawPath = MotionPathPlugin.getRawPath(curve);
    MotionPathPlugin.cacheRawPathMeasurements(rawPath);
    const marker = pencil.current;
    const position = { progress: 0 };
    const updatePencil = () => {
      const { progress } = position;
      const point = curve.getPointAtLength(length * progress);
      const direction = MotionPathPlugin.getPositionOnPath(rawPath, progress, true);
      const angle = 'angle' in direction ? direction.angle : 0;
      marker.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle})`);
    };
    const ctx = gsap.context(() => {
      gsap.set(curve, { strokeDasharray: `${length} ${length}`, strokeDashoffset: length });
      updatePencil();
      const sequence = gsap.timeline({
        scrollTrigger: { trigger: scene.current, start: 'top 38%', end: 'bottom 56%', scrub: true },
      });
      sequence.to(curve, { strokeDashoffset: 0, duration: 1, ease: 'none' }, 0);
      sequence.to(position, { progress: 1, duration: 1, ease: 'none', onUpdate: updatePencil }, 0);
      gsap.utils.toArray<HTMLElement>('[data-line-node]').forEach((node) => {
        gsap.fromTo(node, { opacity: .55, y: 10 }, {
          opacity: 1, y: 0, ease: 'none',
          scrollTrigger: { trigger: node, start: 'top 88%', end: 'top 62%', scrub: true },
        });
      });
    }, scene);
    return () => { ctx.revert(); marker.removeAttribute('transform'); };
  }, [kind]);

  const viewBox = kind === 'about' ? '0 0 140 600' : ['education', 'skills', 'honors', 'experience'].includes(kind) ? '0 0 220 720' : kind === 'contact' ? '0 0 1000 500' : '0 0 1000 220';
  return <section className={`line-scene line-${kind}`} ref={scene}>
    <svg className="story-line" viewBox={viewBox} preserveAspectRatio="none" aria-hidden="true">
      <path ref={path} d={paths[kind]} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
      <g ref={pencil} className="line-pencil">
        <path d="M-49-3H-11L0 0-11 3H-49Z" fill="#54364d" />
        <path d="M-11-3 0 0-11 3Z" fill="#c49a76" />
        <path d="M-3-.8 0 0-3 .8Z" fill="#372633"/>
      </g>
    </svg>
    {children}
  </section>;
}

export function DragPiece({ children, axis = 'xy', className = '' }: { children: ReactNode; axis?: 'x' | 'xy'; className?: string }) {
  const target = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!target.current) return;
    const element = target.current;
    const draggable = Draggable.create(element, {
      type: axis === 'x' ? 'x' : 'x,y', bounds: { minX: -80, maxX: 80, minY: -35, maxY: 35 }, zIndexBoost: false,
      onPress() {
        if (!reducedMotion()) gsap.fromTo(element, { rotation: -1.2 }, {
          rotation: 1.2, duration: .08, repeat: 3, yoyo: true, clearProps: 'rotation', overwrite: false,
        });
      },
      onDrag() { if (axis === 'xy' && !reducedMotion()) gsap.set(element, { rotation: gsap.utils.clamp(-8, 8, this.x / 16) }); },
      edgeResistance: .75,
    })[0];
    return () => { draggable.kill(); gsap.set(element, { clearProps: 'transform,touchAction,cursor' }); };
  }, [axis]);
  return <div className={`drag-piece ${className}`} ref={target} tabIndex={0} onKeyDown={(event) => {
    const offsets: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const move = offsets[event.key];
    if (!move || (axis === 'x' && move[1])) return;
    event.preventDefault();
    const element = event.currentTarget;
    const limit = (coordinate: 'x' | 'y', amount: number) =>
      gsap.utils.clamp(-56, 56, Number(gsap.getProperty(element, coordinate)) + amount * 12);
    gsap.set(element, { x: limit('x', move[0]), y: limit('y', move[1]) });
  }}>{children}</div>;
}
