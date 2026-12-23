import { motion } from 'framer-motion';
import gate from '../assets/web/gate.webp';
import gateTop from '../assets/web/gate-top.webp';
import doorL from '../assets/web/gate-door-l.webp';
import doorR from '../assets/web/gate-door-r.webp';
import { Divider } from './Decor';
import { text } from '../data/invitationConfig';

// Numbers = photo (941 x 1672) ke andar darwaze ki jagah, % mein.
const DOOR = { top: `${(660 / 1672) * 100}%`, height: `${(952 / 1672) * 100}%` };

function Door({ src, left, open }) {
  return (
    <motion.img
      src={src} alt="" initial={false}
      animate={{ rotateY: open ? (left ? -104 : 104) : 0 }}
      transition={{ delay: open ? 0.25 : 0, duration: 1.8, ease: [0.65, 0, 0.3, 1] }}
      className="absolute top-0 h-full"
      style={{ transformOrigin: left ? 'left' : 'right', [left ? 'left' : 'right']: 0, width: `${((left ? 275 : 277) / 552) * 100}%` }}
    />
  );
}

export default function Gate({ open, onOpen }) {
  const t = text.cover;
  return (
    <motion.section
      initial={false}
      animate={{ opacity: open ? 0 : 1 }}
      transition={{ delay: open ? 1.9 : 0, duration: 0.7 }}
      className="fixed inset-y-0 left-1/2 z-50 w-full max-w-[430px] -translate-x-1/2 overflow-hidden bg-[#c79a68]"
      style={{ pointerEvents: open ? 'none' : 'auto' }}
      aria-hidden={open}
      inert={open}
    >
      <motion.div
        initial={false}
        animate={{ scale: open ? 1.45 : 1 }}
        transition={{ delay: open ? 0.7 : 0, duration: 2, ease: 'easeIn' }}
        className="gate-stage"
        style={{ transformOrigin: '50% 68%' }}
      >
        <img src={gateTop} alt="" aria-hidden className="absolute bottom-[calc(100%-1px)] left-0 w-full -scale-y-100" />
        <img src={gate} alt="" className="absolute inset-0 h-full w-full" />
        <div className="absolute left-[21.04%] w-[58.66%]" style={{ ...DOOR, perspective: 900 }}>
          <motion.div initial={false} animate={{ opacity: open ? 1 : 0 }} transition={{ duration: 0.8, delay: open ? 0.2 : 0 }} className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 55%, #fffef2 0, #ffe27a 28%, #d8821f 68%, #5a2405 100%)' }} />
          <Door src={doorL} left open={open} />
          <Door src={doorR} open={open} />
        </div>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.2 }} className="absolute inset-x-0 top-[11.6%] h-[23%] text-center">
          <p className="absolute inset-x-0 top-[2%] font-display text-[5cqw] text-[#f3cb68]">{t.om}</p>
          <h1 className="gold-text absolute inset-x-0 top-[17%] text-[12.6cqw]">{t.title}</h1>
          <p className="gold-text absolute inset-x-0 top-[56%] text-[5.4cqw] whitespace-nowrap">{t.subtitle}</p>
          <Divider className="absolute inset-x-0 top-[78%] scale-75" />
          <p className="absolute inset-x-0 top-[84%] text-[4.4cqw] font-semibold text-amber-200">{t.tagline}</p>
        </motion.div>

        <motion.div initial={false} animate={{ opacity: open ? 0 : 1 }} className="absolute inset-x-0 top-[77%] flex justify-center">
          <button onClick={onOpen} className="gold-btn glow px-8 py-3 text-xl">{t.button}</button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
