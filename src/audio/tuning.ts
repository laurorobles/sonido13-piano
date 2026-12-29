export type VariantId =
  | 'tercios'
  | 'tonos-enteros'
  | 'cuartos'
  | 'quintos'
  | 'sextos'
  | 'septimos'
  | 'octavos'
  | 'novenos'
  | 'decimos'
  | 'onceavos'
  | 'doceavos'
  | 'treceavos'
  | 'catorceavos'
  | 'quinceavos'
  | 'dieciseisavos'
  | 'estandar';

export type AnchorId = 'c4-40' | 'a4-49' | 'a1-1' | 'c2-1' | 'a0-1';

export interface InstrumentVariant {
  id: VariantId;
  sauterNumber: number | null; // 1..15 for the 1958 Carl Sauter collection, null for 12-EDO ref
  edo: number;
  numKeys: number;
  firstMidiVisual: number;
  nameEs: string;
  nameEn: string;
  subtitleEs: string;
  subtitleEn: string;
  infoEs: string;
  infoEn: string;
  bodyStyle: 'baby-grand' | 'upright';
  year: string;
  builder: string;
  defaultAnchor: AnchorId;
  stepCents: number;
  octaveSpan: number;
}

export interface AnchorPreset {
  id: AnchorId;
  nameEs: string;
  nameEn: string;
  refKeyIndex: number;
  refFreqHz: number;
  noteLabel: string;
  descEs: string;
  descEn: string;
}

export interface KeyInfo {
  index: number;
  keyNumber: number;
  midiVisual: number;
  isBlack: boolean;
  visualName: string;
  freqHz: number;
  inharmonicityB: number;
  carrilloStep: number;
  carrilloOctave: number;
  carrillo90: number | null;
  nearest12Name: string;
  centsFromNearest12: number;
}

