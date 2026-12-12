import { useId } from 'react';

const branches = [
  { tip: [35, 18], bend: [156, 178], tilt: -31, count: 8 },
  { tip: [91, 8], bend: [164, 147], tilt: -24, count: 9 },
  { tip: [127, 42], bend: [184, 157], tilt: -23, count: 7 },
  { tip: [40, 75], bend: [129, 180], tilt: -42, count: 7 },
  { tip: [74, 105], bend: [153, 190], tilt: -47, count: 6 },
];

export function BotanicalSprig({ className }: { className: string }) {
  const id = useId();
  return <svg className={className} viewBox="0 0 244 260" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-flower`} x2="1" y2="1">
        <stop stopColor="#c9a2ce" /><stop offset=".44" stopColor="#9165a3" /><stop offset="1" stopColor="#614279" />
      </linearGradient>
      <linearGradient id={`${id}-leaf`} x2="1" y2="1">
        <stop stopColor="#9a9364" /><stop offset="1" stopColor="#5c6647" />
      </linearGradient>
    </defs>
    <g stroke="#7c7350" strokeWidth="2" fill="none" strokeLinecap="round">
      {branches.map(({ tip: [x, y], bend: [bx, by] }) => <path key={x} d={`M230 247Q${bx} ${by} ${x} ${y}`} />)}
    </g>
    <g fill={`url(#${id}-leaf)`} stroke="#626547" strokeWidth=".55">
      <path d="M208 229q-38-11-57-40 39 9 57 40ZM212 228q-22-35-15-62 16 25 15 62ZM224 238q-38-16-68-8 28 10 68 8ZM188 205q-10-25-25-37 5 23 25 37Z" />
    </g>
    {branches.map(({ tip: [x, y], bend: [bx, by], tilt, count }) => <g key={x} fill={`url(#${id}-flower)`} stroke="#724b83" strokeWidth=".45">
      {Array.from({ length: count }, (_, index) => {
        const t = .02 + index * .047;
        const u = 1 - t;
        const px = u * u * x + 2 * u * t * bx + t * t * 230;
        const py = u * u * y + 2 * u * t * by + t * t * 247;
        const scale = .61 + index * .075;
        return <g key={index} transform={`translate(${px} ${py}) rotate(${tilt}) scale(${scale})`}>
          <ellipse cx="-5" cy="0" rx="3.5" ry="8" transform="rotate(-35 -5 0)" />
          <ellipse cx="4.5" cy="-3" rx="3.8" ry="8.6" transform="rotate(29 4.5 -3)" />
          <ellipse cx="-.2" cy="-4" rx="3.4" ry="7.3" transform="rotate(-8 -.2 -4)" />
        </g>;
      })}
    </g>)}
  </svg>;
}

export function InkFlourish({ className }: { className: string }) {
  return <svg className={className} viewBox="0 0 260 88" fill="none" aria-hidden="true">
    <path d="M3 77C80 100 156 60 230 22" stroke="currentColor" strokeWidth="1.3" />
    <path d="M232 2c2 15 5 19 20 21-15 3-18 7-20 22-2-15-5-19-20-22 15-2 18-6 20-21Z" fill="currentColor" />
    <path d="m224 15 16 16m0-16-16 16" stroke="currentColor" strokeWidth="1.4" />
  </svg>;
}
