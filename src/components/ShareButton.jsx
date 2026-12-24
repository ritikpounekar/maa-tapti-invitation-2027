import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Share2, X } from 'lucide-react';
import { share, siteUrl } from '../data/invitationConfig';

const enc = encodeURIComponent;
const full = `${share.message}\n${siteUrl}`;

export default function ShareButton() {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');
  const file = useRef(null);

  const show = () => {
    setOpen(true);
    setNote('');
    // photo pehle se la kar rakhein, taaki share turant khule
    fetch('/og-preview.jpg').then((r) => (r.ok ? r.blob() : null)).then((b) => {
      if (b?.type.startsWith('image/')) file.current = new File([b], 'maa-tapti-nimantran.jpg', { type: b.type });
    }).catch(() => {});
  };

  const copy = async (msg) => {
    try { await navigator.clipboard.writeText(full); setNote(msg); }
    catch { setNote(`यह लिंक कॉपी करें: ${siteUrl}`); }
  };

  const native = async (app) => {
    const data = { title: share.title, text: full };
    if (file.current && navigator.canShare?.({ files: [file.current] })) data.files = [file.current];
    if (!navigator.share) return copy(`निमंत्रण कॉपी हो गया। अब ${app} खोलकर पेस्ट करें।`);
    try { await navigator.share(data); }
    catch (e) { if (e.name !== 'AbortError') copy(`निमंत्रण कॉपी हो गया। अब ${app} खोलकर पेस्ट करें।`); }
  };

  const links = [
    ['WhatsApp', `https://wa.me/?text=${enc(full)}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${enc(siteUrl)}`],
    ['Telegram', `https://t.me/share/url?url=${enc(siteUrl)}&text=${enc(share.message)}`],
  ];
  const item = 'card3d block px-2 py-2.5 text-center text-sm font-bold text-maroon';

  return (
    <>
      <button onClick={show} className="share-btn"><Share2 size={19} className="shrink-0" />{share.label}</button>
      {open && createPortal(
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/60" onClick={() => setOpen(false)}>
          <div role="dialog" aria-modal="true" aria-label={share.sheetTitle} onClick={(e) => e.stopPropagation()} className="parchment w-full max-w-[430px] rounded-t-2xl border-t-4 border-gold p-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-display text-xl text-maroon">{share.sheetTitle}</p>
              <button aria-label="बंद करें" onClick={() => setOpen(false)} className="text-maroon"><X /></button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {links.map(([n, href]) => <a key={n} href={href} target="_blank" rel="noreferrer" className={item}>{n}</a>)}
              <button className={item} onClick={() => native('Instagram')}>Instagram</button>
              <button className={item} onClick={() => native('Snapchat')}>Snapchat</button>
              <button className={item} onClick={() => native('कोई भी ऐप')}>अन्य ऐप</button>
            </div>
            <button className={`${item} mt-3 w-full`} onClick={() => copy('निमंत्रण और लिंक कॉपी हो गया।')}>लिंक कॉपी करें</button>
            <p role="status" className="mt-2 text-center text-[13px] font-semibold break-words text-sandal">{note || share.hint}</p>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