export const VARIANTS: Record<VariantId, InstrumentVariant> = {
  tercios: {
    id: 'tercios',
    sauterNumber: 2,
    edo: 18,
    numKeys: 88,
    firstMidiVisual: 21,
    nameEs: 'Piano n.º 2 · Tercios de Tono (18 notas / octava · Principal)',
    nameEn: 'Piano #2 · Third-Tones (18 notes / octave · Main)',
    subtitleEs: 'Media cola Carl Sauter (1958) · 88 teclas · 4.83 octavas',
    subtitleEn: 'Carl Sauter Baby Grand (1958) · 88 keys · 4.83 octaves',
    infoEs: 'El único piano de media cola de la colección de 1958. Mete 3 notas donde un piano común tiene 2, conservando los tonos enteros y abriendo acordes «neutros» (ni alegres ni tristes).',
    infoEn: 'The only baby grand in the 1958 series. Fits 3 notes where a normal piano has 2, preserving whole tones and unlocking “neutral” chords (neither major nor minor).',
    bodyStyle: 'baby-grand',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c4-40',
    stepCents: 1200 / 18,
    octaveSpan: 87 / 18,
  },
  'tonos-enteros': {
    id: 'tonos-enteros',
    sauterNumber: 1,
    edo: 6,
    numKeys: 43,
    firstMidiVisual: 36,
    nameEs: 'Piano n.º 1 · Tonos Enteros (6 notas / octava · 43 teclas)',
    nameEn: 'Piano #1 · Whole-Tones (6 notes / octave · 43 keys)',
    subtitleEs: 'Sauter compacto (1958) · 43 teclas · 7.00 octavas',
    subtitleEn: 'Compact Sauter (1958) · 43 keys · 7.00 octaves',
    infoEs: 'El inverso de los pianos microtonales: quita los semitonos y avanza el doble de rápido. Con solo 43 teclas cubre 7 octavas enteras con un sonido onírico estilo Debussy.',
    infoEn: 'The inverse of the microtonal pianos: removes semitones and steps twice as wide. Just 43 keys span 7 full octaves with a dreamy Debussy-like shimmer.',
    bodyStyle: 'upright',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c2-1',
    stepCents: 200,
    octaveSpan: 42 / 6,
  },
  cuartos: {
    id: 'cuartos',
    sauterNumber: 3,
    edo: 24,
    numKeys: 88,
    firstMidiVisual: 21,
    nameEs: 'Piano n.º 3 · Cuartos de Tono (24 notas / octava)',
    nameEn: 'Piano #3 · Quarter-Tones (24 notes / octave)',
    subtitleEs: 'Vertical Sauter (1958) · 88 teclas · 3.63 octavas',
    subtitleEn: 'Sauter Upright (1958) · 88 keys · 3.63 octaves',
    infoEs: 'Agrega una nota nueva justo a la mitad de cada tecla normal (50¢). Conserva todas las notas tradicionales y permite melodías deslizantes como en Preludio a Colón y Horizontes.',
    infoEn: 'Adds a new note halfway between every standard key (50¢). Keeps all traditional notes while enabling gliding melodies as in Preludio a Colón and Horizontes.',
    bodyStyle: 'upright',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c4-40',
    stepCents: 50,
    octaveSpan: 87 / 24,
  },
  quintos: {
    id: 'quintos',
    sauterNumber: 4,
    edo: 30,
    numKeys: 88,
    firstMidiVisual: 21,
    nameEs: 'Piano n.º 4 · Quintos de Tono (30 notas / octava)',
    nameEn: 'Piano #4 · Fifth-Tones (30 notes / octave)',
    subtitleEs: 'Vertical Sauter (1958) · 88 teclas · 2.90 octavas',
    subtitleEn: 'Sauter Upright (1958) · 88 keys · 2.90 octaves',
    infoEs: 'Divide cada tono en 5 pasos (40¢). En teoría musical es célebre porque afina quintas y terceras mayores con mucha pureza natural, y contiene dentro la escala de tonos enteros.',
    infoEn: 'Divides each whole tone into 5 steps (40¢). Celebrated in tuning theory for remarkably pure fifths and major thirds, while embedding the whole-tone scale.',
    bodyStyle: 'upright',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c4-40',
    stepCents: 40,
    octaveSpan: 87 / 30,
  },
  sextos: {
    id: 'sextos',
    sauterNumber: 5,
    edo: 36,
    numKeys: 88,
    firstMidiVisual: 21,
    nameEs: 'Piano n.º 5 · Sextos de Tono (36 notas / octava)',
    nameEn: 'Piano #5 · Sixth-Tones (36 notes / octave)',
    subtitleEs: 'Vertical Sauter (1958) · 88 teclas · 2.42 octavas',
    subtitleEn: 'Sauter Upright (1958) · 88 keys · 2.42 octaves',
    infoEs: 'Un puente extraordinario: como 36 es múltiplo de 12 y de 18, este piano contiene al mismo tiempo TODAS las notas del piano normal y TODAS las del piano de tercios de tono.',
    infoEn: 'An extraordinary bridge: because 36 is a multiple of both 12 and 18, this piano contains ALL standard piano notes and ALL third-tone notes at once.',
    bodyStyle: 'upright',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c4-40',
    stepCents: 1200 / 36,
    octaveSpan: 87 / 36,
  },
  septimos: {
    id: 'septimos',
    sauterNumber: 6,
    edo: 42,
    numKeys: 88,
    firstMidiVisual: 21,
    nameEs: 'Piano n.º 6 · Séptimos de Tono (42 notas / octava)',
    nameEn: 'Piano #6 · Seventh-Tones (42 notes / octave)',
    subtitleEs: 'Vertical Sauter (1958) · 88 teclas · 2.07 octavas',
    subtitleEn: 'Sauter Upright (1958) · 88 keys · 2.07 octaves',
    infoEs: 'Cada tecla avanza 28.6¢. Destaca por aproximar con gran precisión los armónicos naturales del 7 (como la séptima armónica 7:4), muy raros en la música europea clásica.',
    infoEn: 'Each key steps 28.6¢. Prized for closely capturing 7th-harmonic intervals (like the 7:4 harmonic seventh), rarely heard in standard European keyboard music.',
    bodyStyle: 'upright',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c4-40',
    stepCents: 1200 / 42,
    octaveSpan: 87 / 42,
  },
  octavos: {
    id: 'octavos',
    sauterNumber: 7,
    edo: 48,
    numKeys: 88,
    firstMidiVisual: 21,
    nameEs: 'Piano n.º 7 · Octavos de Tono (48 notas / octava)',
    nameEn: 'Piano #7 · Eighth-Tones (48 notes / octave)',
    subtitleEs: 'Vertical Sauter (1958) · 88 teclas · 1.81 octavas',
    subtitleEn: 'Sauter Upright (1958) · 88 keys · 1.81 octaves',
    infoEs: 'Divide cada semitono en 4 micro-pasos (25¢). Fue uno de los favoritos de Carrillo en sus conciertos y obras de cámara, ya que incluye intactos tanto los semitonos como los cuartos de tono.',
    infoEn: 'Splits every semitone into 4 micro-steps (25¢). A favorite in Carrillo’s chamber works and concertos, containing both standard semitones and quarter-tones intact.',
    bodyStyle: 'upright',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c4-40',
    stepCents: 25,
    octaveSpan: 87 / 48,
  },
  novenos: {
    id: 'novenos',
    sauterNumber: 8,
    edo: 54,
    numKeys: 88,
    firstMidiVisual: 21,
    nameEs: 'Piano n.º 8 · Novenos de Tono (54 notas / octava)',
    nameEn: 'Piano #8 · Ninth-Tones (54 notes / octave)',
    subtitleEs: 'Vertical Sauter (1958) · 88 teclas · 1.61 octavas',
    subtitleEn: 'Sauter Upright (1958) · 88 keys · 1.61 octaves',
    infoEs: 'Subdivide cada tercio de tono en 3 partes iguales (22.2¢, casi una coma sintónica). Permite inflexiones expresivas finísimas dentro de la familia de los tercios de tono.',
    infoEn: 'Subdivides each third-tone into 3 equal parts (22.2¢, nearly one syntonic comma), enabling ultra-fine expressive inflections inside the third-tone family.',
    bodyStyle: 'upright',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c4-40',
    stepCents: 1200 / 54,
    octaveSpan: 87 / 54,
  },
  decimos: {
    id: 'decimos',
    sauterNumber: 9,
    edo: 60,
    numKeys: 88,
    firstMidiVisual: 21,
    nameEs: 'Piano n.º 9 · Décimos de Tono (60 notas / octava)',
    nameEn: 'Piano #9 · Tenth-Tones (60 notes / octave)',
    subtitleEs: 'Vertical Sauter (1958) · 88 teclas · 1.45 octavas',
    subtitleEn: 'Sauter Upright (1958) · 88 keys · 1.45 octaves',
    infoEs: 'Exactamente 20 cents por tecla. Como 60 es divisible entre 12, 15, 20 y 30, funciona como un reloj maestro donde conviven semitonos, quintos de tono y tonos enteros.',
    infoEn: 'Exactly 20 cents per key. Because 60 divides evenly by 12, 15, 20, and 30, it acts like a master clock uniting semitones, fifth-tones, and whole tones.',
    bodyStyle: 'upright',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c4-40',
    stepCents: 20,
    octaveSpan: 87 / 60,
  },
  onceavos: {
    id: 'onceavos',
    sauterNumber: 10,
    edo: 66,
    numKeys: 88,
    firstMidiVisual: 21,
    nameEs: 'Piano n.º 10 · Onceavos de Tono (66 notas / octava)',
    nameEn: 'Piano #10 · Eleventh-Tones (66 notes / octave)',
    subtitleEs: 'Vertical Sauter (1958) · 88 teclas · 1.32 octavas',
    subtitleEn: 'Sauter Upright (1958) · 88 keys · 1.32 octaves',
    infoEs: 'Pasos de 18.2¢ por tecla. Explora la división prima en 11 partes por tono, ofreciendo micro-matices casi continuos a lo largo de poco más de una octava.',
    infoEn: 'Steps of 18.2¢ per key. Explores the prime 11-fold division of the whole tone, yielding near-continuous micro-shades across just over an octave.',
    bodyStyle: 'upright',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c4-40',
    stepCents: 1200 / 66,
    octaveSpan: 87 / 66,
  },
  doceavos: {
    id: 'doceavos',
    sauterNumber: 11,
    edo: 72,
    numKeys: 88,
    firstMidiVisual: 21,
    nameEs: 'Piano n.º 11 · Doceavos de Tono (72 notas / octava)',
    nameEn: 'Piano #11 · Twelfth-Tones (72 notes / octave)',
    subtitleEs: 'Vertical Sauter (1958) · 88 teclas · 1.21 octavas',
    subtitleEn: 'Sauter Upright (1958) · 88 keys · 1.21 octaves',
    infoEs: 'Uno de los sistemas más admirados de la microtonalidad (16.7¢ por tecla): contiene 12, 18, 24 y 36 notas por octava y aproxima la entonación pura natural con precisión asombrosa.',
    infoEn: 'One of microtonality’s most celebrated systems (16.7¢ per key): embeds 12, 18, 24, and 36-EDO while approximating pure just intonation with stunning accuracy.',
    bodyStyle: 'upright',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c4-40',
    stepCents: 1200 / 72,
    octaveSpan: 87 / 72,
  },
  treceavos: {
    id: 'treceavos',
    sauterNumber: 12,
    edo: 78,
    numKeys: 88,
    firstMidiVisual: 21,
    nameEs: 'Piano n.º 12 · Treceavos de Tono (78 notas / octava)',
    nameEn: 'Piano #12 · Thirteenth-Tones (78 notes / octave)',
    subtitleEs: 'Vertical Sauter (1958) · 88 teclas · 1.12 octavas',
    subtitleEn: 'Sauter Upright (1958) · 88 keys · 1.12 octaves',
    infoEs: 'Pasos de 15.4¢ por tecla. Prácticamente todo el teclado de 88 teclas se dedica a explorar una sola octava con una densidad cromática casi continua.',
    infoEn: 'Steps of 15.4¢ per key. Nearly the entire 88-key keyboard zooms into a single octave with near-continuous chromatic density.',
    bodyStyle: 'upright',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c4-40',
    stepCents: 1200 / 78,
    octaveSpan: 87 / 78,
  },
  catorceavos: {
    id: 'catorceavos',
    sauterNumber: 13,
    edo: 84,
    numKeys: 88,
    firstMidiVisual: 21,
    nameEs: 'Piano n.º 13 · Catorceavos de Tono (84 notas / octava)',
    nameEn: 'Piano #13 · Fourteenth-Tones (84 notes / octave)',
    subtitleEs: 'Vertical Sauter (1958) · 88 teclas · 1.04 octavas',
    subtitleEn: 'Sauter Upright (1958) · 88 keys · 1.04 octaves',
    infoEs: 'Pasos de 14.3¢ por tecla. Duplica la resolución del piano de séptimos de tono y cubre casi exactamente una octava entera a lo largo de las 88 teclas.',
    infoEn: 'Steps of 14.3¢ per key. Doubles the resolution of the seventh-tone piano and spans almost exactly one full octave across 88 keys.',
    bodyStyle: 'upright',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c4-40',
    stepCents: 1200 / 84,
    octaveSpan: 87 / 84,
  },
  quinceavos: {
    id: 'quinceavos',
    sauterNumber: 14,
    edo: 90,
    numKeys: 88,
    firstMidiVisual: 21,
    nameEs: 'Piano n.º 14 · Quinceavos de Tono (90 notas / octava)',
    nameEn: 'Piano #14 · Fifteenth-Tones (90 notes / octave)',
    subtitleEs: 'Vertical Sauter (1958) · 88 teclas · 0.97 octavas',
    subtitleEn: 'Sauter Upright (1958) · 88 keys · 0.97 octaves',
    infoEs: 'La base del célebre «sistema unificado de 90» de Carrillo (13.3¢ por tecla), donde los tercios de tono (18-EDO) se leen limpiamente de 5 en 5 (0, 5, 10, 15… 85).',
    infoEn: 'The foundation of Carrillo’s unified 90-division notation (13.3¢ per key), in which third-tones (18-EDO) appear cleanly every 5th degree (0, 5, 10, 15… 85).',
    bodyStyle: 'upright',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c4-40',
    stepCents: 1200 / 90,
    octaveSpan: 87 / 90,
  },
  dieciseisavos: {
    id: 'dieciseisavos',
    sauterNumber: 15,
    edo: 96,
    numKeys: 96,
    firstMidiVisual: 24,
    nameEs: 'Piano n.º 15 · Dieciseisavos de Tono (96 notas en 1 octava)',
    nameEn: 'Piano #15 · Sixteenth-Tones (96 notes in 1 octave)',
    subtitleEs: 'Emblema del Sonido 13 (1958) · 96 teclas · 1.00 octava (Do4–Do5)',
    subtitleEn: 'Sonido 13 Emblem (1958) · 96 keys · 1.00 octave (C4–C5)',
    infoEs: 'La joya más famosa de la colección (12.5¢ por tecla): ¡las 96 teclas enteras hacen lupa dentro de una sola octava! Protagonista de Balbuceos y símbolo de la «desintegración del tono».',
    infoEn: 'The most famous jewel of the series (12.5¢ per key): all 96 keys zoom into a single octave! Featured in Balbuceos and symbol of Carrillo’s “atomization of tone.”',
    bodyStyle: 'upright',
    year: '1958',
    builder: 'Carl Sauter (Spaichingen)',
    defaultAnchor: 'c4-40',
    stepCents: 12.5,
    octaveSpan: 1.0,
  },
  estandar: {
    id: 'estandar',
    sauterNumber: null,
    edo: 12,
    numKeys: 88,
    firstMidiVisual: 21,
    nameEs: 'Referencia · Piano Normal (12 notas tradicionales)',
    nameEn: 'Reference · Normal Piano (12 traditional notes)',
    subtitleEs: 'Piano clásico de toda la vida · 88 teclas · 7.25 octavas',
    subtitleEn: 'Everyday standard piano · 88 keys · 7.25 octaves',
    infoEs: 'El piano tradicional de 12 semitonos por octava (100¢ por tecla), incluido para que compares al instante cómo suena cualquier pieza antes y después de la metamorfosis.',
    infoEn: 'A standard 12-semitone piano (100¢ per key), included so you can instantly compare how any piece sounds before and after Carrillo’s metamorphosis.',
    bodyStyle: 'baby-grand',
    year: 'Ref.',
    builder: 'Referencia 12 notas',
    defaultAnchor: 'a4-49',
    stepCents: 100,
    octaveSpan: 87 / 12,
  },
};

