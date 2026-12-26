import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import AudioButton from './components/AudioButton';
import Gate from './components/Gate';
import Darshan from './components/Darshan';
import Details from './components/Details';
import Journey from './components/Journey';
import ScrollHint from './components/ScrollHint';
import useReady from './useReady';
import { Petals } from './components/Decor';
import { assets, timers } from './data/invitationConfig';

const DOOR_MS = 2600;

export default function App() {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hint, setHint] = useState(false);
  const audio = useRef(null);
  const details = useRef(null);
  const ready = useReady();

  const play = useCallback(() => {
    audio.current?.play().then(() => setHint(false)).catch(() => setHint(true));
  }, []);

  const toggle = () => (audio.current.paused ? play() : audio.current.pause());

  const openGate = useCallback(() => {
    setOpen(true);
    play();
  }, [play]);

  // 1) 5 second tak tap nahi hua to darwaze khud khulein
  useEffect(() => {
    if (open || !ready) return;
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
    const id = setTimeout(openGate, timers.autoOpenMs);
    return () => {
      clearTimeout(id);
      document.documentElement.style.overflow = '';
    };
  }, [open, openGate, ready]);

  // 2) Darshan par ruke rahein to aage scroll; koi bhi touch/scroll ise cancel karta hai
  useEffect(() => {
    if (!open) return;
    const events = ['touchstart', 'pointerdown', 'wheel', 'keydown', 'scroll'];
    let id;
    const cancel = () => {
      clearTimeout(id);
      events.forEach((e) => window.removeEventListener(e, cancel));
    };
    events.forEach((e) => window.addEventListener(e, cancel, { passive: true }));
    id = setTimeout(() => {
      cancel();
      details.current?.scrollIntoView({ behavior: 'smooth' });
    }, DOOR_MS + timers.autoScrollMs);
    return cancel;
  }, [open]);

  const replay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // upar pahunchne ke baad darwaze band; phir 5 sec wala timer dobara chalta hai
    const started = Date.now();
    const wait = () => {
      if (window.scrollY < 5 || Date.now() - started > 2500) {
        setOpen(false);
        setTimeout(openGate, 2200);
      } else requestAnimationFrame(wait);
    };
    wait();
  };

  return (
    <MotionConfig reducedMotion="user">
      <audio ref={audio} src={assets.song} loop preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <AudioButton playing={playing} showHint={hint} onToggle={toggle} />
      <Petals />
      <ScrollHint active={open} />
      {ready ? <Gate open={open} onOpen={openGate} /> : <div className="loader" role="status"><span>ॐ</span><p>॥ जय माँ ताप्ती ॥</p></div>}
      <main className="phone">
        <Darshan open={open} onNext={() => details.current?.scrollIntoView({ behavior: 'smooth' })} />
        <Details ref={details} />
        <Journey onReplay={replay} />
      </main>
    </MotionConfig>
  );
}
