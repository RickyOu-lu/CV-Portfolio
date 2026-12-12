import { useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { prop } from './content';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

type EditorialTrailProps = {
  className: string;
  viewBox: string;
  curve: string;
  pencilArtwork?: boolean;
  start?: string;
  end?: string;
  pencilVisibility?: 'always' | 'after-start' | 'before-end';
  children?: ReactNode;
};

export function EditorialTrail({
  className, viewBox, curve, pencilArtwork = false, start = 'top 88%', end = 'clamp(bottom 40%)',
  pencilVisibility = 'always', children,
}: EditorialTrailProps) {
  const svg = useRef<SVGSVGElement>(null);
  const line = useRef<SVGPathElement>(null);
  const pencil = useRef<SVGGElement>(null);

  useLayoutEffect(() => {
    const stage = svg.current;
    const path = line.current;
    const marker = pencil.current;
    if (!stage || !path || !marker) return;
    const scene = stage.closest('section');
    if (!scene) return;

    const preferences = gsap.matchMedia();
    preferences.add('(prefers-reduced-motion: no-preference)', () => {
      const length = path.getTotalLength();
      const raw = MotionPathPlugin.getRawPath(path);
      MotionPathPlugin.cacheRawPathMeasurements(raw);
      const playhead = { progress: 0 };
      const render = () => {
        const point = path.getPointAtLength(length * playhead.progress);
        const direction = MotionPathPlugin.getPositionOnPath(raw, playhead.progress, true);
        const matrix = stage.getScreenCTM();
        if (!matrix) return;
        const angle = ('angle' in direction ? direction.angle : 0) * Math.PI / 180;
        const sx = Math.abs(matrix.a) || 1;
        const sy = Math.abs(matrix.d) || 1;
        const screenAngle = Math.atan2(Math.sin(angle) * sy, Math.cos(angle) * sx) * 180 / Math.PI;
        path.style.strokeWidth = String(1.5 / Math.sqrt(sx * sy));
        path.style.strokeDashoffset = String(length * (1 - playhead.progress));
        const hidden = (pencilVisibility === 'after-start' && playhead.progress === 0)
          || (pencilVisibility === 'before-end' && playhead.progress === 1);
        marker.style.opacity = hidden ? '0' : '1';
        marker.setAttribute('transform', `translate(${point.x} ${point.y}) scale(${1 / sx} ${1 / sy}) rotate(${screenAngle})`);
      };
      path.style.strokeDasharray = `${length} ${length}`;
      stage.dataset.motion = '';
      render();
      gsap.to(playhead, {
        progress: 1, ease: 'none', onUpdate: render,
        scrollTrigger: { trigger: scene, start, end, scrub: true, onRefresh: render },
      });
      return () => {
        path.style.removeProperty('stroke-width');
        path.style.removeProperty('stroke-dasharray');
        path.style.removeProperty('stroke-dashoffset');
        marker.removeAttribute('transform');
        marker.style.removeProperty('opacity');
        delete stage.dataset.motion;
      };
    });
    return () => preferences.revert();
  }, [curve, start, end, pencilVisibility]);

  return <svg ref={svg} className={`editorial-trail ${className}`} viewBox={viewBox} preserveAspectRatio="none" aria-hidden="true">
    <path className="trail-trace" d={curve} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
    <path ref={line} d={curve} fill="none" stroke="currentColor" strokeWidth=".9" />
    {children}
    <g ref={pencil} className="trail-pencil">
      {pencilArtwork ? <image href={prop('pencil')} width="118" height="129" x="-3.54" y="-2.58" transform="rotate(134)" /> : <>
      <path d="M-81-4.5Q-84-4.5-84-2V2Q-84 4.5-81 4.5H-14L0 0-14-4.5Z" fill="#51344f" />
      <path d="M-83-2H-14V0H-83Z" fill="#8e668c" />
      <path d="M-14-4.5 0 0-14 4.5-12 0Z" fill="#e5b790" />
      <path d="M-4-1.3 0 0-4 1.3Z" fill="#372533" />
      </>}
    </g>
  </svg>;
}