export const ANCHOR_PRESETS: AnchorPreset[] = [
  {
    id: 'c4-40',
    nameEs: 'Do central al medio (Tecla 40 = Do)',
    nameEn: 'Middle C at center (Key 40 = C)',
    refKeyIndex: 39,
    refFreqHz: 261.625565,
    noteLabel: 'Do4 · 261.63 Hz',
    descEs: 'El registro más equilibrado y cómodo para explorar el teclado.',
    descEn: 'The most balanced and comfortable range for exploring the keyboard.',
  },
  {
    id: 'a4-49',
    nameEs: 'Afinación de orquesta (Tecla 49 = La 440 Hz)',
    nameEn: 'Orchestra pitch (Key 49 = A 440 Hz)',
    refKeyIndex: 48,
    refFreqHz: 440.0,
    noteLabel: 'La4 · 440.00 Hz',
    descEs: 'Pensada para tocar acompañado de una orquesta normal, un poco más brillante.',
    descEn: 'Designed for playing alongside a standard orchestra, slightly brighter.',
  },
  {
    id: 'a1-1',
    nameEs: 'Empezar desde La grave (Tecla 1 = La1)',
    nameEn: 'Start on low A (Key 1 = A1)',
    refKeyIndex: 0,
    refFreqHz: 55.0,
    noteLabel: 'La1 · 55.00 Hz',
    descEs: 'Hace que la primera tecla de la izquierda sea un La profundo.',
    descEn: 'Sets the very first key on the left to a warm low A.',
  },
  {
    id: 'c2-1',
    nameEs: 'Empezar desde Do grave (Tecla 1 = Do2)',
    nameEn: 'Start on low C (Key 1 = C2)',
    refKeyIndex: 0,
    refFreqHz: 65.406391,
    noteLabel: 'Do2 · 65.41 Hz',
    descEs: 'Hace que el teclado arranque directamente en la nota cero (Do = 0) de Carrillo.',
    descEn: 'Starts the keyboard right on Carrillo’s note zero (C = 0).',
  },
  {
    id: 'a0-1',
    nameEs: 'Bajos súper profundos (Tecla 1 = La0)',
    nameEn: 'Extra-deep bass (Key 1 = A0)',
    refKeyIndex: 0,
    refFreqHz: 27.5,
    noteLabel: 'La0 · 27.50 Hz',
    descEs: 'Conserva los truenos más graves de un piano de cola, dejando pocos agudos.',
    descEn: 'Keeps the deepest rumble of a concert grand, trading away high notes.',
  },
];

