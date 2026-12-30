// Prove delle regole di scrittura. I numeri di sezione rimandano a docs/progetto.md.

import test from 'node:test';
import assert from 'node:assert/strict';
import { digita } from '../js/greco.js';

/**
 * Digita un tasto alla volta in un testo. Il segno ¦ indica il cursore,
 * due segni ¦ delimitano una selezione. Senza ¦ si scrive alla fine.
 */
function scrivi(tasti, testo = '', opzioni) {
  const parti = testo.split('¦');
  let contenuto = parti.join('');
  let inizio = parti[0].length;
  let fine = parti.length === 3 ? inizio + parti[1].length : inizio;

  for (const tasto of tasti) {
    const modifica = digita(contenuto, inizio, fine, tasto, opzioni);
    contenuto =
      contenuto.slice(0, modifica.da) + modifica.testo + contenuto.slice(modifica.a);
    inizio = fine = modifica.da + modifica.testo.length;
  }
  return contenuto;
}

function prova(casi, opzioni) {
  for (const [tasti, atteso] of casi) {
    assert.equal(scrivi(tasti, '', opzioni), atteso, `digitando ${tasti}`);
  }
}

test('3.1 lettere minuscole e maiuscole', () => {
  // Uno spazio dopo ogni lettera evita l'effetto del sigma finale.
  const separa = (s) => [...s].join(' ');
  assert.equal(
    scrivi(separa('abgdezhqiklmncoprsjtufxywv')),
    separa('αβγδεζηθικλμνξοπρσςτυφχψωϝ'),
  );
  assert.equal(
    scrivi(separa('ABGDEZHQIKLMNCOPRSJTUFXYWV')),
    separa('ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΣΤΥΦΧΨΩϜ'),
  );
});

test('3.2 un esempio per ogni segno', () => {
  prova([
    ['a/', 'ά'],
    ['a\\', 'ὰ'],
    ['a=', 'ᾶ'],
    ['a<', 'ἀ'],
    ['a>', 'ἁ'],
    ['r>', 'ῥ'],
    ['w|', 'ῳ'],
    ['i+', 'ϊ'],
    [':', '·'],
  ]);
});

test('3.2 tutte le forme accentate, con i segni in ogni ordine', () => {
  const tastoDelSegno = {
    '\u0301': '/', '\u0300': '\\', '\u0342': '=',
    '\u0313': '<', '\u0314': '>', '\u0308': '+', '\u0345': '|',
  };
  const tastoDellaLettera = {
    α: 'a', ε: 'e', η: 'h', ι: 'i', ο: 'o', υ: 'u', ω: 'w', ρ: 'r',
    Α: 'A', Ε: 'E', Η: 'H', Ι: 'I', Ο: 'O', Υ: 'U', Ω: 'W', Ρ: 'R',
  };
  const ordini = (a) =>
    a.length < 2
      ? [a]
      : a.flatMap((x, i) => ordini(a.toSpliced(i, 1)).map((resto) => [x, ...resto]));

  // Le forme si leggono dai blocchi greci di Unicode, non dal codice in prova.
  let forme = 0;
  for (const [da, a] of [[0x0370, 0x03ff], [0x1f00, 0x1fff]]) {
    for (let punto = da; punto <= a; punto++) {
      const forma = String.fromCodePoint(punto);
      const [lettera, ...segni] = forma.normalize('NFD');
      const accentata =
        forma.normalize('NFC') === forma &&
        lettera in tastoDellaLettera &&
        segni.length > 0 &&
        segni.every((s) => s in tastoDelSegno);
      if (!accentata) continue;

      forme++;
      for (const ordine of ordini(segni.map((s) => tastoDelSegno[s]))) {
        const tasti = tastoDellaLettera[lettera] + ordine.join('');
        assert.equal(scrivi(tasti), forma, `digitando ${tasti}`);
      }
    }
  }
  assert.equal(forme, 209);
});

test('3.2 un segno sostituisce quello dello stesso gruppo', () => {
  prova([
    ['a</\\', 'ἂ'],
    ['a<>', 'ἁ'],
    ['a/=', 'ᾶ'],
    ['w<=|>', 'ᾧ'],
    ['i+/\\', 'ῒ'],
  ]);
});

test('3.2 un segno ripetuto non cambia nulla', () => {
  prova([['a//', 'ά'], ['a<<', 'ἀ'], ['i++', 'ϊ'], ['w||', 'ῳ']]);
});

test('3.2 le combinazioni impossibili sono ignorate', () => {
  prova([
    ['e=', 'ε'],
    ['o=', 'ο'],
    ['o|', 'ο'],
    ['a+', 'α'],
    ['i+<', 'ϊ'],
    ['i<+', 'ἰ'],
    ['U<', 'Υ'],
    ['R<', 'Ρ'],
    ['r/', 'ρ'],
  ]);
});

test('3.2 le maiuscole passano per forme provvisorie', () => {
  prova([
    ['A=', 'Α\u0342'],
    ['A=<', 'Ἆ'],
    ['W|/', 'Ώ\u0345'],
    ['W|/<', 'ᾬ'],
    ['A=/', 'Ά'],
  ]);
});

test('3.2 un segno senza lettera scrive sé stesso', () => {
  prova([
    ['=', '='],
    ['a =', 'α ='],
    ['1/2', '1/2'],
    ['b/', 'β/'],
    ['s<', 'σ<'],
  ]);
});

