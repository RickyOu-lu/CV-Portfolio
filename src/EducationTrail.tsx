import { useLayoutEffect, useState } from 'react';
import { EditorialTrail } from './EditorialTrail';

export const educationEntry = .39;
export const educationHandoff = '48%';

type Point = { x: number; y: number };
type Geometry = { viewBox: string; curve: string; points: Point[] };

export function EducationTrail({ chapter }: { chapter: HTMLElement | null }) {
  const [geometry, setGeometry] = useState<Geometry>();
  useLayoutEffect(() => {
    const section = chapter;
    if (!section) return;
    const anchors = [...section.querySelectorAll<HTMLElement>('.education-anchor')];
    if (anchors.length !== 2) return;
    const measure = () => {
      const box = section.getBoundingClientRect();
      const points = anchors.map((anchor) => {
        const point = anchor.getBoundingClientRect();
        return { x: point.left - box.left, y: point.top - box.top };
      });
      const [first, second] = points;
      const width = box.width;
      const height = box.height;
      const start = width * educationEntry;
      const bend = Math.min(width * .043, 72);
      const middle = second.y - first.y;
      const finish = height - second.y;
      const curve = `M${start} 0
        C${start + bend * .6} ${first.y * .24} ${first.x - bend * .18} ${first.y * .54} ${first.x} ${first.y}
        C${first.x + bend * .36} ${first.y + middle * .48} ${second.x - bend * 1.14} ${second.y - middle * .42} ${second.x} ${second.y}
        C${second.x + bend * .85} ${second.y + finish * .31} ${second.x - bend * 1.62} ${second.y + finish * .56} ${second.x - bend * .92} ${second.y + finish * .81}
        S${second.x + bend * 1.58} ${height - finish * .08} ${second.x + bend * .74} ${height - finish * .20}
        S${Math.max(2, second.x - bend * 1.28)} ${height - finish * .025} ${Math.max(0, second.x - bend * 2.2)} ${height}`;
      setGeometry((previous) => previous?.curve === curve ? previous : { viewBox: `0 0 ${width} ${height}`, curve, points });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    for (const anchor of anchors) {
      const row = anchor.closest('li');
      if (row) observer.observe(row);
    }
    return () => observer.disconnect();
  }, [chapter]);

  if (!geometry) return <svg className="editorial-trail chapter-trail education-curve"
    viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
    <path className="trail-trace" d={`M${1000 * educationEntry} 0C465 115 466 215 439 330S397 440 419 611 380 751 386 860 485 932 432 887 369 982 316 1000`}
      fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
  </svg>;
  return <EditorialTrail className="chapter-trail education-curve" viewBox={geometry.viewBox} curve={geometry.curve}
    pencilArtwork start={`top ${educationHandoff}`} pencilVisibility="after-start">
    {geometry.points.map(({ x, y }) => <circle key={y} cx={x} cy={y} r="8"
      fill="#fcf5f1" stroke="#724679" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />)}
  </EditorialTrail>;
}