const NOTE_NAMES_ES = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'Si♭', 'Si'];
const NOTE_NAMES_EN = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'B♭', 'B'];
const BLACK_PITCH_CLASSES = new Set([1, 3, 6, 8, 10]);

export function midiToName(midi: number, lang: 'es' | 'en' = 'es'): string {
  const pc = ((midi % 12) + 12) % 12;
  const oct = Math.floor(midi / 12) - 1;
  return `${(lang === 'es' ? NOTE_NAMES_ES : NOTE_NAMES_EN)[pc]}${oct}`;
}

export function computeInharmonicityB(freqHz: number): number {
  const f = Math.max(25, Math.min(4500, freqHz));
  const trebleTerm = 0.00022 * Math.pow(f / 261.63, 1.54);
  const bassWoundTerm = f < 95 ? 0.00048 * Math.pow((95 - f) / 67.5, 2.1) : 0;
  return Math.min(0.025, Math.max(0.00012, 0.00013 + trebleTerm + bassWoundTerm));
}

export function computeRailsbackCents(freqHz: number, stretchAmount: number): number {
  if (stretchAmount <= 0) return 0;
  const octFromC4 = Math.log2(freqHz / 261.625565);
  const rawCents = 0.55 * octFromC4 * Math.abs(octFromC4) * Math.abs(octFromC4);
  return Math.max(-28, Math.min(35, rawCents * stretchAmount));
}

