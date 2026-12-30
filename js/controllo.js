// Controllo dei segni e ricerca della parola (docs/progetto.md, sezioni 3.7 e 3.8).
// Segnala solo segni mancanti o fuori posto: non sa se un accento è quello giusto.

import { eElisione, IN_PAROLA } from './greco.js';

const PAROLE = new RegExp(`(?:${IN_PAROLA.source})+`, 'gu');
const APICE_NUMERALE = /[\u0374\u02b9]/;

const SPIRITI = /[\u0313\u0314]/;
const ACCENTI = /[\u0300\u0301\u0342]/;
const DIERESI = /\u0308/;

const VOCALI = 'αεηιουω';
const DITTONGHI = ['αι', 'ει', 'οι', 'υι', 'αυ', 'ευ', 'ου', 'ηυ', 'ωυ'];

// Proclitiche ed enclitiche, senza segni e con il sigma sempre nella forma σ.
const SENZA_ACCENTO = new Set(
  `ο η οι αι εν ειν εισ εσ εκ εξ ει ωσ ου ουκ ουχ
   τε γε κε κεν νυ νυν περ ρα τοι θην
   τισ τι τινα τινοσ τινι τινε τινεσ τινων τισι τισιν τινασ του τευ τεω τω
   που ποτε πω πωσ πη ποθεν ποθι ποι
   με μου μευ μοι σε σου σεο σευ σοι ε εο ευ εθεν μιν νιν
   σφε σφι σφιν σφισι σφισιν σφασ σφεασ σφεων σφωε σφωιν
   ειμι εσσι εστι εστιν εστον εσμεν ειμεν εστε εισι εισιν
   φημι φησι φησιν φαμεν φατε φασι φασιν`.split(/\s+/),
);

/**
 * Cerca le parole a cui manca un segno.
 *
 * @param {string} testo
 * @returns {{inizio: number, fine: number, parola: string, problema: string}[]}
 */
export function controlla(testo) {
  const segnalate = [];
  for (const trovata of testo.matchAll(PAROLE)) {
    const [parola] = trovata;
    const inizio = trovata.index;
    const fine = inizio + parola.length;
    const seguente = testo.charAt(fine);
    if (eNumerale(parola, seguente)) continue;

    const elisa = eElisione(testo.slice(0, fine), seguente);
    const problema = esamina(parola, elisa);
    if (problema) segnalate.push({ inizio, fine, parola, problema });
  }
  return segnalate;
}

function esamina(parola, elisa) {
  const lettere = scomponi(parola);
  if (lettere.length === 0) return null;
  if (lettere.length === 1 && !eVocale(lettere[0])) return null;
  if (lettere.length > 1 && lettere.every((l) => l.maiuscola)) return null;

  const [prima, seconda] = lettere;
  if (eVocale(prima)) {
    const conSpirito = eDittongo(prima, seconda) ? seconda : prima;
    if (!SPIRITI.test(conSpirito.segni)) {
      return SPIRITI.test(prima.segni) ? 'spirito fuori posto' : 'manca lo spirito';
    }
  }

  const accentata = lettere.some((l) => ACCENTI.test(l.segni));
  const nuda = lettere.map((l) => l.base).join('').replaceAll('ς', 'σ');
  if (!accentata && !elisa && !SENZA_ACCENTO.has(nuda)) return "manca l'accento";
  return null;
}

function scomponi(parola) {
  const lettere = parola.normalize('NFD').match(/\p{L}\p{M}*/gu) ?? [];
  return lettere.map((lettera) => {
    const base = lettera.charAt(0).toLowerCase();
    return { base, segni: lettera.slice(1), maiuscola: base !== lettera.charAt(0) };
  });
}

function eVocale(lettera) {
  return VOCALI.includes(lettera.base);
}

function eDittongo(prima, seconda) {
  return (
    seconda !== undefined &&
    DITTONGHI.includes(prima.base + seconda.base) &&
    !DIERESI.test(seconda.segni)
  );
}

/** I numerali greci terminano con un apice: ιβʹ. */
function eNumerale(parola, seguente) {
  return APICE_NUMERALE.test(parola + seguente);
}

/**
 * Parola greca in cui si trova il cursore, pronta da cercare nel dizionario:
 * l'accento grave diventa acuto, come nelle voci.
 */
export function parolaIn(testo, posizione) {
  let inizio = posizione;
  let fine = posizione;
  while (inizio > 0 && IN_PAROLA.test(testo[inizio - 1])) inizio--;
  while (fine < testo.length && IN_PAROLA.test(testo[fine])) fine++;
  return testo
    .slice(inizio, fine)
    .normalize('NFD')
    .replaceAll('\u0300', '\u0301')
    .normalize('NFC');
}
