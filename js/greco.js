// Regole di scrittura del greco antico (docs/progetto.md, sezioni 3.1-3.6).
// Questo file non sa nulla della pagina: riceve un testo e dice come modificarlo.

const TASTI = 'abgdezhqiklmncoprsjtufxywvABGDEZHQIKLMNCOPRSJTUFXYWV';
const GRECO = 'αβγδεζηθικλμνξοπρσςτυφχψωϝΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΣΤΥΦΧΨΩϜ';

/** Carattere greco prodotto da ogni tasto, segni esclusi. */
export const LETTERE = new Map([...TASTI].map((tasto, i) => [tasto, GRECO[i]]));
LETTERE.set(':', '·');

/** Segno che ogni tasto aggiunge alla lettera precedente. */
export const SEGNI = new Map([
  ['/', { gruppo: 'accento', segno: '\u0301' }],
  ['\\', { gruppo: 'accento', segno: '\u0300' }],
  ['=', { gruppo: 'accento', segno: '\u0342' }],
  ['<', { gruppo: 'spirito', segno: '\u0313' }],
  ['>', { gruppo: 'spirito', segno: '\u0314' }],
  ['+', { gruppo: 'dieresi', segno: '\u0308' }],
  ['|', { gruppo: 'iota', segno: '\u0345' }],
]);

// Unicode compone la lettera con i segni solo se si susseguono in quest'ordine.
const GRUPPI = ['dieresi', 'spirito', 'accento', 'iota'];
const GRUPPO_DEL_SEGNO = new Map(
  [...SEGNI.values()].map(({ gruppo, segno }) => [segno, gruppo]),
);

const CON_SEGNI = 'αεηιουωρΑΕΗΙΟΥΩΡ';
/** Un carattere che fa parte di una parola greca: lettera, o segno separato. */
export const IN_PAROLA = /(?=\p{Script=Greek})\p{L}|\p{M}/u;

const APOSTROFI = "'’ʼ᾽";
const VIRGOLETTE_APERTE = "'‘";

/**
 * Calcola la modifica da fare quando si digitano dei caratteri.
 *
 * @param {string} testo contenuto attuale
 * @param {number} inizio inizio della selezione, o posizione del cursore
 * @param {number} fine fine della selezione
 * @param {string} caratteri ciò che è stato digitato
 * @param {{spiritiScambiati?: boolean}} [opzioni]
 * @returns {{da: number, a: number, testo: string}} il tratto da `da` ad `a`
 *   va sostituito con `testo`; il cursore va alla fine del testo inserito
 */
export function digita(testo, inizio, fine, caratteri, opzioni = {}) {
  const dopo = testo.slice(fine);
  let prima = testo.slice(0, inizio);
  let da = inizio;

  for (const carattere of caratteri) {
    const { togli, metti } = passo(prima, dopo, carattere, opzioni);
    const taglio = prima.length - togli;
    prima = prima.slice(0, taglio) + metti;
    da = Math.min(da, taglio);
  }
  return { da, a: fine, testo: prima.slice(da) };
}

/** Effetto di un solo carattere: quanto togliere prima del cursore e cosa mettere. */
function passo(prima, dopo, carattere, opzioni) {
  const ultima = ultimaLettera(prima);

  const segno = SEGNI.get(scambiaSpiriti(carattere, opzioni));
  if (segno && FORME.has(scomponi(ultima).base)) {
    const nuova = aggiungiSegno(ultima, segno);
    return nuova === null
      ? { togli: 0, metti: '' }
      : { togli: ultima.length, metti: nuova };
  }

  const greco =
    carattere === 's' ? sigma(prima, dopo) : (LETTERE.get(carattere) ?? carattere);
  const sigmaNonFinale =
    ultima === 'ς' && (eLettera(greco) || eElisione(prima, greco));
  return sigmaNonFinale
    ? { togli: 1, metti: 'σ' + greco }
    : { togli: 0, metti: greco };
}

function scambiaSpiriti(tasto, { spiritiScambiati = false }) {
  if (spiritiScambiati && tasto === '<') return '>';
  if (spiritiScambiati && tasto === '>') return '<';
  return tasto;
}

// --- Segni ---------------------------------------------------------------

/** Restituisce la lettera con il segno aggiunto, o null se non può portarlo. */
function aggiungiSegno(lettera, { gruppo, segno }) {
  const { base, segni, altri } = scomponi(lettera);
  const nuovi = { ...segni, [gruppo]: segno };
  return ammessi(base, nuovi) ? componi(base, nuovi, altri) : null;
}

function scomponi(lettera) {
  const [base, ...resto] = lettera.normalize('NFD');
  const segni = {};
  let altri = '';
  for (const segno of resto) {
    const gruppo = GRUPPO_DEL_SEGNO.get(segno);
    if (gruppo) segni[gruppo] = segno;
    else altri += segno;
  }
  return { base, segni, altri };
}

function componi(base, segni, altri = '') {
  const ordinati = GRUPPI.map((gruppo) => segni[gruppo] ?? '').join('');
  return (base + altri + ordinati).normalize('NFC');
}

/**
 * I segni sono ammessi se la lettera li porta tutti in almeno un carattere
 * unico, magari insieme ad altri: Α con il solo circonflesso è di passaggio
 * verso Ἆ, mentre ε non porta mai il circonflesso.
 */
function ammessi(base, segni) {
  const presenti = Object.values(segni);
  return FORME.get(base).some((forma) => presenti.every((s) => forma.includes(s)));
}

/** Per ogni lettera, i gruppi di segni che formano con essa un carattere unico. */
const FORME = new Map(
  [...CON_SEGNI].map((base) => [
    base,
    combinazioni().filter((segni) => componi(base, segni).length === 1).map(Object.values),
  ]),
);

function combinazioni() {
  return GRUPPI.reduce(
    (parziali, gruppo) => {
      const segni = [...SEGNI.values()].filter((s) => s.gruppo === gruppo);
      return parziali.flatMap((parziale) => [
        parziale,
        ...segni.map(({ segno }) => ({ ...parziale, [gruppo]: segno })),
      ]);
    },
    [{}],
  );
}

// --- Sigma ---------------------------------------------------------------

function sigma(prima, dopo) {
  const seguente = dopo.charAt(0);
  const finale =
    eLettera(ultimaLettera(prima)) &&
    !eLettera(seguente) &&
    !eElisione(prima, seguente);
  return finale ? 'ς' : 'σ';
}

/** Un apostrofo dopo la parola è elisione, se non chiude una virgoletta. */
export function eElisione(prima, carattere) {
  if (carattere === '' || !APOSTROFI.includes(carattere)) return false;
  let inizio = prima.length;
  while (inizio > 0 && IN_PAROLA.test(prima[inizio - 1])) inizio--;
  const primaDellaParola = prima[inizio - 1];
  return primaDellaParola === undefined || !VIRGOLETTE_APERTE.includes(primaDellaParola);
}

// --- Lettere -------------------------------------------------------------

/** Ultima lettera del testo, compresi gli eventuali segni separati. */
function ultimaLettera(testo) {
  let inizio = testo.length - 1;
  while (inizio > 0 && /\p{M}/u.test(testo[inizio])) inizio--;
  return testo.slice(Math.max(inizio, 0));
}

function eLettera(carattere) {
  return /^(?=\p{Script=Greek})\p{L}/u.test(carattere);
}
