import { forwardRef, useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { CalendarDays, Flag, Clock3, Footprints, Map, Tent, Route } from 'lucide-react';
import { Divider, Frieze, Mandala } from './Decor';
import scroll from '../assets/web/scroll.webp';
import wall from '../assets/web/wall.webp';
import lotus from '../assets/web/lotus.webp';
import Ticker from './Ticker';
import { details, text } from '../data/invitationConfig';

const ICONS = { calendar: CalendarDays, flag: Flag, clock: Clock3, foot: Footprints, map: Map, tent: Tent, route: Route };

function CountUp({ to }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [seen, to]);
  return <span ref={ref} className="tabular-nums">{n}</span>;
}

const reveal = { initial: { opacity: 0, y: 26 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.4 }, transition: { duration: 0.6 } };

export default forwardRef(function Details(_, ref) {
  return (
    <section ref={ref} className="screen overflow-hidden px-4 pt-14 pb-20" style={{ background: `linear-gradient(180deg, #43070633, #43070655), url(${wall}) top center / 100% auto repeat-y, #5a2a0a` }}>
      <div className="relative -mx-4 -mt-14 mb-6"><Frieze /><Ticker heading={text.ads.tickerHeading} /></div>
      <div className="scroll-paper relative" style={{ borderImageSource: `url(${scroll})` }}>
        <Mandala className="absolute top-1/2 left-1/2 w-full -translate-x-1/2 -translate-y-1/2 opacity-[.07]" />
        <motion.p {...reveal} className="relative px-2 pt-2 text-center text-[17px] leading-8 font-semibold text-sandal">{text.invite.message}</motion.p>
        <Divider className="my-4" />
        <h2 className="relative mb-4 text-center font-display text-3xl text-maroon">{text.invite.heading}</h2>
        <div className="relative grid grid-cols-2 gap-x-3 gap-y-4">
          {details.map((d) => {
            const Icon = ICONS[d.icon];
            return (
              <motion.div key={d.label} {...reveal} className={`card3d px-2 py-2.5 text-center ${d.half ? '' : 'col-span-2'}`}>
                <p className="flex items-center justify-center gap-1.5 text-sm text-[#9a6418]"><Icon size={15} />{d.label}:</p>
                <p className={`font-bold text-maroon ${d.half ? 'whitespace-nowrap text-[clamp(12.5px,3.7vw,15px)]' : 'text-lg'} ${d.half && d.count ? '!text-2xl' : ''}`}>
                  {d.value ?? (<>{d.prefix}<CountUp to={d.count} />{d.suffix}</>)}
                </p>
              </motion.div>
            );
          })}
        </div>
        {text.notice.show && (
          <div className="relative mt-5 divide-y divide-gold/60 rounded-xl border-2 border-gold bg-[#fffaec] px-3 py-1 text-center text-sm leading-6 font-semibold text-maroon shadow-[inset_0_0_0_3px_#fffaec,inset_0_0_0_4px_#e9bd5c]">
            {text.notice.lines.map((l) => <p key={l} className="py-2">{l}</p>)}
          </div>
        )}
        <Divider className="mt-5" />
      </div>
      <img src={lotus} alt="" aria-hidden className="pointer-events-none absolute -right-5 bottom-10 w-24" />
      <img src={lotus} alt="" aria-hidden className="pointer-events-none absolute bottom-10 -left-5 w-24 -scale-x-100" />
    </section>
  );
});
