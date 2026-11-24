import { useEffect, useRef, useState } from 'react';
import { linkTo } from '../route.js';
import './iconic.css';

/*
  ICONIC SPORTS AGENCY — partner for College Placement (golf scholarships in US universities).
  Used twice: <IconicSection /> on the Academia page (full) and <IconicHighlight /> on the home page (teaser).
  Everything editable lives in the constants below.
*/

export const ICONIC_URL = 'https://iconicsportsagency.org/';
const WA_TEXT = 'Hola! Me comunico desde la Academia Omar Peralta para saber más sobre Iconic Sports Agency.';
export const ICONIC_WA = `https://wa.me/543513155064?text=${encodeURIComponent(WA_TEXT)}`;

// Images: served from Iconic's site. To host them here instead, run `sh scripts/fetch-iconic-assets.sh`
// (downloads them into public/img/iconic/) and set LOCAL_ASSETS to true.
const LOCAL_ASSETS = false;
const REMOTE = 'https://iconicsportsagency.org/wp-content/uploads/';
const img = (remotePath) => (LOCAL_ASSETS ? `/img/iconic/${remotePath.split('/').pop()}` : REMOTE + remotePath);

const LOGO = img('2026/05/logo-e1779235038402.png'); // white logo: always on a dark background

/*
  STATS — "upcoming" numbers (2027 / 2028) are not published on Iconic's site yet.
  Fill in `value` when the agency confirms them; a stat with value null is not shown.
*/
const STATS = [
  { value: 27, plus: true, label: 'Deportistas reclutados por universidades de EE.UU.' },
  { value: 18, plus: true, label: 'Universidades de destino' },
  { value: null, plus: false, label: 'Estudiantes viajan en 2027', tag: '2027' },
  { value: null, plus: false, label: 'Estudiantes en proceso para 2028', tag: '2028' },
];

const PROGRAMS = ['College Placement', 'Iconic Edge', 'Showcase Camps', 'Viajes Deportivos'];

// Experiences (iconicsportsagency.org/experiencias). Santino, Omar Peralta's player, always first.
const EXPERIENCES = [
  { name: 'Santino Berengeno', uni: 'Flagler College', sport: 'Golf', academia: true,
    photo: img('2026/05/SANTINO-BERENGENO-scaled-e1780021989356-768x768.jpg'),
    quote: 'Comencé una nueva etapa en Flagler College con una beca que representa mucho más que un logro académico.' },
  { name: 'Milena Andrés', uni: 'Rogers State University', sport: 'Golf',
    photo: img('2026/05/MILENA-ANDRES_-scaled-e1780021961493-768x768.jpg'),
    quote: 'Gracias a ellos, cumplí mi objetivo de estudiar y jugar al golf en Estados Unidos.' },
  { name: 'Santos Espinosa', uni: 'Columbia International University', sport: 'Golf',
    photo: img('2026/05/SANTOS-ESPINOSA_-e1780022035552-768x768.jpg'),
    quote: 'Logré cumplir mi sueño de estudiar y jugar al golf en Estados Unidos.' },
  { name: 'Jazmín Usandizaga', uni: 'William Woods University', sport: 'Golf',
    photo: img('2026/05/JAZMIN-USANDIZAGA-e1780021886954-768x768.jpg'),
    quote: 'Hoy estoy muy feliz siendo parte del equipo de WWU.' },
  { name: 'Antonio Grandinetti', uni: 'Wabash College',
    photo: img('2026/05/ANTONIO-GRANDINETTI-300x300.png'),
    quote: 'Iconic fue un pilar fundamental en mi camino hacia Estados Unidos.' },
  { name: 'Bautista Allegroni', uni: 'Regis University',
    photo: img('2026/05/BAUTI-ALLEGRONI-300x300.png'),
    quote: 'Estoy muy agradecido y muy contento en Regis University.' },
];

const WaIcon = () => (
  <svg viewBox="0 0 24 24" className="ic-wa" aria-hidden="true">
    <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
    <path d="M9 9.5c.3 2 2.3 4.4 5 5l1.2-1.2 2 1-.6 1.6c-3.6.4-8.4-3.6-8.4-8l1.6-.6 1 2z" />
  </svg>
);

const Logo = ({ className = '' }) => (
  <img className={`ic-logo ${className}`} src={LOGO} alt="Iconic Sports Agency" width="318" height="104" loading="lazy" />
);

