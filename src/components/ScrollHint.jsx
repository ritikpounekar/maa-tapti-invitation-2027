import { useEffect, useState } from 'react';

// 4 second ruke rahein aur neeche content baaki ho to dikhta hai
export default function ScrollHint({ active }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!active) return setShow(false);
    let id;
    const more = () => window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 40;
    const reset = () => {
      setShow(false);
      clearTimeout(id);
      id = setTimeout(function check() {
        // naam likhte waqt ya photo khuli ho to na dikhayein
        if (document.activeElement?.tagName === 'INPUT' || document.querySelector('[role=dialog]')) id = setTimeout(check, 4000);
        else setShow(more());
      }, 4000);
    };
    const events = ['scroll', 'touchstart', 'wheel', 'keydown', 'pointerdown'];
    const onEvent = (e) => { if (!e.target.closest?.('.scroll-hint')) reset(); };
    events.forEach((n) => window.addEventListener(n, onEvent, { passive: true }));
    reset();
    return () => { clearTimeout(id); events.forEach((n) => window.removeEventListener(n, onEvent)); };
  }, [active]);

  const next = () => {
    setShow(false);
    const step = [...document.querySelectorAll('main section, [data-step]')].map((el) => el.getBoundingClientRect().top).find((top) => top > 60);
    window.scrollBy({ top: Math.min(step ?? Infinity, window.innerHeight * 0.8), behavior: 'smooth' });
  };

  if (!show) return null;
  return <button onClick={next} className="scroll-hint gold-btn">↓ नीचे और भी जानकारी एवं सहयोगी हैं • स्क्रॉल करें</button>;
}
