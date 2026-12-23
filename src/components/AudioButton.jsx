import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';
import { text } from '../data/invitationConfig';

export default function AudioButton({ playing, showHint, onToggle }) {
  return (
    <div className="fixed z-[60]" style={{ top: 'max(12px, env(safe-area-inset-top))', right: 'max(12px, calc(50vw - 203px))' }}>
      {showHint && !playing && (
        <motion.button
          onClick={onToggle}
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="absolute top-11 right-0 whitespace-nowrap rounded-full border border-gold bg-black/75 px-3 py-1 text-[11px] text-amber-100"
        >
          {text.cover.musicHint}
        </motion.button>
      )}
      <button onClick={onToggle} aria-label={playing ? 'संगीत बंद करें' : 'संगीत चालू करें'} aria-pressed={playing} className="relative grid size-9 place-items-center rounded-full border-2 border-amber-200/90 bg-amber-700/65 text-amber-50 shadow-lg backdrop-blur">
        {playing && (
          <motion.span className="absolute inset-0 rounded-full border-2 border-amber-300" animate={{ scale: [1, 1.7], opacity: [0.9, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} />
        )}
        {playing ? <Volume2 size={17} /> : <VolumeX size={17} />}
      </button>
    </div>
  );
}
