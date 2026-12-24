import { ads } from '../data/advertisements';

// reverse: wahi list ulte kram mein
export default function Ticker({ reverse = false, heading }) {
  if (!ads.length) return null;
  const list = reverse ? [...ads].reverse() : ads;
  // ek hissa screen se chauda rahe taaki khaali jagah na dikhe
  const half = Array.from({ length: Math.ceil(4 / list.length) }, () => list).flat();
  return (
    <div className="ticker">
      {heading && <p className="ticker-head">{heading}</p>}
      <div className="overflow-hidden py-1.5">
        <div className="ticker-track" style={{ animationDuration: `${half.length * 7}s` }}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {half.map((a, i) => (
                <li key={i} className="flex items-center gap-2 pr-3 whitespace-nowrap">
                  <span className="font-display text-[17px] text-amber-200">{a.name}</span>
                  {a.phone && (<><span className="text-gold">|</span><a href={`tel:+91${a.phone}`} tabIndex={copy || i >= list.length ? -1 : 0} className="text-[15px] font-bold text-[#fff6dc]">{a.phone}</a></>)}
                  <span aria-hidden className="ml-1 size-2 rotate-45 bg-gold" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
