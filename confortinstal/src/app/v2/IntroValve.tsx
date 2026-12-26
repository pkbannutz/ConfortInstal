'use client';
import { useEffect, useRef, useState } from 'react';
import type { Valve } from './valve';

/** Intro 2: curge apa, vizitatorul închide robinetul, ecranul se luminează. */
export default function IntroValve({ cta, base }: { cta: React.ReactNode; base: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const valve = useRef<Valve | null>(null);
  const drag = useRef<{ a: number; moved: number } | null>(null);
  const [fixed, setFixed] = useState(false);
  const [used, setUsed] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let gone = false;
    import('./valve').then(({ createValve }) => {
      if (gone || !canvas.current) return;
      try {
        valve.current = createValve(canvas.current, (f) => setFixed(f === 0));
        requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
      } catch { setFailed(true); }
    }).catch(() => setFailed(true));
    return () => { gone = true; valve.current?.destroy(); valve.current = null; };
  }, []);

  const close = () => {
    setUsed(true);
    if (!valve.current) setFixed(true);
    else valve.current.close(matchMedia('(prefers-reduced-motion: reduce)').matches);
  };
  const angle = (e: React.PointerEvent) => {
    const b = e.currentTarget.getBoundingClientRect();
    return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2);
  };
  const down = (e: React.PointerEvent) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { a: angle(e), moved: 0 }; };
  const move = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const a = angle(e); let d = a - drag.current.a;
    if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2;
    drag.current.a = a; drag.current.moved += Math.abs(d);
    if (drag.current.moved > 0.08) { setUsed(true); valve.current?.turn(d * 1.5); }
  };
  const up = () => { if (drag.current && drag.current.moved <= 0.08 && !fixed) close(); drag.current = null; };

  return (
    <section className={`valve ${fixed ? 'fixed' : ''} ${ready ? 'ready' : ''}`}
      onPointerMove={(e) => e.pointerType === 'mouse' && valve.current?.look((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)}>
      <div className="flash" />
      {failed && <img className="poster" src={`${base}/v2-assets/img/robinet.webp`} alt="" />}
      <canvas ref={canvas} aria-hidden="true" />
      <div className="say">
        <h1><span className="w" key={String(fixed)}>{fixed ? 'Rezolvat.' : 'Curge?'}</span><small>Daniel, instalator autorizat în Iași</small></h1>
      </div>
      <div className="grab" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => (drag.current = null)} />
      {!used && !fixed && (
        <svg className="hint" viewBox="0 0 200 200" aria-hidden="true"><path d="M34 62 A76 76 0 0 1 166 62" /><path d="M170 40 L167 64 L144 58" /></svg>
      )}
      <div className="do">
        <button type="button" className="tip" onClick={() => { if (fixed) { setUsed(false); valve.current?.open(); if (!valve.current) setFixed(false); } else close(); }}>
          {fixed ? 'Mai deschide-l o dată' : 'Învârte robinetul'}
        </button>
        <div className="row">{cta}</div>
      </div>
    </section>
  );
}