test('3.2 gli spiriti si possono scambiare', () => {
  const scambiati = { spiritiScambiati: true };
  prova([['a<', 'ἁ'], ['a>', 'ἀ'], ['r<', 'ῥ'], ['a</', 'ἅ']], scambiati);
});

test('3.3 sigma finale', () => {
  prova([
    ['logos', 'λογος'],
    ['logosa', 'λογοσα'],
    ['logos ', 'λογος '],
    ['logos.', 'λογος.'],
    ['logoj', 'λογος'],
    ['ossa', 'οσσα'],
    ['w=s', 'ῶς'],
    ['LOGOS', 'ΛΟΓΟΣ'],
    ['A=s', 'Α\u0342ς'],
  ]);
});

test('3.3 sigma isolato o all\'inizio di parola', () => {
  prova([['s', 'σ'], ['s ', 'σ '], ['sofo/s', 'σοφός'], ['o s', 'ο σ'], ['1s', '1σ']]);
  assert.equal(scrivi('s', 'x¦'), 'xσ', 'dopo una lettera latina');
});

test('3.3 sigma davanti all\'apostrofo', () => {
  prova([
    ["os'", "οσ'"],
    ['os’', 'οσ’'],
    ["s'", "σ'"],
    ["'logos'", "'λογος'"],
    ['‘logos’', '‘λογος’'],
    ["o< 'logos'", "ὀ 'λογος'"],
  ]);
  assert.equal(scrivi('s', "ο¦'"), "οσ'");
});

test('3.3 sigma inserito in mezzo a una parola', () => {
  assert.equal(scrivi('s', 'ο¦α'), 'οσα');
  assert.equal(scrivi('s', 'ο¦ α'), 'ος α');
  assert.equal(scrivi('a', 'λογος¦ καί'), 'λογοσα καί');
});

test('3.4 il resto non cambia', () => {
  prova([['12, 3; (4)\n?!', '12, 3; (4)\n?!'], ["'", "'"], ['è', 'è']]);
});

test('3.4 si scrive nel punto del cursore', () => {
  assert.equal(scrivi('/', 'λο¦γος'), 'λόγος');
  assert.equal(scrivi('\\', 'λό¦γος'), 'λὸγος');
  assert.equal(scrivi('/', '¦α'), '/α');
});

test('3.4 ciò che si digita sostituisce la selezione', () => {
  assert.equal(scrivi('b', 'α¦γγ¦δ'), 'αβδ');
  assert.equal(scrivi('/', 'α¦γγ¦δ'), 'άδ');
});

test('3.4 le regole valgono per lettere già greche', () => {
  prova([['α/', 'ά'], ['λογοςα', 'λογοσα']]);
  assert.equal(scrivi('<', 'α\u0301¦'), 'ἄ', 'accento separato dalla lettera');
  assert.equal(scrivi('<', '\u1f71¦'), 'ἄ', 'accento della vecchia tastiera');
});

test('3.4 i segni non previsti restano', () => {
  assert.equal(scrivi('/', 'ᾱ¦'), 'ᾱ\u0301');
  assert.equal(scrivi('\\', 'ᾱ\u0301¦'), 'ᾱ\u0300');
});

test('3.5 il testo prodotto è in forma NFC', () => {
  assert.equal(scrivi('a/').codePointAt(0), 0x03ac);
  assert.equal(scrivi(':').codePointAt(0), 0x00b7);
  for (const tasti of ['mh=nin a>/eide qea\\', 'W|/', 'A=', 'i+=']) {
    const testo = scrivi(tasti);
    assert.equal(testo, testo.normalize('NFC'));
  }
});

test('3.6 differenze dalla vecchia tastiera', () => {
  prova([
    ['U/', 'Ύ'],
    ['I+', 'Ϊ'],
    ['A=<', 'Ἆ'],
    ['a/', '\u03ac'],
    ['logos', 'λογος'],
    [' =', ' ='],
  ]);
});

test('5 più caratteri in un solo evento', () => {
  assert.deepEqual(digita('', 0, 0, 'lo/gos'), { da: 0, a: 0, testo: 'λόγος' });
  assert.deepEqual(digita('ος', 2, 2, 'a/ b'), { da: 1, a: 2, testo: 'σά β' });
});

test('5 la modifica tocca solo ciò che cambia', () => {
  assert.deepEqual(digita('λο', 2, 2, 'g'), { da: 2, a: 2, testo: 'γ' });
  assert.deepEqual(digita('λο', 2, 2, '/'), { da: 1, a: 2, testo: 'ό' });
  assert.deepEqual(digita('ε', 1, 1, '='), { da: 1, a: 1, testo: '' });
});

test('due versi dell\'Iliade, dall\'inizio alla fine', () => {
  prova([
    ['mh=nin a</eide qea\\ Phlhi+a/dew A<xilh=os', 'μῆνιν ἄειδε θεὰ Πηληϊάδεω Ἀχιλῆος'],
    [
      "ou<lome/nhn, h>\\ muri/' A<xaioi=s a</lge' e</qhke",
      "οὐλομένην, ἣ μυρί' Ἀχαιοῖς ἄλγε' ἔθηκε",
    ],
  ]);
});
