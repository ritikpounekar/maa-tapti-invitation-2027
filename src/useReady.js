import { useEffect, useState } from 'react';
import gate from './assets/web/gate.webp';
import gateTop from './assets/web/gate-top.webp';
import doorL from './assets/web/gate-door-l.webp';
import doorR from './assets/web/gate-door-r.webp';
import { assets } from './data/invitationConfig';

// Pehla page tabhi dikhayein jab darwaze, murti aur font aa jayein (dheeme net par 8s se zyada nahi rukega)
export default function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const img = (src) => { const i = new Image(); i.src = src; return i.decode().catch(() => {}); };
    const all = Promise.all([
      ...[gate, gateTop, doorL, doorR, assets.murti].map(img),
      document.fonts?.load('32px "Rozha One"', 'माँ ताप्ती'),
      document.fonts?.load('600 16px "Noto Serif Devanagari"', 'निमंत्रण'),
    ]).catch(() => {});
    const limit = new Promise((r) => setTimeout(r, 8000));
    Promise.race([all, limit]).then(() => setReady(true));
  }, []);
  return ready;
}