// Iconic's own brand frame: the white logo on their red (#A2231D). Meant for light (cream) backgrounds.
export const IconicLogoFrame = () => (
  <div className="ic-logo-frame">
    <a className="ic-logo-frame-box" href={ICONIC_URL} target="_blank" rel="noopener noreferrer" aria-label="Iconic Sports Agency (sitio web)">
      <Logo />
    </a>
    <div className="ic-logo-frame-txt">
      <span>College Placement powered by</span>
      <a href={ICONIC_URL} target="_blank" rel="noopener noreferrer">iconicsportsagency.org ↗</a>
    </div>
  </div>
);

export const IconicPrograms = () => (
  <ul className="ic-programs" aria-label="Programas de Iconic Sports Agency">
    {PROGRAMS.map((p) => <li key={p}>{p}</li>)}
  </ul>
);

export const IconicDiscount = () => (
  <p className="ic-discount">
    <span className="ic-discount-tag">Beneficio</span>
    Descuento exclusivo para alumnos de la <b>Academia Omar Peralta</b>
  </p>
);

function Stats() {
  const shown = STATS.filter((s) => s.value != null);
  return (
    <ul className="ic-stats" style={{ '--n': shown.length }}>
      {shown.map((s) => (
        <li key={s.label} data-reveal>
          {s.tag && <span className="ic-stat-tag">{s.tag}</span>}
          <b className="ic-stat-n">{s.value}{s.plus && '+'}</b>
          <span className="ic-stat-l">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}

function ExpCard({ e, i }) {
  return (
    <li className={`ic-card${e.academia ? ' featured' : ''}`} aria-roledescription="slide" aria-label={`${i + 1} de ${EXPERIENCES.length}: ${e.name}`}>
      <figure className="ic-card-ph">
        <img src={e.photo} alt={e.name} loading="lazy" width="400" height="400" />
        {e.academia && <span className="ic-card-badge">Alumno de la Academia Omar Peralta</span>}
      </figure>
      <div className="ic-card-body">
        <blockquote>“{e.quote}”</blockquote>
        <p className="ic-card-name">{e.name}</p>
        <p className="ic-card-uni">{e.uni}{e.sport && <span> · {e.sport}</span>}</p>
      </div>
    </li>
  );
}

// Horizontal scroll-snap carousel with arrows and dots (touch/trackpad swipe works natively).
function Experiences() {
  const track = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    const onScroll = () => {
      const cards = [...el.children];
      const left = el.scrollLeft;
      let best = 0;
      cards.forEach((c, i) => { if (Math.abs(c.offsetLeft - el.offsetLeft - left) < Math.abs(cards[best].offsetLeft - el.offsetLeft - left)) best = i; });
      // at the very end, the last card counts as active
      if (left + el.clientWidth >= el.scrollWidth - 4) best = cards.length - 1;
      setActive(best);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const go = (i) => {
    const el = track.current;
    const n = EXPERIENCES.length;
    const to = (i + n) % n;
    const card = el.children[to];
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' });
  };

  return (
    <div className="ic-exp" role="region" aria-roledescription="carousel" aria-label="Experiencias de deportistas">
      <div className="ic-exp-head">
        <div>
          <p className="label">Experiencias</p>
          <h3 className="ic-h3">Sueños reales. Historias reales.</h3>
        </div>
        <div className="ic-arrows">
          <button type="button" onClick={() => go(active - 1)} aria-label="Anterior">←</button>
          <button type="button" onClick={() => go(active + 1)} aria-label="Siguiente">→</button>
        </div>
      </div>
      <ul ref={track} className="ic-track">
        {EXPERIENCES.map((e, i) => <ExpCard key={e.name} e={e} i={i} />)}
      </ul>
      <div className="ic-dots" role="tablist" aria-label="Elegir experiencia">
        {EXPERIENCES.map((e, i) => (
          <button key={e.name} type="button" role="tab" aria-selected={i === active} aria-label={e.name}
            className={i === active ? 'on' : ''} onClick={() => go(i)} />
        ))}
      </div>
      <a className="ic-more" href={`${ICONIC_URL}experiencias/`} target="_blank" rel="noopener noreferrer">Ver todas las experiencias ↗</a>
    </div>
  );
}

function BigCta({ title = '¿Querés jugar al golf en una universidad de EE.UU.?' }) {
  return (
    <div className="ic-cta" data-reveal>
      <div className="ic-cta-copy">
        <h3 className="ic-cta-title">{title}</h3>
        <p>Escribile a Iconic Sports Agency por WhatsApp y contales que venís de la Academia Omar Peralta.</p>
      </div>
      <div className="ic-cta-actions">
        <a className="btn academia ic-cta-btn" href={ICONIC_WA} target="_blank" rel="noopener noreferrer"><WaIcon />Hablar con Iconic por WhatsApp</a>
        <a className="ic-site" href={ICONIC_URL} target="_blank" rel="noopener noreferrer">iconicsportsagency.org ↗</a>
      </div>
    </div>
  );
}

/* ---------- Academia page: College Placement, powered by Iconic ----------
   The College Placement section (pages/Academia.jsx, on cream) shows <IconicLogoFrame /> beside its copy and
   ends with <IconicPlacement />: stats, experiences carousel and the big WhatsApp CTA. */
export function IconicPlacement({ stats = true }) {
  return (
    <div className="ic-light">
      {stats && <Stats />}
      <Experiences />
      <BigCta />
    </div>
  );
}

// Layout "band": Iconic's red brand band (logo, discount, stats, programs), full width on the cream section.
export function IconicBand() {
  return (
    <div className="ic-band" data-reveal>
      <div className="ic-band-brand">
        <a href={ICONIC_URL} target="_blank" rel="noopener noreferrer" aria-label="Iconic Sports Agency (sitio web)"><Logo /></a>
        <span className="ic-band-label">College Placement powered by Iconic Sports Agency</span>
        <a className="ic-band-link" href={ICONIC_URL} target="_blank" rel="noopener noreferrer">iconicsportsagency.org ↗</a>
      </div>
      <div className="ic-band-body">
        <IconicDiscount />
        <ul className="ic-band-stats">
          {STATS.filter((st) => st.value != null).map((st) => (
            <li key={st.label}><b>{st.value}{st.plus && '+'}</b><span>{st.label}</span></li>
          ))}
        </ul>
        <IconicPrograms />
      </div>
    </div>
  );
}

// Layout "aside": the stats as a compact vertical list for the sticky side column.
export function IconicMiniStats() {
  return (
    <ul className="ic-mini-stats">
      {STATS.filter((st) => st.value != null).map((st) => (
        <li key={st.label}><b>{st.value}{st.plus && '+'}</b><span>{st.label}</span></li>
      ))}
    </ul>
  );
}

/* ---------- Home page: highlighted teaser (next to the Omar section) ---------- */
export function IconicHighlight() {
  const santino = EXPERIENCES[0];
  return (
    <section id="iconic" className="vs cream ic-home" data-sec={100}>
      <div className="wrap">
        <div className="ic-hl" data-reveal>
          <div className="ic-hl-copy">
            <div className="ic-hl-brand">
              <Logo />
              <span className="ic-hl-label">× Academia Omar Peralta</span>
            </div>
            <h2 className="ic-hl-title">Del range a una <span className="gold-text">beca de golf</span> en Estados Unidos</h2>
            <p>
              La Academia Omar Peralta se une a <b>Iconic Sports Agency</b>, la agencia que acompaña a jóvenes golfistas
              en todo el proceso de College Placement: reclutamiento, entrevistas con coaches, admisión y beca universitaria.
            </p>
            <IconicDiscount />
            <ul className="ic-hl-stats">
              {STATS.filter((s) => s.value != null).slice(0, 4).map((s) => (
                <li key={s.label}><b>{s.value}{s.plus && '+'}</b><span>{s.label}</span></li>
              ))}
            </ul>
            <div className="ic-hl-actions">
              <a className="btn academia ic-cta-btn" href={ICONIC_WA} target="_blank" rel="noopener noreferrer"><WaIcon />Consultar por WhatsApp</a>
              <a className="ic-link" {...linkTo('academia')}>Conocé el programa en la Academia →</a>
            </div>
          </div>
          <figure className="ic-hl-ph">
            <img src={santino.photo} alt={santino.name} loading="lazy" width="400" height="400" />
            <figcaption>
              <span className="ic-card-badge">Alumno de la Academia</span>
              <b>{santino.name}</b>
              <span>Beca en {santino.uni}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
