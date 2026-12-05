type L = 'es' | 'en';

interface TourStep {
  selector: string;
  es: [string, string];
  en: [string, string];
}

const STEPS: TourStep[] = [
  {
    selector: '.rep-pills',
    es: ['1. Elige una pieza', 'Aquí hay 10 piezas listas para escuchar. Si no sabes por dónde empezar, prueba «10 · Paseo Guiado» o «2 · Bach Transformado».'],
    en: ['1. Pick a piece', 'Here are 10 ready-to-play pieces. Not sure where to start? Try “10 · Guided Walk” or “2 · Bach Transformed”.'],
  },
  {
    selector: '#btn-pianola-play',
    es: ['2. Dale a Escuchar', 'El piano tocará solo, como una pianola. Verás las teclas moverse y las notas caer desde arriba.'],
    en: ['2. Press Listen', 'The piano plays by itself, like a player piano. Watch the keys move and the notes fall from above.'],
  },
  {
    selector: '#btn-ab-toggle',
    es: ['3. Compara con un piano normal', 'Mientras suena, aprieta este botón: la misma música pasa del piano de Carrillo a un piano de siempre. ¡Así se oye la diferencia!'],
    en: ['3. Compare with a normal piano', 'While it plays, press this button: the same music switches between Carrillo’s piano and a regular one. That’s how you hear the difference!'],
  },
  {
    selector: '.keyboard-scroll',
    es: ['4. Toca tú mismo', 'Haz clic en las teclas o usa las letras de tu computadora (A, S, D, F…). Los puntos dorados marcan dónde vuelve a empezar el ciclo de notas: aquí hacen falta 18 teclas en vez de 12.'],
    en: ['4. Play it yourself', 'Click the keys or use your computer letters (A, S, D, F…). Gold dots mark where the note cycle starts over: here it takes 18 keys instead of 12.'],
  },
  {
    selector: '#notation-hud',
    es: ['5. ¿Qué nota suena?', 'Cada vez que tocas, aquí aparece el número de nota de Carrillo y la nota de piano normal más parecida.'],
    en: ['5. Which note is it?', 'Each time you play, this shows Carrillo’s note number and the closest note on a normal piano.'],
  },
  {
    selector: '#edu-telemetry',
    es: ['6. Entiende la transformación', 'Toca dos teclas y aquí te explicamos en palabras sencillas cómo sonaría en un piano normal y cómo suena en este.'],
    en: ['6. See the transformation', 'Play two keys and this explains in plain words how it would sound on a normal piano versus this one.'],
  },
  {
    selector: '.instrument-selector-row',
    es: ['7. Prueba otros pianos', 'Carrillo construyó varios pianos distintos. Desde aquí puedes cambiar entre ellos, ¡incluido uno con 96 teclas en una sola octava!'],
    en: ['7. Try other pianos', 'Carrillo built several different pianos. Switch between them here—including one with 96 keys in a single octave!'],
  },
  {
    selector: '#btn-guide',
    es: ['8. ¿Quieres saber más?', 'Aquí encuentras explicaciones sencillas, la historia de Carrillo y ejemplos para escuchar. Puedes repetir este recorrido con el botón 🧭.'],
    en: ['8. Want to learn more?', 'Find simple explanations, Carrillo’s story and listening examples here. Replay this tour anytime with the 🧭 button.'],
  },
];

let root: HTMLDivElement | null = null;
let idx = 0;
let getLang: () => L = () => 'es';

function close(): void {
  root?.remove();
  root = null;
  window.removeEventListener('resize', place);
  document.removeEventListener('keydown', onKey);
  localStorage.setItem('sonido13-tour-seen', '1');
}

function onKey(e: KeyboardEvent): void {
  if (e.key === 'Escape') close();
  else if (e.key === 'ArrowRight') go(1);
  else if (e.key === 'ArrowLeft') go(-1);
}

function go(d: number): void {
  const n = idx + d;
  if (n < 0) return;
  if (n >= STEPS.length) return close();
  idx = n;
  show();
}

