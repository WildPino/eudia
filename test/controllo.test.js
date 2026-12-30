// Prove del controllo dei segni. I numeri di sezione rimandano a docs/progetto.md.

import test from 'node:test';
import assert from 'node:assert/strict';
import { controlla, parolaIn } from '../js/controllo.js';

const problemi = (testo) => controlla(testo).map((s) => [s.parola, s.problema]);

function corretto(...testi) {
  for (const testo of testi) assert.deepEqual(problemi(testo), [], testo);
}

test('3.7 i testi corretti non danno segnalazioni', () => {
  corretto(
    'μῆνιν ἄειδε θεὰ Πηληϊάδεω Ἀχιλῆος οὐλομένην, ἣ μυρί’ Ἀχαιοῖς ἄλγε’ ἔθηκε',
    'ὅτι μὲν ὑμεῖς, ὦ ἄνδρες Ἀθηναῖοι, πεπόνθατε ὑπὸ τῶν ἐμῶν κατηγόρων, οὐκ οἶδα',
    'Δαρείου καὶ Παρυσάτιδος γίγνονται παῖδες δύο',
    'ἐν ἀρχῇ ἦν ὁ λόγος',
  );
});

test('3.7 manca lo spirito', () => {
  assert.deepEqual(problemi('άνθρωπος'), [['άνθρωπος', 'manca lo spirito']]);
  assert.deepEqual(problemi('ουκ οἶδα'), [['ουκ', 'manca lo spirito']]);
  assert.deepEqual(problemi('Αθῆναι'), [['Αθῆναι', 'manca lo spirito']]);
  assert.deepEqual(problemi('ή'), [['ή', 'manca lo spirito']]);
});

test('3.7 spirito fuori posto nel dittongo', () => {
  assert.deepEqual(problemi('ἀυτός'), [['ἀυτός', 'spirito fuori posto']]);
  corretto('αὐτός', 'ἀΐδιος', 'ἀήρ');
});

test('3.7 manca l\'accento', () => {
  assert.deepEqual(problemi('ὁ λογος'), [['λογος', "manca l'accento"]]);
  assert.deepEqual(problemi('ἀνθρωπος'), [['ἀνθρωπος', "manca l'accento"]]);
});

test('3.7 proclitiche ed enclitiche stanno senza accento', () => {
  corretto('ὁ', 'οἱ', 'εἰς', 'ἐξ', 'οὐχ', 'ὡς', 'τις', 'τε', 'ἐστιν', 'φησιν', 'μου');
});

test('3.7 apostrofo di elisione o virgoletta', () => {
  corretto('ἀλλ’ ἐγώ', "δ' ἄρα", 'ἐπ᾽ ἐμέ');
  assert.deepEqual(problemi("'λογος'"), [['λογος', "manca l'accento"]]);
});

test('3.7 maiuscole, lettere isolate e numerali non si controllano', () => {
  corretto('ΛΟΓΟΣ', 'ΑΘΗΝΑΙ', 'β', 'ιβʹ', 'ιβ\u0374');
});

test('3.7 il testo non greco è ignorato', () => {
  corretto('', 'cfr. pp. 12/13', 'logos e è à');
});

test('3.7 la posizione permette di ritrovare la parola', () => {
  const testo = 'il termine λογος, in Eraclito';
  const [{ inizio, fine }] = controlla(testo);
  assert.equal(testo.slice(inizio, fine), 'λογος');
});

test('3.7 riconosce anche accenti separati dalla lettera', () => {
  corretto('λόγος'.normalize('NFD'), 'ἄνθρωπος'.normalize('NFD'));
});

test('3.8 parola al cursore', () => {
  const testo = 'μῆνιν ἄειδε, θεὰ';
  assert.equal(parolaIn(testo, 0), 'μῆνιν');
  assert.equal(parolaIn(testo, 3), 'μῆνιν');
  assert.equal(parolaIn(testo, 11), 'ἄειδε');
  assert.equal(parolaIn(testo, 12), '');
  assert.equal(parolaIn('logos', 2), '');
});

test('3.8 il grave diventa acuto', () => {
  assert.equal(parolaIn('θεὰ', 3), 'θεά');
  assert.equal(parolaIn('ἂν', 1), 'ἄν');
});
