import { useEffect, useRef, useState } from 'react';

const URL_ = 'https://maa-tapti-padyatra-nimantran-2027.vercel.app';

const buildMessage = (raw) => {
  const name = raw.replace(/[*\n]/g, '').trim();
  const from = name ? `*${name}* की ओर से` : 'सूर्यपुत्री माँ ताप्ती के पावन आशीर्वाद से';
  return `॥ जय माँ ताप्ती ॥ 🙏🏻🚩

${from} आपको एवं आपके परिवार को माँ ताप्ती की इस पावन यात्रा में सादर आमंत्रण एवं हार्दिक शुभकामनाएँ।

*माँ ताप्ती सम्पूर्ण परिक्रमा पदयात्रा 2027*
02 जनवरी से 04 मार्च 2027 — मुलताई से सूरत तक
(शुभारंभ पूजन: 01 जनवरी 2027, शाम 4 बजे)

✨ *माँ ताप्ती के इस दिव्य निमंत्रण को यहाँ देखें*:
👉🏻 ${URL_}

🌸 आप भी इस *दिव्य निमंत्रण* को खोलें, अपना *शुभ नाम लिखें* और अपनी ओर से अपने *परिवार एवं मित्रों* तक पहुँचाएँ और उन्हें आमंत्रित करें।`;
};

// purane phone par clipboard API na ho to textarea wala tareeka
async function copyText(msg) {
  try {
    await navigator.clipboard.writeText(msg);
    return true;
  } catch {
    const t = document.createElement('textarea');
    t.value = msg;
    t.readOnly = true;
    t.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand('copy');
    t.remove();
    return ok;
  }
}

export default function NameShare() {
  const [name, setName] = useState('');
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  const message = buildMessage(name);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    if (!(await copyText(message))) return;
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };
  const share = async () => {
    if (!navigator.share) return copy();
    try {
      await navigator.share({ title: 'माँ ताप्ती परिक्रमा 2027', text: message });
    } catch (e) {
      if (e.name !== 'AbortError') copy();
    }
  };

  return (
    <div data-step className="relative mt-5 rounded-xl border-2 border-gold bg-[#fffaec] p-3 shadow-lg">
      <h3 className="font-display text-xl text-maroon">🌺 अपने नाम से निमंत्रण भेजें</h3>
      <p className="mt-1 text-[13px] leading-5 font-semibold text-sandal">अपना शुभ नाम लिखें और माँ ताप्ती का यह पावन निमंत्रण अपने परिवार एवं मित्रों तक पहुँचाएँ।</p>
      <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="name" aria-label="आपका नाम" placeholder="यहाँ अपना नाम लिखें..."
        className="mt-3 w-full rounded-lg border-2 border-gold bg-white px-3 py-2.5 text-center text-base text-maroon outline-none focus:border-maroon" />
      <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className="wa-btn mt-3 py-3">WhatsApp पर भेजें</a>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button onClick={share} className="gold-btn px-1 py-2 text-[13px]">अन्य ऐप्स पर शेयर करें</button>
        <button onClick={copy} className="gold-btn px-1 py-2 text-[13px]"><span aria-live="polite">{copied ? '✓ कॉपी हो गया!' : 'मैसेज कॉपी करें'}</span></button>
      </div>
    </div>
  );
}
