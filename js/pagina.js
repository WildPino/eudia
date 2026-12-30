// Eventi, pulsanti e salvataggio. Le regole stanno in greco.js e controllo.js.

import { digita } from './greco.js';
import { controlla, parolaIn } from './controllo.js';
import { disegnaLettere, disegnaSegni, disegnaTastiera } from './schema.js';

const DIZIONARIO = 'https://logeion.uchicago.edu/';
const CHIAVE = 'eudia';
const MASSIMO_SEGNALAZIONI = 2; // stanno su una riga

const $ = (id) => document.getElementById(id);
const area = $('testo');

const preferenze = {
  testo: '',
  spiritiScambiati: false,
  segnala: true,
  tastiera: false,
  ...leggi(),
};
let inGreco = true;
let maiuscole = false;

// --- Salvataggio ---------------------------------------------------------
// Il browser può negare l'archivio, per esempio in navigazione privata.

function leggi() {
  try {
    return JSON.parse(localStorage.getItem(CHIAVE)) ?? {};
  } catch {
    return {};
  }
}

function salva() {
  preferenze.testo = area.value;
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(preferenze));
  } catch {
    // La pagina funziona lo stesso, ma non ricorda il testo.
  }
}

// --- Scrittura -----------------------------------------------------------

let modificaInCorso = false;

/**
 * Sostituisce un tratto di testo conservando la cronologia di Ctrl+Z:
 * execCommand è obsoleto, ma è l'unico modo che non la cancella.
 */
function sostituisci(da, a, testo) {
  area.focus();
  if (da === a && testo === '') return;

  area.setSelectionRange(da, a);
  modificaInCorso = true;
  const riuscito = testo
    ? document.execCommand('insertText', false, testo)
    : document.execCommand('delete');
  modificaInCorso = false;

  if (!riuscito) {
    area.setRangeText(testo, da, a, 'end');
    area.dispatchEvent(new Event('input'));
  }
}

function scrivi(caratteri) {
  const { da, a, testo } = digita(
    area.value,
    area.selectionStart,
    area.selectionEnd,
    caratteri,
    preferenze,
  );
  sostituisci(da, a, testo);
}

area.addEventListener('beforeinput', (evento) => {
  const daConvertire =
    inGreco &&
    !modificaInCorso &&
    !evento.isComposing &&
    evento.inputType === 'insertText' &&
    evento.data;
  if (!daConvertire) return;

  evento.preventDefault();
  scrivi(evento.data);
  illumina(evento.data);
});

function scegliModo(greco) {
  inGreco = greco;
  document.body.dataset.scrittura = greco ? 'greco' : 'latino';
  for (const pulsante of document.querySelectorAll('[data-modo]')) {
    pulsante.setAttribute('aria-pressed', (pulsante.dataset.modo === 'greco') === greco);
  }
  area.focus();
}

document.addEventListener('keydown', (evento) => {
  if (evento.key !== 'F2') return;
  evento.preventDefault();
  scegliModo(!inGreco);
});

// --- Schema --------------------------------------------------------------

function illumina(tasto) {
  for (const pulsante of document.querySelectorAll('[data-tasto]')) {
    if (pulsante.dataset.tasto !== tasto.toLowerCase()) continue;
    pulsante.classList.add('premuto');
    setTimeout(() => pulsante.classList.remove('premuto'), 150);
  }
}

function ridisegna() {
  disegnaSegni($('segni'), preferenze);
  disegnaTastiera($('tastiera'), preferenze, maiuscole);
}

function mostraTastiera(visibile) {
  preferenze.tastiera = visibile;
  $('tastiera').hidden = !visibile;
  document.body.classList.toggle('con-tastiera', visibile);
  $('mostra-tastiera').setAttribute('aria-expanded', visibile);
  $('mostra-tastiera').textContent = visibile ? 'Nascondi tastiera' : 'Mostra tastiera';
}

// Premere un pulsante non deve togliere il cursore dal testo.
document.addEventListener('mousedown', (evento) => {
  if (evento.target.closest('button')) evento.preventDefault();
});

