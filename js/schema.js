// Disegno della tabella e della tastiera. I caratteri mostrati si ricavano
// dalle regole di scrittura, quindi lo schema non può contraddirle.

import { digita, LETTERE } from './greco.js';

const NOMI = {
  α: 'alfa', β: 'beta', γ: 'gamma', δ: 'delta', ε: 'epsilon', ζ: 'zeta', η: 'eta',
  θ: 'theta', ι: 'iota', κ: 'kappa', λ: 'lambda', μ: 'mi', ν: 'ni', ξ: 'xi',
  ο: 'omicron', π: 'pi', ρ: 'rho', σ: 'sigma', ς: 'sigma finale', τ: 'tau',
  υ: 'ipsilon', φ: 'fi', χ: 'chi', ψ: 'psi', ω: 'omega', ϝ: 'digamma',
};

/** Per ogni segno, i tasti dell'esempio e il nome. */
const ESEMPI = [
  ['/', 'a/', 'acuto'],
  ['\\', 'a\\', 'grave'],
  ['=', 'a=', 'circonflesso'],
  ['<', 'a<', 'spirito dolce'],
  ['>', 'a>', 'spirito aspro'],
  ['|', 'a|', 'iota sottoscritto'],
  ['+', 'i+', 'dieresi'],
  [':', ':', 'punto in alto'],
];

// Tastiera italiana per Windows. ⇧ davanti a un segno: si preme con Maiusc.
const FILE = [
  ['\\ ⇧|', '1', '2', '3', '4', '5', '6', '⇧/', '8', '9', '⇧=', "'", 'ì'],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'è', '+'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ò', 'à', 'ù'],
  ['⇧', '< ⇧>', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '⇧:', '-'],
];

export function disegnaSegni(contenitore, opzioni) {
  contenitore.replaceChildren(
    ...segni(opzioni).map(({ tasto, esempio, nome, risultato }) =>
      pulsante(
        tasto,
        nome,
        crea('kbd', tasto),
        crea('span', nome),
        crea('span', esempio, 'esempio'),
        crea('b', risultato),
      ),
    ),
  );
}

export function disegnaLettere(contenitore) {
  const tastoDi = new Map([...LETTERE].map(([tasto, lettera]) => [lettera, tasto]));
  contenitore.replaceChildren(
    ...Object.entries(NOMI).map(([lettera, nome]) => {
      const tasto = tastoDi.get(lettera);
      return pulsante(tasto, nome, crea('b', lettera), crea('kbd', tasto), crea('span', nome));
    }),
  );
}

export function disegnaTastiera(contenitore, opzioni, maiuscole) {
  const perTasto = new Map(segni(opzioni).map((segno) => [segno.tasto, segno]));
  contenitore.replaceChildren(
    ...FILE.map((fila) =>
      crea('div', fila.map((tasto) => disegnaTasto(tasto, perTasto, maiuscole)), 'fila'),
    ),
  );
}

function disegnaTasto(tasto, perTasto, maiuscole) {
  if (tasto === '⇧') {
    const blocco = crea('button', '⇧');
    blocco.type = 'button';
    blocco.tabIndex = -1;
    blocco.dataset.maiuscole = '';
    blocco.title = 'Prossima lettera maiuscola';
    blocco.setAttribute('aria-label', blocco.title);
    blocco.setAttribute('aria-pressed', maiuscole);
    return crea('div', [blocco], 'tasto largo');
  }

  const minuscola = LETTERE.get(tasto);
  if (minuscola in NOMI) {
    const premuto = maiuscole ? tasto.toUpperCase() : tasto;
    const lettera = crea('b', LETTERE.get(premuto));
    return crea(
      'div',
      [pulsante(premuto, NOMI[minuscola], lettera, crea('kbd', tasto))],
      'tasto',
    );
  }

  const suoi = tasto.split(' ').filter((t) => perTasto.has(t.at(-1)));
  if (suoi.length === 0) {
    return crea('div', [crea('span', [crea('kbd', tasto)])], 'tasto vuoto');
  }
  return crea(
    'div',
    suoi.map((etichetta) => {
      const segno = perTasto.get(etichetta.at(-1));
      return pulsante(segno.tasto, segno.nome, crea('b', segno.risultato), crea('kbd', etichetta));
    }),
    'tasto segno',
  );
}

function segni(opzioni) {
  const nomi = new Map(ESEMPI.map(([tasto, , nome]) => [tasto, nome]));
  if (opzioni.spiritiScambiati) {
    nomi.set('<', 'spirito aspro').set('>', 'spirito dolce');
  }
  return ESEMPI.map(([tasto, esempio]) => ({
    tasto,
    esempio,
    nome: nomi.get(tasto),
    risultato: digita('', 0, 0, esempio, opzioni).testo,
  }));
}

/** I pulsanti dello schema sono fuori dal giro di Tab: la stessa cosa si fa scrivendo. */
function pulsante(tasto, nome, ...contenuto) {
  const elemento = crea('button', contenuto);
  elemento.type = 'button';
  elemento.tabIndex = -1;
  elemento.dataset.tasto = tasto;
  elemento.title = nome;
  elemento.setAttribute('aria-label', nome);
  return elemento;
}

function crea(nome, contenuto, classe = '') {
  const elemento = document.createElement(nome);
  elemento.className = classe;
  elemento.append(...[contenuto].flat());
  return elemento;
}