function place(): void {
  if (!root) return;
  const spot = root.querySelector('.tour-spot') as HTMLElement;
  const card = root.querySelector('.tour-card') as HTMLElement;
  const el = document.querySelector(STEPS[idx].selector) as HTMLElement | null;
  if (!el) return;
  const r = el.getBoundingClientRect();
  const pad = 6;
  spot.style.left = `${r.left - pad}px`;
  spot.style.top = `${r.top - pad}px`;
  spot.style.width = `${r.width + pad * 2}px`;
  spot.style.height = `${r.height + pad * 2}px`;

  const cw = Math.min(360, window.innerWidth - 24);
  card.style.width = `${cw}px`;
  const ch = card.offsetHeight || 170;
  const below = window.innerHeight - r.bottom > ch + 24;
  const top = below ? r.bottom + 14 : Math.max(12, r.top - ch - 14);
  const left = Math.max(12, Math.min(window.innerWidth - cw - 12, r.left + r.width / 2 - cw / 2));
  card.style.top = `${top}px`;
  card.style.left = `${left}px`;
}

function show(): void {
  if (!root) return;
  const lang = getLang();
  const step = STEPS[idx];
  const [title, body] = step[lang];
  const card = root.querySelector('.tour-card') as HTMLElement;
  const last = idx === STEPS.length - 1;
  card.innerHTML = `
    <div class="tour-count">${idx + 1} / ${STEPS.length}</div>
    <h4>${title}</h4>
    <p>${body}</p>
    <div class="tour-actions">
      <button class="btn" data-t="skip">${lang === 'es' ? 'Saltar' : 'Skip'}</button>
      <span style="flex:1"></span>
      ${idx > 0 ? `<button class="btn" data-t="prev">◀ ${lang === 'es' ? 'Atrás' : 'Back'}</button>` : ''}
      <button class="btn primary" data-t="next">${last ? (lang === 'es' ? '¡Listo!' : 'Done!') : `${lang === 'es' ? 'Siguiente' : 'Next'} ▶`}</button>
    </div>`;
  card.querySelector('[data-t="skip"]')?.addEventListener('click', close);
  card.querySelector('[data-t="prev"]')?.addEventListener('click', () => go(-1));
  card.querySelector('[data-t="next"]')?.addEventListener('click', () => go(1));

  const el = document.querySelector(step.selector) as HTMLElement | null;
  el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  place();
  setTimeout(place, 380);
}

export function startTour(langGetter: () => L): void {
  getLang = langGetter;
  root?.remove();
  idx = 0;
  root = document.createElement('div');
  root.className = 'tour-root';
  root.innerHTML = `<div class="tour-spot"></div><div class="tour-card"></div>`;
  document.body.appendChild(root);
  window.addEventListener('resize', place);
  document.addEventListener('keydown', onKey);
  show();
}

export function maybeShowWelcome(langGetter: () => L): void {
  if (localStorage.getItem('sonido13-tour-seen')) return;
  const lang = langGetter();
  const w = document.createElement('div');
  w.className = 'modal-backdrop';
  w.innerHTML = `
    <div class="modal-box welcome-box">
      <div class="modal-body" style="text-align:center">
        <div style="font-size:2.2rem">🎹</div>
        <h2 style="margin-top:4px">${lang === 'es' ? '¡Bienvenido al piano de Julián Carrillo!' : 'Welcome to Julián Carrillo’s piano!'}</h2>
        <p>${
          lang === 'es'
            ? 'Este piano se ve normal, pero esconde notas nuevas entre las teclas de siempre. No necesitas saber teoría musical para disfrutarlo.'
            : 'This piano looks normal, but hides brand-new notes between the familiar keys. No music theory needed to enjoy it.'
        }</p>
        <p style="color:var(--text-muted)">${lang === 'es' ? '¿Te mostramos cómo usarlo en menos de un minuto?' : 'Want a quick tour? It takes less than a minute.'}</p>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap">
          <button class="btn primary" data-w="yes">🧭 ${lang === 'es' ? 'Sí, muéstrame' : 'Yes, show me'}</button>
          <button class="btn" data-w="no">${lang === 'es' ? 'Prefiero explorar solo' : 'I’ll explore on my own'}</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(w);
  const done = () => {
    w.remove();
    localStorage.setItem('sonido13-tour-seen', '1');
  };
  w.querySelector('[data-w="yes"]')?.addEventListener('click', () => {
    done();
    startTour(langGetter);
  });
  w.querySelector('[data-w="no"]')?.addEventListener('click', done);
}