document.addEventListener('click', (evento) => {
  const pulsante = evento.target.closest('button');
  if (!pulsante) return;

  if (pulsante.dataset.modo) {
    scegliModo(pulsante.dataset.modo === 'greco');
  } else if ('maiuscole' in pulsante.dataset) {
    maiuscole = !maiuscole;
    ridisegna();
  } else if (pulsante.dataset.tasto) {
    scrivi(pulsante.dataset.tasto);
    if (maiuscole) {
      maiuscole = false;
      ridisegna();
    }
  }
});

// --- Pulsanti ------------------------------------------------------------

$('copia').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(area.value.normalize('NFC'));
    $('copia').textContent = 'Copiato';
    setTimeout(() => ($('copia').textContent = 'Copia tutto'), 1500);
  } catch {
    area.focus();
    area.select();
    avvisa('Copia non riuscita: il testo è selezionato, premi Ctrl+C.');
  }
});

$('cerca').addEventListener('click', () => {
  const parola = parolaIn(area.value, area.selectionStart);
  if (!parola) {
    avvisa('Metti il cursore su una parola greca.');
    area.focus();
    return;
  }
  window.open(DIZIONARIO + encodeURIComponent(parola), '_blank', 'noopener');
});

$('mostra-tastiera').addEventListener('click', () => {
  mostraTastiera(!preferenze.tastiera);
  salva();
  area.focus();
});

$('cancella').addEventListener('click', () => sostituisci(0, area.value.length, ''));

$('scambia-spiriti').addEventListener('change', (evento) => {
  preferenze.spiritiScambiati = evento.target.checked;
  ridisegna();
  salva();
});

$('segnala').addEventListener('change', (evento) => {
  preferenze.segnala = evento.target.checked;
  mostraSegnalazioni();
  salva();
});

// --- Avvisi e segnalazioni -------------------------------------------------

let fineAvviso;

function avvisa(messaggio) {
  $('avviso').textContent = messaggio;
  $('segnalazioni').hidden = true;
  clearTimeout(fineAvviso);
  fineAvviso = setTimeout(() => {
    $('avviso').textContent = '';
    $('segnalazioni').hidden = false;
  }, 4000);
}

function mostraSegnalazioni() {
  const scrivendo =
    document.activeElement === area && area.selectionStart === area.selectionEnd
      ? area.selectionEnd
      : -1;
  const trovate = preferenze.segnala
    ? controlla(area.value).filter(({ fine }) => fine !== scrivendo)
    : [];

  const elenco = $('segnalazioni');
  elenco.replaceChildren();
  if (trovate.length === 0) return;

  elenco.append('Da rivedere: ');
  trovate.slice(0, MASSIMO_SEGNALAZIONI).forEach(({ inizio, fine, parola, problema }, i) => {
    const vai = document.createElement('button');
    vai.type = 'button';
    vai.textContent = `${parola}, ${problema}`;
    vai.addEventListener('click', () => {
      area.focus();
      area.setSelectionRange(inizio, fine);
    });
    if (i > 0) elenco.append('; ');
    elenco.append(vai);
  });
  const altre = trovate.length - MASSIMO_SEGNALAZIONI;
  if (altre > 0) elenco.append(altre === 1 ? ' e un’altra' : ` e altre ${altre}`);
}

let prossimoControllo;

function controllaTraPoco() {
  clearTimeout(prossimoControllo);
  prossimoControllo = setTimeout(mostraSegnalazioni, 250);
}

area.addEventListener('input', () => {
  salva();
  controllaTraPoco();
});
area.addEventListener('blur', controllaTraPoco);
document.addEventListener('selectionchange', controllaTraPoco);

// --- Avvio ---------------------------------------------------------------

area.value = preferenze.testo;
$('scambia-spiriti').checked = preferenze.spiritiScambiati;
$('segnala').checked = preferenze.segnala;
disegnaLettere($('lettere'));
ridisegna();
mostraTastiera(preferenze.tastiera);
mostraSegnalazioni();
area.focus();
