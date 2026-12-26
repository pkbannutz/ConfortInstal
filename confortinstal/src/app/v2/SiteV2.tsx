'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import House, { type System } from './House';
import IntroColor from './IntroColor';
import IntroValve from './IntroValve';

const PHONE = '+40752399616';
const LABEL = '+40 752 399 616';
const EMAIL = 'pascaldaniel1978@gmail.com';
const wa = (t: string) => `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(t)}`;
const HELLO = 'Bună ziua, Daniel! V-am găsit pe site și am nevoie de un instalator.';

const nav: [string, string][] = [
  ['#servicii', 'Servicii'], ['#preturi', 'Prețuri'], ['#despre', 'Despre'],
  ['#portofoliu', 'Portofoliu'], ['#faq', 'Întrebări'], ['#contact', 'Contact'],
];
const services: { t: string; d: string; on: System[]; cls: string }[] = [
  { t: 'Instalații sanitare complete', d: 'Montaj și reparații în apartamente, case și spații comerciale. Țevi, robinete, chiuvete, WC-uri.', on: ['rece', 'calda'], cls: 'uda' },
  { t: 'Instalații termice', d: 'Montaj și service pentru centrale termice, boilere și radiatoare. Întreținere și reparații pentru încălzire eficientă.', on: ['incalzire', 'retur'], cls: 'cald' },
  { t: 'Desfundări profesionale', d: 'Canalizări, sifoane și WC-uri, cu echipamente speciale. Prevenție și întreținere pentru o funcționare optimă.', on: ['canal'], cls: 'desf' },
  { t: 'Montaj centrale termice', d: 'Centrale noi, înlocuirea celor vechi, racordări la rețea. Lucrări conform normelor în vigoare.', on: ['calda', 'incalzire', 'retur'], cls: 'foc-on cald' },
  { t: 'Reparații și întreținere', d: 'Service complet pentru toate tipurile de instalații: diagnosticare, reparații, optimizarea consumului energetic.', on: ['rece', 'calda', 'incalzire', 'retur', 'canal'], cls: 'uda cald foc-on' },
];
const prices: [string, string][] = [
  ['Înlocuire robinet', '100 - 250 lei'], ['Desfundare simplă', '150 - 300 lei'],
  ['Reparație țeavă spartă', '200 - 500 lei'], ['Probleme cu centrala termică', '300 - 800 lei'],
];
const warranty: [string, string, number][] = [
  ['Centrale termice', '3 ani', 36], ['Instalații sanitare', '2 ani', 24], ['Reparații', '1 an', 12], ['Desfundări', '6 luni', 6],
];
const faq: [string, string][] = [
  ['În cât timp puteți interveni pentru o urgență?', 'Pentru urgențe, intervin în maximum 2 ore de la apel în zona Iași. În cazuri critice (inundații, lipsă căldură iarna), prioritatea este maximă. Pentru lucrări programate, stabilim împreună data cea mai convenabilă.'],
  ['Cum aflu cât costă lucrarea mea?', 'Costul depinde de complexitatea problemei. Ofer consultanță gratuită telefonică pentru evaluarea preliminară a costurilor.'],
  ['Lucrați și în afara orașului Iași?', 'Da, intervin în toată zona metropolitană Iași și în localitățile din apropiere (Holboca, Tomești, Ciurea etc.). Pentru distanțe mai mari, evaluăm fiecare caz în parte.'],
  ['Ce materiale folosiți?', 'Doar materiale de calitate superioară: țevi din cupru sau PPR, armături de la producători recunoscuți, centrale termice certificate. Prioritatea este durabilitatea și siguranța instalațiilor.'],
  ['Cum lucrați la centralele termice?', 'Efectuez montaj și service pentru centrale termice cu materiale certificate și conform cu normativele în vigoare.'],
];
const photos: [string, number, number, string][] = [
  ['lucrare-1', 1200, 900, 'Cameră tehnică cu două centrale, boiler și distribuție din cupru'],
  ['lucrare-2', 960, 960, 'Țevi de cupru paralele, cu robinete aliniate'],
  ['lucrare-3', 900, 1200, 'Centrală, boiler și distribuitor pentru încălzire în pardoseală'],
  ['lucrare-4', 735, 735, 'Perete tehnic cu pompe, distribuitoare și țevi simetrice'],
  ['lucrare-5', 750, 744, 'Centrală și circuite de cupru pe perete placat cu lemn'],
];
const trouble: { t: string; steps: string[] }[] = [
  { t: 'Țeavă spartă', steps: ['Închide robinetul principal de apă.', 'Dacă apa ajunge la prize sau aparate, oprește curentul de la tablou, doar dacă ajungi la el fără să calci în apă.', 'Fă o poză și trimite-mi-o pe WhatsApp.'] },
  { t: 'Inundație', steps: ['Nu intra în apă dacă în încăpere sunt prize sau aparate sub tensiune.', 'Închide robinetul principal de apă, dacă ajungi la el în siguranță.', 'Sună-mă și anunță vecinii de dedesubt.'] },
  { t: 'Centrală defectă', steps: ['Notează codul de eroare de pe ecran.', 'Nu desface carcasa și nu reporni centrala de mai multe ori.', 'Trimite-mi modelul și codul pe WhatsApp.'] },
  { t: 'Canalizare înfundată', steps: ['Nu mai folosi apa în casă.', 'Nu turna soluții chimice: pot strica țevile și sunt periculoase la intervenție.', 'Spune-mi ce scurgeri sunt blocate.'] },
];

