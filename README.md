# FreeShelf – il sito

Questo repository contiene il sito **[freeshelf-it.github.io](https://freeshelf-it.github.io)**: lo scaffale dei programmi gratuiti di FreeShelf.

## Aggiungere un programma

1. Apri `index.html` e cerca la sezione `I PROGRAMMI DELLO SCAFFALE`.
2. Copia un blocco `{ ... }` esistente, incollalo dopo l'ultimo (ricordati la virgola tra un blocco e l'altro) e modifica i campi:
   - `id`: nome breve senza spazi (es. `convertitore-pdf`)
   - `nome`, `icona` (un'emoji), `colore` (es. `#3d7ea6`), `categoria`
   - `stato`: `"Prototipo"` oppure `"Stabile"`
   - `breve`: una frase per la scheda; `descrizione`: il testo completo
   - `requisiti`, `passi`, `limiti`: elenchi di frasi
   - `avviso`: facoltativo; `licenza`: es. `"MIT"`
   - `repo`: il nome del repository del programma su GitHub
3. Salva: dopo un minuto il sito si aggiorna da solo.

## Cambiare il nome dell'account GitHub

Se l'organizzazione non si chiama `freeshelf-it`, cambia la riga `const GITHUB_ORG = "freeshelf-it";` in `index.html`.

## Privacy

Il sito non usa cookie, font esterni né pubblicità. Conta visite e utilizzi in forma anonima con GoatCounter (open source, senza dati personali): i numeri sono pubblici su https://freeshelf.goatcounter.com.

## Licenza

[MIT](LICENSE)
