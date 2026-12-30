# Eudia, tastiera per il greco antico: progetto

Stato: **approvato** il 30 dicembre 2026. Se una regola cambia, si aggiorna prima questo documento e poi il codice.

Il nome viene da εὐδία: bel tempo, calma, serenità.

## 1. Perché

La tastiera greca di poesialatina.it permetteva di scrivere in greco politonico da una normale tastiera italiana, senza installare nulla. Oggi la pagina è ancora online ma non si può usare: la grafica non si carica più e il menu copre l'area di testo.

**Obiettivo:** una pagina che chi usava quella tastiera possa usare subito, con le stesse abitudini, e che continui a funzionare negli anni senza manutenzione.

**Per chi:** studenti, insegnanti e studiosi che scrivono parole o brani in greco antico e li incollano altrove.

### Perché usarla

Anche se la vecchia pagina venisse riparata, questa offre tre cose in più:

1. **Rilegge i segni.** Indica le parole a cui manca lo spirito o l'accento, prima che finiscano in un libro o in una tesi.
2. **Porta al dizionario.** Un clic su una parola la apre in Logeion, senza riscriverla.
3. **Non fa perdere il lavoro.** Il testo si ritrova riaprendo la pagina e Ctrl+Z funziona. La vecchia pagina non salva nulla e il suo modo di scrivere impedisce l'annulla.

Per copiare due parole ogni tanto le due pagine si equivalgono, e va bene così: le funzioni in più non devono mai intralciare chi vuole solo scrivere.

## 2. Cosa fa

### Prima versione
- Area di testo che converte mentre si digita.
- Copia tutto, cancella tutto, passaggio tra greco e latino.
- Tabella di segni e lettere sempre visibile; un clic inserisce il carattere.
- Tastiera disegnata, che si mostra o si nasconde con un pulsante.
- Testo e preferenze salvati nel browser.
- Controllo dei segni (sezione 3.7).
- Apertura di una parola nel dizionario (sezione 3.8).
- Passaggio tra greco e latino anche con un tasto, per scrivere testi misti senza mouse.

### Dopo, se serve
- Tasti a schermo per telefono e tablet.
- Uso senza connessione.
- Segni di lunga e breve per la metrica.
- Interfaccia in inglese.

### Fuori dal progetto
- Account, server, statistiche di visita, pubblicità.
- Dizionario proprio, traduzione, correzione automatica: la pagina segnala, decide chi scrive.
- Formattazione del testo: per quella c'è il programma in cui si incolla.

## 3. Regole di scrittura

### 3.1 Lettere

| Tasto | a | b | g | d | e | z | h | q | i | k | l | m | n |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Greco | α | β | γ | δ | ε | ζ | η | θ | ι | κ | λ | μ | ν |

| Tasto | c | o | p | r | s | j | t | u | f | x | y | w | v |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Greco | ξ | ο | π | ρ | σ | ς | τ | υ | φ | χ | ψ | ω | ϝ |

Le maiuscole seguono lo stesso schema. `J` dà Σ.

### 3.2 Segni

Si digitano **dopo** la lettera, in qualsiasi ordine.

| Tasto | Segno | Esempio |
|---|---|---|
| `/` | acuto | `a/` → ά |
| `\` | grave | `a\` → ὰ |
| `=` | circonflesso | `a=` → ᾶ |
| `<` | spirito dolce | `a<` → ἀ |
| `>` | spirito aspro | `a>` → ἁ, `r>` → ῥ |
| `\|` | iota sottoscritto | `w\|` → ῳ |
| `+` | dieresi | `i+` → ϊ |
| `:` | punto in alto | `:` → · |

I due tasti degli spiriti si possono scambiare con un'opzione (decisione 1).

1. **Gruppi.** I segni formano quattro gruppi: accento, spirito, dieresi, iota. Un segno nuovo sostituisce quello dello stesso gruppo e lascia gli altri: `a</\` → ἂ.
2. **Ripetizione.** Lo stesso segno digitato due volte non cambia nulla.
3. **Combinazioni impossibili.** Un segno che la lettera non può mai portare insieme a quelli già presenti è ignorato: `e=` → ε, `i+<` → ϊ.
4. **Forme di passaggio.** Alcune maiuscole senza spirito, come Α con il solo circonflesso, non esistono come carattere unico. Si accettano comunque, formate da due caratteri Unicode, perché aggiungendo lo spirito diventano una forma normale: `A=` → Α͂, poi `<` → Ἆ. Sono 14 in tutto. Rifiutarle farebbe dipendere 27 maiuscole dall'ordine dei tasti.
5. **Segno senza lettera.** Se prima del cursore non c'è una vocale o un rho, il tasto scrive sé stesso: `=` dopo uno spazio resta `=`.

### 3.3 Sigma

- `s` a fine parola appare subito come ς e torna σ appena si aggiunge una lettera: `logo` → λογο, `logos` → λογος, `logosa` → λογοσα.
- Un σ isolato resta σ. Davanti all'apostrofo di elisione resta σ: `os'` → οσ'. Se però la parola è aperta da una virgoletta semplice, l'apostrofo la chiude e il sigma è finale: `'logos'` → 'λογος'.
- `j` continua a dare ς, per chi è abituato a usarlo.
- Inserendo `s` in mezzo a una parola si ottiene σ.

