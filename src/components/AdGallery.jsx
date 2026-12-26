import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Phone, X } from 'lucide-react';
import { Divider } from './Decor';
import { ads } from '../data/advertisements';
import { credit, text } from '../data/invitationConfig';

const t = text.ads;
// CTA card hamesha aakhri
const slides = [...ads, { id: 'cta', cta: true, name: t.ctaTitle }];
// ek chakkar mein kam se kam 3 card, taaki loop mein gap na aaye
const set = Array.from({ length: Math.ceil(3 / slides.length) }, () => slides).flat();

function Cta() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-gold bg-gradient-to-b from-[#8a1c12] to-[#4c0b08] px-3 py-2 text-center text-[#fff3d0] shadow-[inset_0_0_0_3px_#4c0b08,inset_0_0_0_4px_#e9bd5c]">
      <p className="font-display text-[19px] leading-7 text-amber-300">{t.ctaTitle}</p>
      <p className="text-[11.5px] leading-[1.55]">{t.ctaBody}</p>
      <p className="gold-btn px-3 py-1 text-[12.5px] leading-5">{t.ctaContact} {credit.phone}</p>
      <p className="font-display text-base text-amber-200">{t.ctaTag}</p>
    </div>
  );
}

function Lightbox({ index, setIndex }) {
  const s = slides[index];
  const x = useRef(0);
  const move = (d) => setIndex((i) => (i + d + slides.length) % slides.length);
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') setIndex(null);
      if (e.key === 'ArrowLeft') move(-1);
      if (e.key === 'ArrowRight') move(1);
    };
    window.addEventListener('keydown', key);
    document.documentElement.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.documentElement.style.overflow = ''; };
  }, []);
  const btn = 'grid size-11 place-items-center rounded-full border-2 border-gold bg-[#4c0b08] text-amber-200';
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={s.name} className="fixed inset-0 z-[80] flex flex-col items-center justify-center gap-4 bg-black/95 p-3"
      onClick={() => setIndex(null)} onTouchStart={(e) => { x.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - x.current; if (Math.abs(d) > 60) move(d < 0 ? 1 : -1); }}>
      <button autoFocus aria-label="बंद करें" className={`${btn} absolute top-3 right-3`} onClick={() => setIndex(null)}><X /></button>
      <div className="flex w-full max-w-3xl justify-center" onClick={(e) => e.stopPropagation()}>
        {s.cta ? <div className="h-[380px] w-full max-w-[360px]"><Cta /></div> : <img src={s.src} alt={s.name} className="max-h-[70svh] w-full object-contain" />}
      </div>
      <div className="flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
        <button aria-label="पिछला" className={btn} onClick={() => move(-1)}><ChevronLeft /></button>
        <a href={`tel:+91${s.cta ? credit.phone : s.phone}`} className="gold-btn flex items-center gap-2 px-5 py-2"><Phone size={16} />{t.call}</a>
        <button aria-label="अगला" className={btn} onClick={() => move(1)}><ChevronRight /></button>
      </div>
    </div>,
    document.body,
  );
}

export default function AdGallery() {
  const [index, setIndex] = useState(null);
  const box = useRef(null);
  const hold = useRef(0); // is samay tak auto scroll ruka rahe
  const open = useRef(false);
  open.current = index !== null;
  const pause = () => { hold.current = performance.now() + 2500; };

  useEffect(() => {
    const el = box.current;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let id, last = 0, pos = 0;
    const tick = (now) => {
      const one = el.scrollWidth / 3;
      const dt = Math.min(now - (last || now), 50);
      last = now;
      if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft; // haath se swipe hua
      if (!still && !open.current && now > hold.current) pos += dt * 0.04;
      if (pos >= one * 2) pos -= one;
      if (pos < one * 0.5) pos += one;
      el.scrollLeft = pos;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="relative py-5">
      <h2 className="font-display text-2xl text-maroon">{t.heading}</h2>
      <p className="px-6 text-sm leading-6 font-semibold text-sandal">{t.sub}</p>
      <Divider className="my-2" />
      <div ref={box} className="ad-strip flex overflow-x-auto py-3" onPointerDown={pause} onPointerMove={pause} onTouchStart={pause} onTouchMove={pause} onTouchEnd={pause} onWheel={pause}>
        {[0, 1, 2].map((copy) => set.map((s, i) => (
          <div key={`${copy}-${s.id}-${i}`} className="card3d mr-3 flex h-[310px] w-[290px] shrink-0 flex-col p-2" aria-hidden={copy !== 1}>
            <button className="min-h-0 flex-1" tabIndex={copy === 1 ? 0 : -1} aria-label={`${s.name} बड़ा देखें`} onClick={() => setIndex(slides.indexOf(s))}>
              {s.cta ? <Cta /> : <img src={s.src} alt={s.name} fetchPriority="low" decoding="async" draggable="false" className="h-full w-full rounded-lg object-contain" />}
            </button>
            {!s.cta && (
              <div className="pt-1">
                <p className="truncate font-display text-lg text-maroon">{s.name}</p>
                {s.phone && <a href={`tel:+91${s.phone}`} tabIndex={copy === 1 ? 0 : -1} className="text-sm font-bold text-sandal">{s.phone}</a>}
                {s.link && <a href={s.link} target="_blank" rel="noreferrer" className="ml-3 text-sm font-bold text-maroon underline">वेबसाइट</a>}
              </div>
            )}
          </div>
        )))}
      </div>
      {index !== null && <Lightbox index={index} setIndex={setIndex} />}
    </div>
  );
}
