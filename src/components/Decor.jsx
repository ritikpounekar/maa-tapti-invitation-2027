import { memo } from 'react';
import mandala from '../assets/web/mandala.webp';
import garland from '../assets/web/garland.webp';
import bell from '../assets/web/bell.webp';
import p1 from '../assets/web/petal1.webp';
import p2 from '../assets/web/petal2.webp';
import p3 from '../assets/web/petal3.webp';
import frieze from '../assets/web/frieze.webp';

export const Mandala = ({ className = '' }) => <img src={mandala} alt="" aria-hidden className={`pointer-events-none select-none ${className}`} />;

export function Divider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden>
      <span className="h-px w-16 bg-gradient-to-l from-[#b8862f] to-transparent" />
      <span className="size-2 rotate-45 bg-[#c89436] shadow-[0_0_0_2px_#f6dc97]" />
      <span className="h-px w-16 bg-gradient-to-r from-[#b8862f] to-transparent" />
    </div>
  );
}

// Dono taraf barabar ghanti aur mala, halka jhoolna.
export function Hangings({ garlandH = '34%', bellTop = '17%' }) {
  return ['left', 'right'].map((side) => (
    <div key={side} aria-hidden className="pointer-events-none absolute inset-0 z-30">
      <img src={garland} alt="" className="sway absolute -top-1 w-[6.5%]" style={{ [side]: '2.5%', height: garlandH }} />
      <img src={bell} alt="" className="sway absolute w-[11%]" style={{ [side]: '10%', top: 0, height: bellTop, objectFit: 'contain', objectPosition: 'bottom', animationDelay: '-2s' }} />
    </div>
  ));
}

// Falling pankhudiyan: sirf gulabi. Zyada/kam karne ke liye PETAL_COUNT badlein.
const PETAL_COUNT = 7;
const IMGS = [p1, p2, p3];
const PETALS = Array.from({ length: PETAL_COUNT }, (_, i) => ({ left: (i * 43 + 6) % 94, size: 10 + ((i * 5) % 7), dur: 13 + ((i * 3) % 7), delay: -((i * 3.7) % 17), img: IMGS[i % 3] }));

export const Petals = memo(function Petals() {
  return PETALS.map((p, i) => (
    <img key={i} src={p.img} alt="" aria-hidden className="petal" style={{ left: `${p.left}%`, width: p.size, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }} />
  ));
});

// Do pages ko jodne wali nakkashidar patti.
export const Frieze = () => <img src={frieze} alt="" aria-hidden className="frieze" />;