### 3.4 Tutto il resto

- Numeri, spazi, a capo e punteggiatura restano come sono. `;` è già il punto interrogativo greco.
- Il testo **incollato** non viene convertito.
- Se c'è del testo selezionato, ciò che si digita lo sostituisce.
- Le regole valgono anche per lettere già greche, digitate con una tastiera greca o presenti nel testo.
- Segni non previsti, come la lunga su ᾱ, restano al loro posto quando si aggiunge un accento.
- Cancellando non si modifica nessun altro carattere.
- In modalità latina non si converte nulla.

### 3.5 Unicode

Il testo prodotto è sempre in forma NFC, anche quando si copia un testo incollato da altrove. È la forma più compatibile con ricerche, dizionari e programmi di scrittura: ά è U+03AC, non U+1F71 come nella vecchia tastiera.

### 3.6 Differenze volute dalla vecchia tastiera

| Si digita | Prima | Ora | Motivo |
|---|---|---|---|
| `U/` | Ὕ | Ύ | compariva uno spirito non digitato |
| `I+` | Ι | Ϊ | la dieresi andava persa |
| `A=<` | Ἀ | Ἆ | il circonflesso si perdeva se digitato prima dello spirito |
| `a/` | ά (U+1F71) | ά (U+03AC) | forma standard |
| `logos` | λογοσ | λογος | sigma finale automatico |
| `=` dopo spazio | niente | `=` | il tasto sembrava rotto |

### 3.7 Controllo dei segni

Sotto l'area di testo compare un elenco discreto, per esempio: *Da rivedere: λογος, manca l'accento*. Se ne vedono due alla volta, con il conto delle altre. Un clic porta alla parola. Se non c'è nulla da segnalare, l'elenco non compare. La parola che si sta scrivendo non viene segnalata.

| Segnalazione | Regola |
|---|---|
| manca lo spirito | parola che inizia per vocale o dittongo senza spirito |
| spirito fuori posto | spirito sulla prima vocale di un dittongo invece che sulla seconda |
| manca l'accento | parola senza accento che non è proclitica, enclitica o elisa |

Non si controllano le parole tutte maiuscole, le lettere isolate e i numerali greci (ιβʹ).

Prova su testi corretti dell'archivio Perseus, dove ogni segnalazione è in pratica un falso allarme:

| Testo | Parole | Segnalate |
|---|---|---|
| Platone, *Apologia* | 8.750 | 3 |
| Omero, *Iliade* | 111.895 | 4 |
| Senofonte, *Anabasi* | 57.174 | 3 |

In tutto dieci segnalazioni su quasi 178.000 parole, dopo aver aggiunto all'elenco alcune enclitiche omeriche emerse dalla prova stessa. Togliendo l'accento alle parole di quei testi, la mancanza viene riconosciuta nel 90-96% dei casi; il resto sono parole che possono davvero starne senza.

**Limiti, da dire anche nella pagina.** Non riconosce uno spirito sbagliato (dolce invece di aspro), un accento sulla sillaba sbagliata o del tipo sbagliato, né un errore nelle lettere. Nessuna segnalazione non significa quindi "testo corretto". Il controllo si può spegnere, per esempio per testi eolici o epigrafici.

### 3.8 Dizionario

Con il cursore su una parola, "Cerca nel dizionario" apre Logeion in una nuova scheda. Funziona anche con forme flesse: in prova, λόγον ha aperto la voce λόγος. L'accento grave diventa acuto (θεὰ si cerca come θεά), perché così sono scritte le voci. È un semplice collegamento: se Logeion cambiasse indirizzo, il resto continuerebbe a funzionare.

## 4. La pagina

```
+--------------------------------------------------------------+
| Eudia  Tastiera per il greco antico       [ Greco | Latino ] |
+--------------------------------------------------------------+
| | μῆνιν ἄειδε θεὰ                   | Segni, dopo la lettera |
| |                                   | /  acuto     a/   ά    |
|   Da rivedere: λογος, manca l'accento | ...                  |
|   [Copia] [Dizionario] [Tastiera]   | Lettere                |
|                        [Cancella]   | α a alfa    ξ c xi     |
|   +-------------------------------+ | β b beta    ο o omicron|
|   | tastiera, a richiesta         | | ...                    |
|   +-------------------------------+ |                        |
|   [ ] scambia i tasti degli spiriti |                        |
|   [x] segnala i segni mancanti      |                        |
+--------------------------------------------------------------+
```