export function buildKeyboardLayout(
  variantId: VariantId,
  anchorId: AnchorId,
  railsbackStretch = 1.0,
  lang: 'es' | 'en' = 'es'
): KeyInfo[] {
  const variant = VARIANTS[variantId];
  const anchor = ANCHOR_PRESETS.find((a) => a.id === anchorId) ?? ANCHOR_PRESETS[0];

  const keys: KeyInfo[] = [];

  for (let i = 0; i < variant.numKeys; i++) {
    const midiVisual = variant.firstMidiVisual + i;
    const isBlack = BLACK_PITCH_CLASSES.has(((midiVisual % 12) + 12) % 12);

    let baseFreqHz: number;
    if (variantId === 'dieciseisavos') {
      baseFreqHz = 261.625565 * Math.pow(2, i / 96);
    } else if (variantId === 'tonos-enteros') {
      baseFreqHz = 65.406391 * Math.pow(2, i / 6);
    } else if (variantId === 'estandar') {
      baseFreqHz = 440.0 * Math.pow(2, (i - 48) / 12);
    } else {
      const stepsFromRef = i - anchor.refKeyIndex;
      baseFreqHz = anchor.refFreqHz * Math.pow(2, stepsFromRef / variant.edo);
    }

    const railsback = computeRailsbackCents(baseFreqHz, railsbackStretch);
    const freqHz = baseFreqHz * Math.pow(2, railsback / 1200);
    const inharmonicityB = computeInharmonicityB(freqHz);

    const stepsFromC4 = Math.round(Math.log2(baseFreqHz / 261.625565) * variant.edo);
    const carrilloStep = ((stepsFromC4 % variant.edo) + variant.edo) % variant.edo;
    const carrilloOctave = 4 + Math.floor(stepsFromC4 / variant.edo);
    const carrillo90 = variant.edo === 18 ? carrilloStep * 5 : variant.edo === 90 ? carrilloStep : null;

    const midiFloat = 69 + 12 * Math.log2(freqHz / 440);
    const nearestMidi = Math.round(midiFloat);
    const centsFromNearest12 = Math.round((midiFloat - nearestMidi) * 100);

    keys.push({
      index: i,
      keyNumber: i + 1,
      midiVisual,
      isBlack,
      visualName: midiToName(midiVisual, lang),
      freqHz,
      inharmonicityB,
      carrilloStep,
      carrilloOctave,
      carrillo90,
      nearest12Name: midiToName(nearestMidi, lang),
      centsFromNearest12,
    });
  }

  return keys;
}

