'use client';
import { useEffect, useState } from 'react';

type Kind = 'drop' | 'flame' | 'ring' | 'bolt';
const themes: { w: string; line: string; bg: string; ink: string; k: Kind; hi: string; lo: string }[] = [
  { w: 'Apă', line: 'Țevi, robinete, chiuvete', bg: '#7cc6ff', ink: '#0a4fb0', k: 'drop', hi: '#e6f6ff', lo: '#2b8cf5' },
  { w: 'Căldură', line: 'Calorifere, boilere', bg: '#ff9a52', ink: '#a52c00', k: 'flame', hi: '#ffe9a8', lo: '#ff4d14' },
  { w: 'Scurgeri', line: 'Canalizare, sifoane, WC', bg: '#74e0be', ink: '#00664f', k: 'ring', hi: '#eafff7', lo: '#12a884' },
  { w: 'Centrală', line: 'Montaj, service, înlocuire', bg: '#c3b1ff', ink: '#4a25b8', k: 'bolt', hi: '#f6f1ff', lo: '#8257f0' },
];
const paths: Record<Kind, string> = {
  drop: 'M50 6 C62 30 82 46 82 66 A32 32 0 0 1 18 66 C18 46 38 30 50 6 Z',
  flame: 'M52 4 C58 26 84 38 82 66 C80 86 66 96 50 96 C32 96 18 84 18 64 C18 50 28 44 32 30 C40 36 42 42 42 48 C52 38 54 22 52 4 Z',
  ring: 'M50 10 A40 40 0 1 1 49.9 10 Z M50 34 A16 16 0 1 0 50.1 34 Z',
  bolt: 'M50 8 L86 29 V71 L50 92 L14 71 V29 Z M50 33 A17 17 0 1 0 50.1 33 Z',
};
// x%, y%, mărime, rotație, în fața lui Daniel?
const spots: [number, number, number, number, boolean][] = [[12, 44, 15, -14, false], [86, 38, 11, 16, false], [22, 76, 8, 22, false], [77, 70, 18, -10, true], [5, 82, 12, 8, true], [94, 84, 9, -20, false]];

function Shape({ t, i }: { t: (typeof themes)[number]; i: number }) {
  const [x, y, s, r] = spots[i]; const id = `v2g-${t.k}-${i}`;
  return (
    <svg className="shape" viewBox="0 0 100 100" style={{ left: `${x}%`, top: `${y}%`, width: `${s}vmax`, rotate: `${r}deg`, animationDelay: `${-i * 1.3}s` }} aria-hidden="true">
      <defs>
        <radialGradient id={id} cx=".36" cy=".3" r=".85"><stop offset="0" stopColor={t.hi} /><stop offset=".5" stopColor={t.lo} /><stop offset="1" stopColor={t.ink} /></radialGradient>
      </defs>
      <path d={paths[t.k]} fill={`url(#${id})`} fillRule="evenodd" />
      <ellipse cx="37" cy="36" rx="6" ry="12" fill="#fff" fillOpacity=".62" transform="rotate(28 37 36)" />
    </svg>
  );
}

/** Intro 3: un cuvânt uriaș în spatele lui Daniel, o culoare pentru fiecare problemă. */
export default function IntroColor({ base, wa, tel }: { base: string; wa: (text: string, label: string) => React.ReactNode; tel: React.ReactNode }) {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [auto, setAuto] = useState(true);
  const t = themes[i];
  const go = (n: number) => { if (n === i) return; setPrev(i); setI(n); };

  useEffect(() => {
    if (!auto || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setTimeout(() => { if (!document.hidden && scrollY < innerHeight * 0.6) go((i + 1) % themes.length); else setAuto((a) => a); }, 3600);
    return () => clearTimeout(id);
  });

  const layer = (n: number, cls: string) => (
    <div key={`${n}-${cls}`} className={`lay ${cls}`} style={{ background: themes[n].bg, color: themes[n].ink }}>
      <span className="word">{themes[n].w}</span>
      {spots.map((s, k) => !s[4] && <Shape key={k} t={themes[n]} i={k} />)}
    </div>
  );
  return (
    <section className="color" style={{ background: t.bg }}>
      {prev !== null && layer(prev, 'old')}
      {layer(i, prev === null ? 'first' : 'new')}
      <h1 style={{ color: t.ink }}>Instalator autorizat în Iași</h1>
      <img className="him" src={`${base}/v2-assets/img/daniel.webp`} width={937} height={1448} alt="Daniel Pascal, instalator, în salopetă Confort Instal" fetchPriority="high" />
      <div key={i} className="front">{spots.map((s, k) => s[4] && <Shape key={k} t={t} i={k} />)}</div>
      <div className="do">
        <div className="pickc" role="group" aria-label="Ce s-a stricat?">
          {themes.map((x, n) => (
            <button key={x.w} type="button" aria-pressed={n === i} onClick={() => { setAuto(false); go(n); }}>
              <svg viewBox="0 0 100 100" aria-hidden="true"><path d={paths[x.k]} fill={x.lo} fillRule="evenodd" /></svg><span>{x.w}</span>
            </button>
          ))}
        </div>
        <p aria-live="off">{t.line}</p>
        <div className="row">{wa(`Bună ziua, Daniel! Am o problemă: ${t.w.toLowerCase()} (${t.line.toLowerCase()}).`, 'Rezolvă pe WhatsApp')}{tel}</div>
      </div>
    </section>
  );
}
