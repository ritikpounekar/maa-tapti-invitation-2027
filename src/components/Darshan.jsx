import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import top from '../assets/web/royal-top.webp';
import pillarL from '../assets/web/royal-pillar-l.webp';
import pillarR from '../assets/web/royal-pillar-r.webp';
import cornerL from '../assets/web/royal-corner-l.webp';
import cornerR from '../assets/web/royal-corner-r.webp';
import { assets, text } from '../data/invitationConfig';

export default function Darshan({ open, onNext }) {
  const t = text.darshan;
  const show = (delay) => ({ initial: false, animate: open ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }, transition: { delay: open ? delay : 0, duration: 0.8 } });
  return (
    <section className="screen royal flex h-svh min-h-[600px] flex-col overflow-hidden">
      <div className="rays absolute top-[45%] left-1/2 -mt-[380px] -ml-[380px] size-[760px]" />

      {/* sunehri chhat, toran aur ghantiyan */}
      <div className="relative z-20 w-full shrink-0">
        <img src={top} alt="" aria-hidden className="block w-full" />
        <motion.h2 {...show(1.3)} className="absolute inset-x-0 top-[59%] text-center"><span className="gold-text text-[clamp(22px,7cqw,31px)] whitespace-nowrap">{t.jai}</span></motion.h2>
      </div>

      <div className="relative min-h-0 flex-1">
        <img src={pillarL} alt="" aria-hidden className="absolute -top-[3%] left-0 h-[106%] w-[17%]" />
        <img src={pillarR} alt="" aria-hidden className="absolute -top-[3%] right-0 h-[106%] w-[17%]" />
        <div className="water absolute inset-x-0 -bottom-8 h-[24%]" />
        <div className="shimmer absolute inset-x-4 -bottom-3 h-[17%]" />
        {[0, 1.2, 2.4].map((d) => <span key={d} className="ripple bottom-[-4%] h-[12%] w-[80%]" style={{ animationDelay: `${d}s` }} />)}
        <motion.img
          src={assets.murti}
          alt="माँ ताप्ती के दिव्य दर्शन"
          initial={false}
          animate={open ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
          transition={{ delay: open ? 1 : 0, duration: 1.8, ease: 'easeOut' }}
          className="absolute bottom-0 left-1/2 z-10 h-[calc(100%+22px)] w-full object-contain object-bottom drop-shadow-[0_0_18px_#ffd873]"
          style={{ x: '-50%' }}
        />
      </div>

      <img src={cornerL} alt="" aria-hidden className="pointer-events-none absolute bottom-0 left-0 w-[29%]" />
      <img src={cornerR} alt="" aria-hidden className="pointer-events-none absolute right-0 bottom-0 w-[29%]" />

      <motion.div {...show(1.7)} className="relative z-20 px-3 pt-3 pb-3 text-center">
        <h3 className="gold-text text-[clamp(30px,9.6vw,38px)]">{t.title1}</h3>
        <p className="gold-text -mt-2 text-[clamp(20px,6.6vw,27px)]">{t.title2}</p>
        <div className="mt-2 flex justify-center gap-2.5">
          {t.badges.map((b) => <span key={b} className="badge">{b}</span>)}
        </div>
        <button onClick={onNext} className="glow mx-auto mt-2 flex flex-col items-center text-amber-200">
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}><ChevronDown size={26} strokeWidth={3} /></motion.span>
          <span className="text-xs">{t.scroll}</span>
        </button>
      </motion.div>
    </section>
  );
}
