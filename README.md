# Eudia

Tastiera per scrivere in greco antico, con accenti e spiriti, da una normale tastiera italiana.

**[Apri la tastiera](https://wildpino.github.io/eudia/)**

Non serve installare nulla. Il testo resta nel browser, si può copiare con un clic e si ritrova alla visita successiva. La pagina segnala le parole a cui manca uno spirito o un accento e apre le parole nel dizionario Logeion.

Su telefono la conversione mentre si digita non è ancora garantita: si può usare la tastiera disegnata nella pagina.

## Come si scrive

Le lettere seguono quasi sempre il suono: `a` α, `b` β, `g` γ. Quelle da ricordare:

| h | q | c | x | y | w | f | u | j | v |
|---|---|---|---|---|---|---|---|---|---|
| η | θ | ξ | χ | ψ | ω | φ | υ | ς | ϝ |

I segni si digitano dopo la lettera, in qualsiasi ordine:

| Tasto | Segno | Esempio |
|---|---|---|
| `/` | acuto | `a/` ά |
| `\` | grave | `a\` ὰ |
| `=` | circonflesso | `a=` ᾶ |
| `<` | spirito dolce | `a<` ἀ |
| `>` | spirito aspro | `a>` ἁ |
| `\|` | iota sottoscritto | `w\|` ῳ |
| `+` | dieresi | `i+` ϊ |
| `:` | punto in alto | `:` · |

Il sigma finale è automatico: `lo/gos` diventa λόγος. F2 passa dal greco al latino e viceversa.

## Sviluppo

HTML, CSS e JavaScript senza librerie né compilazione. Per aprire la pagina in locale serve un server qualsiasi, per esempio:

```
python -m http.server
```

Le prove richiedono Node 22 o successivo:

```
node --test
```

Le scelte e le regole complete sono in [docs/progetto.md](docs/progetto.md).

## Licenza

[MIT](LICENSE). Lo schema dei tasti riprende quello della tastiera greca di Giuseppe Frappa su poesialatina.it.
