/** Casa în secțiune. Fiecare serviciu pornește sistemul lui: apă, căldură, scurgere, centrală. */
export type System = 'rece' | 'calda' | 'incalzire' | 'retur' | 'canal';

const pipes: [System, string[]][] = [
  ['canal', ['M352 372 V722 H12', 'M168 372 V388 H352', 'M196 560 V722']],
  ['rece', ['M12 662 H372 V480 H214 V470', 'M372 480 V310 H124 V262', 'M262 310 V318', 'M372 662 H452 V640']],
  ['calda', ['M474 640 V676 H392 V494 H226 V470', 'M392 494 V296 H136 V262', 'M274 296 V318']],
  ['incalzire', ['M500 640 V604 H410 V566 H512 V546', 'M410 566 V376 H512 V354']],
  ['retur', ['M640 546 V578 H424 V616 H526 V640', 'M424 578 V388 H640 V354']],
];

function Radiator({ x, y }: { x: number; y: number }) {
  return (
    <g className="el">
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={x + i * 14.6} y={y} width="11" height="44" rx="4" />)}
      <rect x={x} y={y + 6} width="128" height="5" rx="2.5" />
      <rect x={x} y={y + 33} width="128" height="5" rx="2.5" />
    </g>
  );
}

function Window({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width="92" height="70" rx="5" fill="#0b1626" stroke="#4b4f57" strokeWidth="4" />
      <circle cx={x + 68} cy={y + 21} r="8" fill="#dfe6f2" />
      <path d={`M${x + 46} ${y} v70`} stroke="#4b4f57" strokeWidth="3" />
    </g>
  );
}

export default function House({ on, cls }: { on: System[]; cls: string }) {
  return (
    <svg className={`house ${cls}`} viewBox="0 0 760 764" role="img" aria-label="Secțiune printr-o casă: baie, dormitor, bucătărie, living și camera centralei, cu țevile din pereți">
      <defs>
        <linearGradient id="v2-cald" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#c8781e" stopOpacity=".72" /><stop offset="1" stopColor="#8a4a16" stopOpacity=".34" />
        </linearGradient>
      </defs>

      {/* pământ, acoperiș, camere */}
      <path d="M0 592 H760 V764 H0 Z" fill="#17130f" />
      <path d="M0 592 H760" stroke="#3a3027" strokeWidth="3" />
      <path d="M542 78 h44 v82 h-44 z" fill="#33363d" />
      <path d="M380 34 L718 206 H42 Z" fill="#2b2e35" />
      <path d="M380 74 L610 192 H150 Z" fill="#17191e" />
      <rect x="76" y="200" width="608" height="546" rx="6" fill="#33363d" />
      <g fill="#1b1d22">
        <rect x="90" y="214" width="244" height="158" /><rect x="438" y="214" width="232" height="158" />
        <rect x="90" y="402" width="244" height="158" /><rect x="438" y="402" width="232" height="158" />
        <rect x="90" y="598" width="244" height="134" /><rect x="438" y="598" width="232" height="134" />
      </g>
      <g className="lum" fill="url(#v2-cald)">
        <rect x="90" y="214" width="244" height="158" /><rect x="438" y="214" width="232" height="158" />
        <rect x="90" y="402" width="244" height="158" /><rect x="438" y="402" width="232" height="158" />
      </g>

      <Window x={526} y={232} />
      <Window x={526} y={420} />

      {/* baie: duș, cadă, chiuvetă, WC */}
      <path d="M130 262 V236 H152" fill="none" stroke="#c9ccd2" strokeWidth="4" strokeLinecap="round" />
      <path d="M142 236 h20 l5 9 h-30 z" fill="#c9ccd2" />
      <path className="apa" d="M144 251 V330 M152 251 V330 M160 251 V330" />
      <path d="M102 328 H228 V344 Q228 366 206 366 H124 Q102 366 102 344 Z" fill="#e6e8ec" />
      <rect x="98" y="324" width="134" height="8" rx="4" fill="#fff" />
      <path d="M246 322 H292 Q290 338 276 338 H262 Q248 338 246 322 Z M264 338 h10 v34 h-10 z" fill="#e6e8ec" />
      <path d="M268 322 V310 H277" fill="none" stroke="#c9ccd2" strokeWidth="4" strokeLinecap="round" />
      <path d="M302 320 h24 v24 h-24 z M304 344 h26 q2 14 -8 18 v10 h-14 z" fill="#d6d9df" />

      {/* bucătărie */}
      <rect x="100" y="414" width="86" height="42" rx="4" fill="#3d5f9e" /><path d="M143 414 v42" stroke="#1b1d22" strokeWidth="2" />
      <rect x="100" y="496" width="224" height="64" fill="#3d5f9e" /><rect x="94" y="488" width="236" height="9" rx="3" fill="#d6d9df" />
      <path d="M156 497 v63 M244 497 v63" stroke="#1b1d22" strokeWidth="2" />
      <rect x="254" y="508" width="60" height="40" rx="4" fill="#15171b" />
      <path d="M220 488 V466 Q220 456 208 456 Q198 456 198 466" fill="none" stroke="#c9ccd2" strokeWidth="5" strokeLinecap="round" />
      <path className="apa" d="M198 471 V487" />

      {/* dormitor și living: calorifere sub ferestre */}
      <Radiator x={511} y={310} />
      <Radiator x={511} y={502} />
      <path d="M452 372 V330 h7 v42 z M656 372 V240" stroke="#4b4f57" strokeWidth="2" fill="#5a4636" />
      <path d="M448 560 v-56 q0 -8 8 -8 h8 q8 0 8 8 v20 h28 v36 z" fill="#5a4636" />

      {/* țevile */}
      {pipes.map(([s, ds]) => (
        <g key={s} className={`${s} ${on.includes(s) ? 'on' : ''}`}>
          {ds.map((d) => (
            <g key={d}><path className="p" d={d} /><path className="f" d={d} pathLength={1} /><path className="d" d={d} /></g>
          ))}
        </g>
      ))}
      <circle className="dop" r="9" fill="#8a6a45" style={{ offsetPath: "path('M352 372 V722 H12')", offsetRotate: '0deg' }} />

      {/* centrala, robinetul principal */}
      <path d="M489 616 V600" stroke="#9a9da5" strokeWidth="10" />
      <rect className="cent" x="438" y="632" width="104" height="92" rx="12" fill="#f1f2f4" />
      <rect x="452" y="646" width="34" height="12" rx="3" fill="#1d1d1f" />
      <circle cx="526" cy="652" r="5" fill="#0b57d0" />
      <rect x="462" y="670" width="56" height="42" rx="8" fill="#1d1d1f" />
      <path className="foc" d="M490 674 q15 14 11 25 q-3 9 -11 9 t-11 -9 q-2 -8 5 -13 q2 5 4 5 q4 -6 2 -17z" fill="#ff9f1c" />
      <path d="M124 650 h22 v24 h-22 z" fill="#c9ccd2" /><path d="M135 650 V640 M121 638 h28" stroke="#d8232a" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}