function WaIcon() {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>;
}
function Wa({ text = HELLO, children, className = '' }: { text?: string; children: React.ReactNode; className?: string }) {
  return <a className={`btn wa ${className}`} href={wa(text)} target="_blank" rel="noopener noreferrer"><WaIcon /><span>{children}</span></a>;
}

function Pipes() {
  const runs = ['M-60 120 H330 Q390 120 390 180 V1500', 'M1660 210 H1230 Q1170 210 1170 270 V1500', 'M-60 330 H190 Q250 330 250 390 V1500', 'M1660 420 H1390 Q1330 420 1330 480 V1500'];
  const joints: [number, number, boolean][] = [[150, 120, true], [390, 420, false], [1420, 210, true], [1170, 520, false], [90, 330, true], [250, 560, false], [1500, 420, true]];
  return (
    <svg className="pipes" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">
      <g transform="translate(9 14)" stroke="#5f86bd" strokeOpacity=".34" strokeWidth="40">{runs.map((d) => <path key={d} d={d} />)}</g>
      {([['#8f4a25', 40, 0], ['#c9743f', 32, 0], ['#e59a63', 17, -4], ['#ffd9b8', 5, -9]] as const).map(([c, w, o]) => (
        <g key={c} stroke={c} strokeWidth={w} transform={`translate(${o} ${o})`}>{runs.map((d) => <path key={d} d={d} />)}</g>
      ))}
      {joints.map(([x, y, h]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${h ? 0 : 90})`}>
          <rect x="-34" y="-26" width="68" height="52" rx="7" fill="#9b552c" /><rect x="-34" y="-22" width="68" height="34" rx="6" fill="#d98a55" /><rect x="-30" y="-17" width="60" height="7" rx="3.5" fill="#ffd9b8" />
        </g>
      ))}
    </svg>
  );
}

export default function SiteV2({ base = '', intro = 1 }: { base?: string; intro?: 1 | 2 | 3 }) {
  const src = (n: string) => `${base}/v2-assets/img/${n}.webp`;
  const [svc, setSvc] = useState(-1);
  const [auto, setAuto] = useState(true);
  const [zoom, setZoom] = useState<number | null>(null);
  const [sos, setSos] = useState(0);
  const [pick, setPick] = useState('');
  const [name, setName] = useState('');
  const [addr, setAddr] = useState('');
  const [msg, setMsg] = useState('');
  const [urgent, setUrgent] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const help = useRef<HTMLDialogElement>(null);
  const box = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const casa = useRef<HTMLElement>(null);

  // Casa trece singură prin servicii cât timp e pe ecran, până alege vizitatorul.
  useEffect(() => {
    if (!auto || !casa.current) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setSvc(0); setAuto(false); return; }
    let t: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver((e) => {
      clearInterval(t);
      if (!e[0].isIntersecting) return;
      setSvc((s) => (s < 0 ? 0 : s));
      t = setInterval(() => setSvc((s) => (s + 1) % services.length), 5500);
    }, { threshold: 0.35 });
    io.observe(casa.current);
    return () => { io.disconnect(); clearInterval(t); };
  }, [auto]);

  useEffect(() => { if (zoom !== null && !box.current?.open) box.current?.showModal(); }, [zoom]);

  const slide = (d: number) => strip.current?.scrollBy({ left: d * strip.current.clientWidth * 0.8, behavior: 'smooth' });
  const turn = (d: number) => setZoom((z) => (z === null ? z : (z + d + photos.length) % photos.length));
  const openSos = () => { menu.current?.close(); help.current?.showModal(); };
  const active = services[Math.max(svc, 0)];

  const message = useMemo(() => {
    const out = [`*CONFORT INSTAL - Cerere ofertă*${urgent ? ' *URGENT!*' : ''}`, ''];
    if (name.trim()) out.push(`*Nume:* ${name.trim()}`);
    out.push(`*Lucrare:* ${pick || 'de stabilit'}`);
    if (addr.trim()) out.push(`*Adresa:* ${addr.trim()}`);
    if (msg.trim()) out.push(`*Mesaj:* ${msg.trim()}`);
    return out.join('\n');
  }, [name, pick, addr, msg, urgent]);

  return (
    <div className="v2">
      <header>
        <a className="brand" href="#">Confort Instal</a>
        <nav aria-label="Principal">{nav.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
        <button type="button" className="btn red small" onClick={openSos}>Urgență</button>
        <Wa className="small">WhatsApp</Wa>
        <button type="button" className="burger" aria-label="Deschide meniul" onClick={() => menu.current?.showModal()}><i /><i /></button>
      </header>

      <dialog ref={menu} className="menu" aria-label="Meniu" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <button type="button" className="x" aria-label="Închide meniul" onClick={() => menu.current?.close()}>×</button>
        {nav.map(([h, t]) => <a key={h} href={h} onClick={() => menu.current?.close()}>{t}</a>)}
        <p><a href={`tel:${PHONE}`}>{LABEL}</a></p>
      </dialog>

      <main>
        {intro === 1 && (
        <section className="hero">
          <div className="pitch">
            <h1>Instalator autorizat în Iași</h1>
            <p>Intervenții rapide pentru instalații sanitare și termice. Reparații, montaj centrale, desfundări. Seriozitate și garanție pe toate lucrările.</p>
            <div className="row">
              <Wa>Scrie-mi pe WhatsApp</Wa>
              <a className="btn blue" href={`tel:${PHONE}`}>{LABEL}</a>
            </div>
          </div>
          <div className="stage">
            <Pipes />
            <img className="him" src={src('daniel')} width={937} height={1448} alt="Daniel Pascal, instalator, în salopetă Confort Instal, cu cheia de țevi în mână" fetchPriority="high" />
            <button type="button" className="now" onClick={openSos}>
              <i /><span><b>Disponibil 24/7 pentru urgențe</b>Vezi ce faci până ajung</span>
            </button>
          </div>
        </section>
        )}
        {intro === 2 && <IntroValve base={base} cta={<><Wa>Scrie-mi pe WhatsApp</Wa><a className="btn blue" href={`tel:${PHONE}`}>Sună acum</a></>} />}
        {intro === 3 && <IntroColor base={base} wa={(t, l) => <Wa text={t}>{l}</Wa>} tel={<a className="btn dark" href={`tel:${PHONE}`}>Sună acum</a>} />}
        <dl className={`facts ${intro > 1 ? 'gap' : ''}`}>
          <div><dt>2 ore</dt><dd>cel mult, până intervin la o urgență în Iași</dd></div>
          <div><dt>30+ ani</dt><dd>de experiență în instalații</dd></div>
          <div><dt>500+</dt><dd>clienți mulțumiți</dd></div>
          <div><dt>100%</dt><dd>din lucrări au garanție</dd></div>
        </dl>

        <section className="casa" id="servicii" ref={casa}>
          <div className="wrap">
            <div className="lead">
              <h2>Știu ce e în spatele pereților</h2>
              <p>Alege un serviciu și vezi ce parte din casă repar. Lucrez în locuințe și afaceri din Iași.</p>
            </div>
            <div className="duo">
              <ul className="pick">
                {services.map((s, i) => (
                  <li key={s.t} className={svc === i ? 'on' : ''}>
                    <button type="button" aria-pressed={svc === i} onClick={() => { setAuto(false); setSvc(i); }}><strong>{s.t}</strong></button>
                    <p><span><span>{s.d}</span>
                      <a href={wa(`Bună ziua, Daniel! Am nevoie de: ${s.t}.`)} target="_blank" rel="noopener noreferrer" tabIndex={svc === i ? 0 : -1}>Cere ofertă pe WhatsApp</a>
                    </span></p>
                  </li>
                ))}
              </ul>
              <figure><House on={svc < 0 ? [] : active.on} cls={svc < 0 ? '' : active.cls} /></figure>
            </div>
          </div>
        </section>

        <section className="pret" id="preturi">
          <div className="wrap">
            <div className="lead">
              <h2>Știi la ce să te aștepți</h2>
              <p>Prețuri orientative pentru intervenții de urgență și garanția pentru fiecare tip de lucrare.</p>
            </div>
            <div className="pair">
              <div className="card">
                <h3>Cât costă o intervenție</h3>
                <ul className="rows">{prices.map(([t, p]) => <li key={t}><span>{t}</span><b>{p}</b></li>)}</ul>
                <p className="note">Prețul final depinde de complexitate. Evaluarea la telefon este gratuită.</p>
              </div>
              <div className="card">
                <h3>Câtă garanție primești</h3>
                <ul className="bars">{warranty.map(([t, l, m]) => <li key={t}><div><span>{t}</span><b>{l}</b></div><i style={{ width: `${(m / 36) * 100}%` }} /></li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section className="story" id="despre">
          <div className="wrap">
            <img src={src('portret')} width={480} height={600} alt="Daniel Pascal, zâmbind, cu brațele încrucișate" loading="lazy" />
            <div>
              <h2>Daniel Pascal</h2>
              <p className="big">Peste 30 de ani de experiență în instalații sanitare și termice, de la montaj și reparații până la întreținere și modernizări.</p>
              <ul className="path">
                <li><b>14 ani</b><span>la APAVITAL S.A. Iași, cu sisteme complexe de alimentare cu apă, canalizare și epurare</span></li>
                <li><b>15 ani</b><span>în Marea Britanie, pentru clienți de top, cu scule și echipamente profesionale</span></li>
              </ul>
              <p>A colaborat cu sute de clienți, de la apartamente moderne până la case tradiționale. Prioritatea lui: calitatea lucrărilor, satisfacția fiecărui client și un ochi atent pentru estetică și simetrie.</p>
              <p>În situații de urgență, Daniel intervine rapid și oferă garanție pentru toate serviciile. Folosește doar materiale de înaltă calitate, pentru rezultate durabile și sigure.</p>
            </div>
          </div>
        </section>

        <section className="works" id="portofoliu">
          <div className="wrap top">
            <h2>Țevi drepte, îmbinări curate, totul la locul lui</h2>
            <div className="arrows">
              <button type="button" aria-label="Fotografiile anterioare" onClick={() => slide(-1)}>‹</button>
              <button type="button" aria-label="Fotografiile următoare" onClick={() => slide(1)}>›</button>
            </div>
          </div>
          <ul className="strip" ref={strip}>
            {photos.map(([n, w, h, a], i) => (
              <li key={n}><button type="button" onClick={() => setZoom(i)} aria-label={`Mărește: ${a}`}><img src={src(n)} width={w} height={h} alt={a} loading="lazy" /></button></li>
            ))}
            <li className="ask"><p>Ai nevoie de o lucrare similară?</p><Wa text="Bună ziua, Daniel! Am nevoie de o lucrare similară cu cele de pe site. Aș dori o ofertă.">Cere ofertă gratuită</Wa></li>
          </ul>
        </section>

        <section className="faq" id="faq">
          <div className="wrap">
            <h2>Întrebări frecvente</h2>
            {faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <div className="lead">
              <h2>Spune-mi ce s-a stricat</h2>
              <p>Completezi câteva detalii și mesajul se scrie singur. Apeși butonul, se deschide WhatsApp, trimiți.</p>
            </div>
            <form onSubmit={(e) => e.preventDefault()}>
              <label className="switch" htmlFor="v2-urgent">
                <span>Este urgent<small>Am nevoie de intervenție rapidă</small></span>
                <input id="v2-urgent" type="checkbox" role="switch" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} /><i />
              </label>
              <fieldset>
                <legend>Ce lucrare ai?</legend>
                <div className="chips">
                  {[...services.map((s) => s.t), 'Altceva'].map((s) => (
                    <label key={s}><input type="radio" name="lucrare" checked={pick === s} onChange={() => setPick(s)} /><span>{s}</span></label>
                  ))}
                </div>
              </fieldset>
              <div className="two">
                <label htmlFor="v2-nume">Numele tău<input id="v2-nume" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
                <label htmlFor="v2-adresa">Cartier sau adresă<input id="v2-adresa" placeholder="Ex: Copou" value={addr} onChange={(e) => setAddr(e.target.value)} /></label>
              </div>
              <label htmlFor="v2-mesaj">Descrierea problemei<textarea id="v2-mesaj" rows={4} placeholder="Descrie lucrarea sau problema" value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
            </form>
            <aside>
              <div className="chat">
                <h3>Mesajul tău</h3>
                <p className="bubble">{message.replace(/\*(.+?)\*/g, '$1')}</p>
                <Wa text={message}>Trimite pe WhatsApp</Wa>
              </div>
              <div className="visit">
                <h3>Sau sună direct</h3>
                <p><a href={`tel:${PHONE}`}>{LABEL}</a></p>
                <p>Țevi sparte, inundații, centrale defecte: sună direct, la orice oră. Intervin rapid în toată zona metropolitană Iași.</p>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <span className="brand">Confort Instal</span>
          <p>Instalator sanitar și termic autorizat, în Iași și împrejurimi. Intervenții non-stop.</p>
          <ul>
            <li><a href={`tel:${PHONE}`}>{LABEL}</a></li>
            <li><a href={wa(HELLO)} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
          <small>© 2026 Confort Instal. Toate drepturile rezervate.</small>
        </div>
      </footer>

      <div className="dock"><Wa>WhatsApp</Wa><a className="btn blue" href={`tel:${PHONE}`}>Sună acum</a></div>

      <dialog ref={help} className="sos" aria-labelledby="v2-sos" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <h2 id="v2-sos">Ce s-a întâmplat?</h2>
        <button type="button" className="x" aria-label="Închide" onClick={() => help.current?.close()}>×</button>
        <p>Ajung în maximum 2 ore în zona Iași. Până atunci:</p>
        <div className="chips">
          {trouble.map((p, i) => <label key={p.t}><input type="radio" name="urgenta" checked={sos === i} onChange={() => setSos(i)} /><span>{p.t}</span></label>)}
        </div>
        <ol>{trouble[sos].steps.map((s) => <li key={s}><span>{s}</span></li>)}</ol>
        <div className="row">
          <a className="btn red" href={`tel:${PHONE}`}>Sună acum</a>
          <Wa text={`*URGENT!* ${trouble[sos].t}. Am nevoie de intervenție rapidă.\n*Adresa:* `}>Trimite pe WhatsApp</Wa>
        </div>
        <p className="gaz"><b>Miroase a gaz?</b> Nu aprinde lumina și nu folosi foc. Ieși din casă și sună la 112 de afară.</p>
      </dialog>

      <dialog ref={box} className="zoom" aria-label="Fotografie mărită" onClose={() => setZoom(null)} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); }}>
        {zoom !== null && (
          <>
            <img src={src(photos[zoom][0])} alt={photos[zoom][3]} width={photos[zoom][1]} height={photos[zoom][2]} />
            <div className="bar">
              <button type="button" aria-label="Fotografia anterioară" onClick={() => turn(-1)}>‹</button>
              <span>{zoom + 1} din {photos.length}</span>
              <button type="button" aria-label="Fotografia următoare" onClick={() => turn(1)}>›</button>
              <button type="button" aria-label="Închide" onClick={() => box.current?.close()}>×</button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