- **Colori.** Verde quando si scrive in greco, rosso in latino, come i volumi della collana Loeb: si capisce subito in che modalità si è.
- **Tastiera disegnata.** Mostra dove stanno lettere e segni su una tastiera italiana. All'inizio è nascosta; la scelta viene ricordata. Il tasto ⇧ serve a inserire una maiuscola con il mouse.
- **Clic.** Tabella e tastiera inseriscono sempre greco, anche in modalità latina.
- **Niente salti.** Gli avvisi hanno uno spazio riservato: ciò che si sta per cliccare non deve spostarsi.
- All'apertura il cursore è già nell'area di testo.
- "Copia tutto" conferma l'avvenuta copia. "Cancella tutto" si può annullare con Ctrl+Z.
- Caratteri: si usano quelli del sistema con greco politonico (Palatino Linotype, Times New Roman e simili), senza scaricarne.
- Tutto si raggiunge da tastiera; contrasto leggibile; tema chiaro e scuro secondo il sistema.
- Il testo resta nel browser e non viene inviato a nessuno, tranne la singola parola che si sceglie di cercare nel dizionario. La pagina lo dice, perché su un computer condiviso va cancellato.

## 5. Come è fatta

HTML, CSS e JavaScript semplici. Nessuna libreria, nessuna compilazione, nessun file caricato da altri siti: la vecchia pagina si è rotta proprio perché dipendeva da file esterni.

```
index.html          struttura della pagina
stile.css           aspetto
js/greco.js         regole di scrittura (3.1-3.6), senza nulla che riguardi la pagina
js/controllo.js     controllo dei segni (3.7), anch'esso indipendente dalla pagina
js/schema.js        disegno della tabella e della tastiera
js/pagina.js        eventi, pulsanti, salvataggio
favicon.svg         icona
test/               prove delle regole e del controllo
docs/progetto.md    questo documento
README.md           uso, sviluppo, licenza
LICENSE
```

### Scelte tecniche

**Regole calcolate, non elencate.** Un carattere accentato si scompone in lettera e segni con la normalizzazione Unicode, si cambia il segno e si ricompone. Una combinazione è valida se, da sola o con altri segni, porta a un carattere unico. Così non servono tabelle scritte a mano, da cui nascono errori come `U/`.

**Si guarda il carattere, non il tasto.** Conta il simbolo digitato e non la sua posizione, quindi funziona con tastiere italiane, inglesi, Windows e Mac.

**Annulla deve funzionare.** Modificando il testo da codice, il browser può perdere la cronologia di Ctrl+Z. In una prova con Chrome 156, `setRangeText` la perde, mentre `document.execCommand('insertText')` la conserva. Si usa il secondo. È una funzione dichiarata obsoleta ma senza un sostituto equivalente: resta isolata in un solo punto, con `setRangeText` come riserva. Da provare anche su Firefox e Safari.

**Lettera prima del cursore.** Può essere formata da due caratteri Unicode (regola 4 della sezione 3.2): va letta e sostituita per intero.

**Più caratteri insieme.** Il browser può inserire più lettere in un solo evento: le regole si applicano in sequenza a ciascuna.

## 6. Come si verifica

Prove automatiche sulle regole, con lo strumento incluso in Node (`node --test`, dalla versione 22), senza dipendenze:
- ogni lettera delle tabelle, minuscola e maiuscola;
- tutte le 209 combinazioni valide di lettera e segni, con i segni in ogni ordine;
- sostituzione, ripetizione, combinazioni impossibili;
- sigma nei casi della sezione 3.3;
- le differenze della sezione 3.6;
- il controllo dei segni, su frasi corrette e sulle stesse frasi con errori inseriti.

Prove a mano prima di pubblicare: Chrome, Firefox, Edge e Safari; annulla; copia in Word e Google Docs; un brano vero scritto da chi usava la vecchia tastiera.

## 7. Tappe

| Tappa | Risultato | Finita quando |
|---|---|---|
| 0. Progetto | questo documento | è approvato e le decisioni sono prese |
| 1. Regole | `greco.js` e prove | tutte le prove passano |
| 2. Pagina | si scrive, si copia, si ritrova il testo | la pagina sostituisce la vecchia tastiera |
| 3. Aiuti | controllo dei segni e dizionario | l'elenco della sezione 2 è completo |
| 4. Prova d'uso | osservazioni raccolte | chi usava la vecchia tastiera scrive un brano senza aiuto |
| 5. Pubblicazione | GitHub Pages | l'indirizzo pubblico supera le prove a mano |

## 8. Decisioni

| # | Domanda | Decisione |
|---|---|---|
| 1 | Quale tasto per lo spirito aspro? | `>` come nella vecchia tastiera, con opzione per scambiarli; da confermare nella prova d'uso |
| 2 | Nome | Eudia |
| 3 | Licenza | MIT: chiunque può riusare il codice mantenendo la nota di copyright |
| 4 | Citare la vecchia tastiera? | una riga nel README, niente nella pagina |
| 5 | L'apostrofo `'` diventa ’? | no, resta come digitato |
| 6 | Indirizzo | quello gratuito di GitHub Pages; un dominio proprio solo se il progetto prende piede |
| 7 | Il controllo dei segni è acceso all'inizio? | sì, perché è discreto; da confermare nella prova d'uso |
| 8 | Quale tasto passa da greco a latino? | F2, da provare su Windows e Mac |
| 9 | Aspetto della pagina | testo e tabella affiancati, con tastiera a scomparsa |