export function generateScalaScl(variantId: VariantId): string {
  const v = VARIANTS[variantId];
  const lines = [
    `! sonido13_${v.id}.scl`,
    `! Julián Carrillo - ${v.nameEs} (${v.edo}-EDO) - Sonido 13 Piano Virtual`,
    `Julián Carrillo ${v.edo}-EDO (${v.nameEn})`,
    ` ${v.edo}`,
    `!`,
  ];
  for (let i = 1; i <= v.edo; i++) {
    const cents = (i * 1200) / v.edo;
    lines.push(` ${cents.toFixed(4)}`);
  }
  return lines.join('\n') + '\n';
}

export function generateScalaKbm(variantId: VariantId, anchorId: AnchorId): string {
  const v = VARIANTS[variantId];
  const anchor = ANCHOR_PRESETS.find((a) => a.id === anchorId) ?? ANCHOR_PRESETS[0];
  const refMidi = v.firstMidiVisual + anchor.refKeyIndex;
  return [
    `! sonido13_${v.id}_${anchor.id}.kbm`,
    `! Mapping for ${v.nameEn} anchored at ${anchor.noteLabel}`,
    `0`,
    `0`,
    `127`,
    `${refMidi}`,
    `${refMidi}`,
    `${anchor.refFreqHz.toFixed(4)}`,
    `${v.edo}`,
  ].join('\n') + '\n';
}
