# Eudia

Tastiera per scrivere in greco antico, con accenti e spiriti, da una normale tastiera italiana.

La pagina è in costruzione. Per ora ci sono le regole di scrittura e le loro prove.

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

Il sigma finale è automatico: `lo/gos` diventa λόγος.

## Sviluppo

HTML, CSS e JavaScript senza librerie né compilazione. Le prove richiedono Node 22 o successivo:

```
node --test
```

Le scelte e le regole complete sono in [docs/progetto.md](docs/progetto.md).

## Licenza

[MIT](LICENSE). Lo schema dei tasti riprende quello della tastiera greca di Giuseppe Frappa su poesialatina.it.
