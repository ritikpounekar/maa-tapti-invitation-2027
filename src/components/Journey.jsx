import { motion } from 'framer-motion';
import { MessageCircle, Phone, RotateCcw, MapPin } from 'lucide-react';
import { Divider, Frieze, Mandala } from './Decor';
import Ticker from './Ticker';
import AdGallery from './AdGallery';
import NameShare from './NameShare';
import Workers from './Workers';
import lotus from '../assets/web/lotus.webp';
import { assets, contact, credit, text } from '../data/invitationConfig';

const wa = (n, msg) => `https://wa.me/91${n}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
const tel = (n) => `tel:+91${n}`;
function Place({ lines, className }) {
  return (
    <div className={`absolute rounded-xl bg-ivory/90 px-3 py-1.5 text-center font-display leading-6 text-maroon shadow-lg ${className}`}>
      <MapPin size={14} className="mx-auto" />
      {lines.map((l) => <p key={l}>{l}</p>)}
    </div>
  );
}

// Ek padaav se agle padaav ko jodne wali rekha.
function Link({ label }) {
  return (
    <div className="flex flex-col items-center py-2">
      <span className="h-7 border-l-2 border-dashed border-[#b8862f]" />
      <span className="size-2.5 rotate-45 bg-[#c89436] shadow-[0_0_0_3px_#f6dc97]" />
      {label && <p className="mt-2 font-display text-xl text-maroon">{label}</p>}
    </div>
  );
}

export default function Journey({ onReplay }) {
  const t = text.journey;
  return (
    <section className="screen parchment overflow-hidden pb-[calc(2rem+env(safe-area-inset-bottom))] text-center">
      <Ticker reverse />
      <Frieze />
      <div className="relative h-80 overflow-hidden">
        <motion.img src={assets.ghat} alt="मुलताई ताप्ती सरोवर घाट" className="h-full w-full object-cover" style={{ objectPosition: '30% 50%' }} initial={{ scale: 1.2 }} whileInView={{ scale: 1, objectPosition: '55% 50%' }} viewport={{ once: true }} transition={{ duration: 9, ease: 'easeOut' }} />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#faeecf] to-transparent" />
        <Place lines={t.from} className="top-16 left-3" />
        <img src={lotus} alt="" aria-hidden className="absolute bottom-0 left-1 w-20" />
      </div>

      <Link label={t.path} />

      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 py-4">
        {assets.gallery.map((src, i) => (
          <img key={i} src={src} alt="पदयात्रा के दर्शन" loading="lazy" className="h-40 w-52 shrink-0 snap-center rounded-xl border-2 border-gold object-cover shadow-lg" />
        ))}
      </div>

      <div data-step><AdGallery /></div>

      <Link />
      <div className="relative h-60 overflow-hidden">
        <motion.img src={assets.surat} alt="सूरत समुद्र संगम" loading="lazy" className="h-full w-full object-cover" initial={{ scale: 1.15, objectPosition: '20% 50%' }} whileInView={{ scale: 1, objectPosition: '45% 50%' }} viewport={{ once: true }} transition={{ duration: 8, ease: 'easeOut' }} />
        <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#faeecf] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#faeecf] to-transparent" />
        <Place lines={t.to} className="right-3 bottom-8" />
        <span className="absolute right-2 bottom-1 text-[10px] text-sandal/80">{t.artNote}</span>
      </div>

      <div className="relative px-5">
        <Mandala className="absolute top-0 left-1/2 w-full -translate-x-1/2 opacity-[.09]" />
        <p className="relative text-[17px] leading-8 font-semibold text-sandal">{t.closing}</p>
        <img src={assets.poster} alt="निमंत्रण पत्रिका" loading="lazy" className="relative mx-auto mt-4 w-[88%] rounded-lg border-4 border-gold shadow-xl" />
        <Divider className="my-4" />
        <h3 data-step className="px-7 font-display text-lg leading-7 text-[#9a6418]">{contact.heading}</h3>
        <ul className="relative mt-2 grid grid-cols-2 gap-px overflow-hidden rounded-xl border-2 border-gold bg-gold/60">
          {contact.members.map((m, i) => (
            <li key={m.name} className={`bg-[#fffaec] px-1.5 py-2 ${i === 0 ? 'col-span-2' : ''}`}>
              {m.role && <p className="text-xs font-bold text-sandal">{m.role}</p>}
              <p className={`font-display leading-7 text-maroon ${i === 0 ? 'text-xl' : 'text-base'}`}>{m.name}</p>
              <p className="flex justify-center gap-3 text-base font-bold text-sandal">
                {m.phones.map((n) => <a key={n} href={tel(n)} className="py-0.5 whitespace-nowrap tabular-nums">{n}</a>)}
              </p>
            </li>
          ))}
        </ul>
        <div className="relative mt-3 grid grid-cols-[1.5fr_1fr] gap-2">
          <a href={wa(contact.members[0].phones[0], contact.whatsappMessage)} target="_blank" rel="noreferrer" className="wa-btn px-1 py-2.5 text-[13px] whitespace-nowrap">
            <MessageCircle size={16} />{contact.whatsappLabel}
          </a>
          <a href={tel(contact.members[0].phones[0])} className="gold-btn flex items-center justify-center gap-1.5 py-2.5 text-[13px]"><Phone size={15} />{contact.callLabel}</a>
        </div>
        <Workers />
        <NameShare />
        <div className="relative mt-4 flex">
          <button onClick={onReplay} className="mx-auto mt-1 flex items-center gap-1.5 text-sm font-semibold text-maroon underline underline-offset-4">
            <RotateCcw size={15} />{t.replay}
          </button>
        </div>
      </div>

      <div data-step className="mx-5 mt-8 rounded-xl border-2 border-gold bg-[#fffaec] p-3 shadow-lg">
        <h3 className="font-display text-lg leading-7 text-maroon">📲 Instagram पर भी निमंत्रण देखें</h3>
        <p className="mt-1 text-[13px] leading-5 font-semibold text-sandal">हमारी रील को Like और Share करें, ताकि अधिक से अधिक श्रद्धालुओं तक माँ ताप्ती का निमंत्रण पहुँचे।</p>
        <a href="https://www.instagram.com/reel/DhiTJALoHCi/" target="_blank" rel="noreferrer" className="gold-btn mt-3 block py-2.5">रील देखें • Like &amp; Share करें</a>
      </div>

      <footer className="mx-5 mt-6 rounded-xl border-2 border-gold p-1">
        <div className="rounded-lg border border-gold/70 px-2 py-3 text-[13px] text-sandal">
          <p className="font-bold">{credit.lines[0]}</p>
          <p>{credit.lines[1]}</p>
          <p className="mt-1">
            Contact: <a href={wa(credit.phone)} target="_blank" rel="noreferrer" className="font-bold text-maroon underline">{credit.phone}</a>
            <a href={tel(credit.phone)} aria-label="Call" className="ml-2 inline-grid size-7 place-items-center rounded-full border border-gold align-middle text-maroon"><Phone size={13} /></a>
          </p>
        </div>
      </footer>
    </section>
  );
}
