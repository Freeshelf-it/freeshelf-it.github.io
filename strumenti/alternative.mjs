// FreeShelf – genera le pagine "Alternativa gratuita a…" e la sitemap.
// Prende i programmi dal catalogo (index.html) e i prezzi dalla pagina del risparmio (risparmio/index.html),
// così i numeri restano uguali ovunque. Uso: node strumenti/alternative.mjs
import fs from "fs";
import path from "path";

const RADICE = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SITO = "https://freeshelf-it.github.io";
const OGGI = new Date().toISOString().slice(0, 10);

const leggiArray = (file, inizio) => {
  const s = fs.readFileSync(path.join(RADICE, file), "utf8");
  const i = s.indexOf(inizio), j = s.indexOf("];", i);
  return (0, eval)(s.slice(i + inizio.length - 1, j + 1));
};
const PROGRAMMI = leggiArray("index.html", "const PROGRAMMI = [");
const VOCI = leggiArray("risparmio/index.html", "const VOCI = [");

// Per ogni programma: cosa cerca la gente, e due righe scritte a mano, oneste.
const TESTI = {
  "cassetta-pdf": {
    slug: "adobe-acrobat", chi: "Adobe Acrobat", cerca: "unire, dividere, comprimere e firmare PDF",
    perche: "Per unire due PDF, togliere una pagina o mettere una firma non serve un abbonamento da oltre 18 € al mese. Cassetta PDF fa queste operazioni nel browser, senza limiti di file al giorno e senza caricare i documenti su un server.",
    quando: "Acrobat resta utile se devi modificare il testo dentro un PDF, compilare moduli complessi o apporre una firma digitale con valore legale."
  },
  "leggimi": {
    slug: "speechify", chi: "Speechify", cerca: "farsi leggere ad alta voce testi, PDF ed ePub",
    perche: "Ascoltare un libro, una dispensa o un articolo invece di leggerlo aiuta a studiare, a riposare gli occhi e a chi ha la dislessia. Leggimi lo fa gratis, con voci naturali che funzionano anche offline, e ti lascia salvare l'audio in MP3.",
    quando: "Speechify ha più voci famose e un'app con sincronizzazione tra dispositivi: se ti servono quelle, il prezzo è il suo."
  },
  "cv-libero": {
    slug: "zety", chi: "Zety", cerca: "fare un curriculum in PDF",
    perche: "Molti siti di CV ti fanno compilare tutto gratis e chiedono di pagare solo al momento di scaricare il PDF. CV Libero è gratis fino in fondo: curriculum e lettera di presentazione, niente filigrane, niente pagamento al download.",
    quando: "I siti a pagamento offrono più modelli grafici e controlli automatici del testo: valuta tu se valgono l'abbonamento."
  },
  "sottotitoli-facili": {
    slug: "turboscribe", chi: "TurboScribe", cerca: "creare sottotitoli automatici e trascrivere un video",
    perche: "Trascrivere un video o creare i sottotitoli richiede ore a mano. Sottotitoli Facili li crea in automatico con un modello che gira sul tuo computer: il video non viene caricato da nessuna parte.",
    quando: "I servizi online sono più veloci sui file molto lunghi (oltre 45 minuti) e su molte lingue di traduzione."
  },
  "taglia-e-verticalizza": {
    slug: "capcut", chi: "CapCut Pro", cerca: "mettere un video in verticale per Reels, TikTok e Shorts",
    perche: "Per tagliare un video, metterlo in verticale e aggiungere i sottotitoli in stile social non serve un editor completo a pagamento. Taglia e Verticalizza lo fa nel browser, senza filigrana.",
    quando: "CapCut resta più completo per montaggi con molte tracce, effetti e transizioni."
  },
  "pulisci-audio": {
    slug: "adobe-podcast", chi: "Adobe Podcast (Firefly Pro)", cerca: "togliere il rumore di fondo da un audio",
    perche: "Vocali registrati in strada, lezioni con il ronzio del proiettore, video del telefono col vento: Pulisci Audio toglie rumore, ronzii e rimbombo e uniforma il volume, senza caricare i file online.",
    quando: "I servizi in cloud possono ricostruire la voce in modo più spinto: utili per registrazioni molto rovinate."
  },
  "registra-schermo": {
    slug: "loom", chi: "Loom", cerca: "registrare lo schermo del computer con voce e webcam",
    perche: "Per una lezione, un tutorial o una partita non serve un abbonamento: Registra Schermo registra schermo, voce e webcam in MP4, senza filigrana e senza limiti di durata.",
    quando: "Loom conviene ai team che vogliono condividere i video con un link, commenti e statistiche di visione."
  },
  "qr-per-sempre": {
    slug: "qr-code-generator", chi: "i generatori di QR “dinamici”", a: "ai generatori di QR “dinamici”", di: "dei generatori di QR “dinamici”", cerca: "creare un codice QR che non scade",
    perche: "Molti siti di QR \"gratis\" mettono nel codice un loro indirizzo e lo spengono a fine prova se non paghi, quando volantini e menù sono già stampati. QR per Sempre mette il contenuto dentro il codice: non scade mai.",
    quando: "Un QR dinamico serve solo se devi cambiare la destinazione dopo la stampa o contare le scansioni."
  },
  "scanner-tascabile": {
    slug: "camscanner", chi: "CamScanner", cerca: "scansionare documenti con il telefono e fare un PDF",
    perche: "Fotografi documenti e ricevute: Scanner Tascabile li raddrizza, toglie le ombre e crea un PDF con il testo ricercabile, senza filigrane e senza mandare le foto a un server.",
    quando: "Le app a pagamento leggono meglio la scrittura a mano e sincronizzano i documenti nel cloud."
  },
  "fattura-facile": {
    slug: "fatture-in-cloud", chi: "Fatture in Cloud", cerca: "fare la fattura elettronica in regime forfettario",
    perche: "Chi è in regime forfettario emette poche fatture e spesso paga un abbonamento solo per creare il file XML. Fattura Facile lo crea gratis, nel formato ufficiale, pronto da caricare sul portale gratuito dell'Agenzia delle Entrate.",
    quando: "Un gestionale a pagamento conviene se fatturi alla Pubblica Amministrazione o all'estero, o se vuoi l'invio automatico allo SdI."
  },
  "via-lo-sfondo": {
    slug: "remove-bg", chi: "remove.bg", cerca: "togliere lo sfondo da una foto",
    perche: "Foto prodotto per vendere online, adesivi per WhatsApp, foto profilo: Via lo Sfondo toglie lo sfondo in un clic, in alta risoluzione e senza limiti di immagini al mese.",
    quando: "I servizi a pagamento sono più veloci su grandi quantità di foto e offrono un'API per automatizzare."
  },
  "traduci-documenti": {
    slug: "deepl", chi: "DeepL Pro", cerca: "tradurre un documento Word o PDF mantenendo l'impaginazione",
    perche: "Tradurre un documento intero senza rifare l'impaginazione e senza caricarlo su un server: Traduci Documenti mette l'originale a fronte e restituisce il Word tradotto con la stessa grafica, in 36 lingue.",
    quando: "Per testi delicati la qualità di DeepL è spesso più alta, e per uffici pubblici serve comunque una traduzione giurata."
  },
  "converti-tutto": {
    slug: "cloudconvert", chi: "CloudConvert", cerca: "convertire HEIC in JPG, MOV in MP4 e vocali in MP3",
    perche: "Cambiare formato a foto, audio e video senza caricarli online e senza minuti contati: Converti Tutto lo fa nel browser, anche sul telefono.",
    quando: "I convertitori online gestiscono più formati rari e file molto grandi senza impegnare il tuo dispositivo."
  },
  "conti-di-casa": {
    slug: "splitwise", chi: "Splitwise Pro", cerca: "dividere le spese con coinquilini e amici",
    perche: "Chi ha pagato la spesa, chi deve quanto a chi: Conti di Casa tiene i conti di coinquilini, famiglia e viaggi tra amici, si condivide con un link e non chiede di iscriversi.",
    quando: "Splitwise conviene se volete vedere le spese aggiornate in tempo reale su tutti i telefoni senza rimandarvi il link."
  },
  "sticker-studio": {
    slug: "app-sticker-whatsapp", chi: "le app di sticker a pagamento", a: "alle app di sticker a pagamento", di: "delle app di sticker a pagamento", cerca: "fare sticker per WhatsApp e Telegram dalle proprie foto",
    perche: "Molte app di sticker sono piene di pubblicità e chiedono abbonamenti settimanali per togliere la filigrana o creare più sticker. Sticker Studio toglie lo sfondo da solo sul tuo telefono, aggiunge bordo e scritte e scarica sticker pronti per WhatsApp e Telegram, senza filigrana e senza limiti.",
    quando: "Le app restano comode se vuoi sticker animati o i pacchetti già pronti fatti da altri."
  },
  "accordatore": {
    slug: "guitartuna", chi: "GuitarTuna", cerca: "accordare la chitarra e usare il metronomo",
    perche: "Su GuitarTuna l'accordatore base è gratis, ma metronomo, accordature extra e altri strumenti stanno nell'abbonamento, con richieste di pagamento frequenti. Accordatore e Metronomo ha tutto gratis e senza pubblicità: chitarra, basso, ukulele, violino e altri, metronomo completo, diapason e allenamento dell'orecchio.",
    quando: "GuitarTuna resta comodo se vuoi le lezioni e i giochi per imparare gli accordi o le canzoni da suonare insieme."
  },
  "mappe-concettuali": {
    slug: "mindomo", chi: "Mindomo Premium", cerca: "fare mappe concettuali e mentali per studiare",
    perche: "Con Mindomo gratis hai poche mappe; per farne quante vuoi serve l'abbonamento. Mappe Concettuali non ha limiti, crea la mappa dagli appunti, ha i caratteri per la dislessia e la lettura ad alta voce, e scarica il PDF senza filigrana.",
    quando: "Mindomo resta comodo se devi lavorare sulla stessa mappa insieme ad altri in tempo reale o ti servono i diagrammi di Gantt."
  },
  "separa-voce": {
    slug: "moises", chi: "Moises Premium", cerca: "togliere la voce da una canzone e fare basi per karaoke",
    perche: "Con Moises gratis hai poche separazioni al mese; per usarlo davvero serve l'abbonamento. Separa Voce divide voce, batteria, basso e strumenti senza limiti, con un mixer, il rallentatore e l'esportazione in MP3, e il brano non viene caricato su nessun server.",
    quando: "Moises resta comodo sul telefono e se ti servono gli accordi riconosciuti in automatico o più tipi di strumenti separati."
  },
  "ripassa": {
    slug: "quizlet", chi: "Quizlet Plus", cerca: "studiare con flashcard, quiz e ripetizione spaziata",
    perche: "Su Quizlet le modalità Impara e Test complete sono dietro l'abbonamento. Ripassa le dà gratis, insieme alla ripetizione spaziata di Anki: importi i tuoi set da Quizlet o Anki e li condividi con i compagni con un link.",
    quando: "Quizlet resta comodo se vuoi i milioni di set già pronti creati da altri studenti e le spiegazioni dei libri di testo."
  },
  "traduci-latino-greco": {
    slug: "vocabolario-latino-online", chi: "un vocabolario di latino online a pagamento", a: "a un vocabolario di latino a pagamento", di: "di un vocabolario di latino a pagamento", cerca: "tradurre e analizzare una versione di latino o greco",
    perche: "Per una versione di latino o greco servono il lemma, il paradigma e l'analisi di ogni forma. Latino e Greco li mostra toccando la parola, scrive una bozza di traduzione con l'AI e legge il testo con la pronuncia scolastica o restituita.",
    quando: "Un vocabolario cartaceo o digitale ufficiale resta il riferimento per esami e compiti: usa Latino e Greco come aiuto accanto."
  },
  "fototessera": {
    slug: "cabina-fototessera", chi: "la cabina per fototessere", a: "alla cabina per fototessere", di: "della cabina per fototessere", cerca: "fare la fototessera per carta d'identità e passaporto a casa",
    perche: "Ogni rinnovo di documenti costa una visita alla cabina. Fototessera prepara la foto con le misure ufficiali e lo sfondo chiaro, su un foglio 10×15 da stampare in qualsiasi negozio per pochi centesimi.",
    prezzo: "5–8 € ogni volta, di solito due volte l'anno in famiglia", servizio: true,
    quando: "Se l'ufficio è severo o non hai un posto con buona luce, la cabina o il fotografo restano la strada più sicura."
  }
};

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const testo = s => String(s).replace(/<[^>]+>/g, "");
const euro = n => n.toLocaleString("it-IT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/(\d)(?=(\d{3})+,)/g, "$1.");

const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="33" width="32" height="4" rx="1.5" fill="#8a5a33"/><rect x="7" y="13" width="6" height="20" rx="1.2" fill="#1f6b4a"/><rect x="14" y="9" width="6" height="24" rx="1.2" fill="#b7791f"/><rect x="21" y="16" width="6" height="17" rx="1.2" fill="#3d7ea6"/><rect x="28" y="12" width="5" height="21" rx="1.2" fill="#a8483c" transform="rotate(8 30.5 33)"/></svg>`;

const CSS = `
  :root { --carta: #f7f3ea; --carta-2: #efe8d9; --inchiostro: #1f2420; --tenue: #5b625c; --verde: #1f6b4a; --verde-scuro: #154d35; --verde-chiaro: #dcefe4; --ambra: #b7791f; --bianco: #fffdf8; --bordo: #ddd3c0; --rosso: #a8483c;
    --sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; --serif: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: var(--sans); color: var(--inchiostro); background: var(--carta); line-height: 1.6; font-size: 17px; }
  a { color: var(--verde); } a:hover { color: var(--verde-scuro); }
  :focus-visible { outline: 3px solid var(--ambra); outline-offset: 2px; border-radius: 6px; }
  .contenitore { max-width: 860px; margin: 0 auto; padding: 0 22px; }
  header.testata { border-bottom: 1px solid var(--bordo); }
  .barra { display: flex; align-items: center; justify-content: space-between; height: 64px; gap: 16px; max-width: 1120px; }
  .logo { display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--inchiostro); font-family: var(--serif); font-weight: 700; font-size: 1.45rem; }
  .logo svg { width: 34px; height: 34px; } .logo em { font-style: normal; color: var(--verde); }
  .torna { text-decoration: none; color: var(--tenue); font-weight: 600; font-size: .95rem; padding: 8px 12px; border-radius: 999px; }
  .torna:hover { background: var(--carta-2); color: var(--inchiostro); }
  .briciole { font-size: .9rem; color: var(--tenue); margin: 28px 0 0; } .briciole a { color: inherit; }
  h1 { font-family: var(--serif); font-size: clamp(2rem, 4.6vw, 3rem); line-height: 1.1; margin: 10px 0 16px; letter-spacing: -.02em; }
  h2 { font-family: var(--serif); font-size: 1.6rem; line-height: 1.2; margin: 44px 0 12px; }
  .attacco { font-size: 1.18rem; color: var(--tenue); margin: 0 0 24px; }
  .azioni { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; margin: 0 0 8px; }
  .bottone { display: inline-flex; align-items: center; gap: 8px; background: var(--verde); color: #fff; text-decoration: none; font-weight: 700; padding: 13px 22px; border-radius: 12px; }
  .bottone:hover { background: var(--verde-scuro); color: #fff; }
  .secondario { font-weight: 600; }
  .confronto { width: 100%; border-collapse: separate; border-spacing: 0; background: var(--bianco); border: 1px solid var(--bordo); border-radius: 14px; overflow: hidden; margin: 8px 0; }
  .confronto th, .confronto td { text-align: left; padding: 12px 16px; border-bottom: 1px solid var(--bordo); vertical-align: top; }
  .confronto tr:last-child th, .confronto tr:last-child td { border-bottom: 0; }
  .confronto thead th { background: var(--carta-2); font-size: .95rem; }
  .confronto tbody th { font-weight: 600; color: var(--tenue); width: 32%; }
  .confronto .noi { background: var(--verde-chiaro); font-weight: 600; }
  .fonte { font-size: .88rem; color: var(--tenue); }
  ol.passi { padding-left: 1.3em; } ol.passi li { margin: 6px 0; }
  ul.limiti li { margin: 6px 0; }
  details { background: var(--bianco); border: 1px solid var(--bordo); border-radius: 12px; padding: 12px 16px; margin: 10px 0; }
  summary { font-weight: 700; cursor: pointer; }
  .altre { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 10px; padding: 0; list-style: none; }
  .altre a { display: block; background: var(--bianco); border: 1px solid var(--bordo); border-radius: 12px; padding: 12px 14px; text-decoration: none; color: var(--inchiostro); }
  .altre a:hover { border-color: var(--verde); }
  .altre small { display: block; color: var(--tenue); }
  footer { border-top: 1px solid var(--bordo); padding: 26px 0 40px; color: var(--tenue); font-size: .92rem; margin-top: 56px; }
`;

function pagina({ titolo, descrizione, url, immagine, corpo, jsonld }) {
  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titolo)}</title>
<meta name="description" content="${esc(descrizione)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(titolo)}">
<meta property="og:description" content="${esc(descrizione)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${immagine}">
<meta property="og:locale" content="it_IT">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${jsonld.map(j => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n")}
<style>${CSS}</style>
</head>
<body>
<header class="testata">
  <div class="contenitore barra">
    <a class="logo" href="/" aria-label="FreeShelf, vai allo scaffale">${LOGO}<span>Free<em>Shelf</em></span></a>
    <a class="torna" href="/#programmi">Tutti i programmi</a>
  </div>
</header>
<main class="contenitore">
${corpo}
</main>
<footer>
  <div class="contenitore">
    <strong>FreeShelf</strong> – programmi gratis per tutti. I marchi citati appartengono ai rispettivi proprietari e servono solo a confrontare; FreeShelf non è collegato a nessuno di loro. Prezzi controllati a dicembre 2026, possono cambiare.
  </div>
</footer>
<script src="/conta.js" defer></script>
</body>
</html>
`;
}

for (const t of Object.values(TESTI)) {
  t.a = t.a || (/^[AEIOUaeiou]/.test(t.chi) ? "ad " : "a ") + t.chi;
  t.di = t.di || "di " + t.chi;
}
const mille = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const voci = VOCI.map(([id, nome, alt, annuo, mensile, fonte, nota]) => ({ id, nome, alt, annuo, mensile, fonte, nota, p: PROGRAMMI.find(x => x.id === id), t: TESTI[id] }))
  .filter(v => v.p && v.t);
const mancanti = VOCI.filter(v => !TESTI[v[0]]).map(v => v[0]);
if (mancanti.length) console.warn("Senza testi (nessuna pagina):", mancanti.join(", "));

const urlDi = v => `${SITO}/alternative/${v.t.slug}/`;
const generati = [];

for (const v of voci) {
  const { p, t } = v;
  const url = urlDi(v);
  const anno = Math.round(v.annuo * 12);
  const titolo = `Alternativa gratuita ${t.a}: ${p.nome} | FreeShelf`;
  const descrizione = `${p.nome} è l'alternativa gratis ${t.a} per ${t.cerca}. ${testo(p.breve)}`.slice(0, 300);
  const k = voci.indexOf(v); const altre = [1, 2, 3, 4, 5, 6].map(d => voci[(k + d) % voci.length]);
  const faq = [
    [`${p.nome} è davvero gratis?`, `Sì. Niente abbonamento, niente prova che scade, niente filigrane e nessun account da creare. È un progetto open source (licenza ${p.licenza}): il codice è pubblico su GitHub.`],
    ["Devo installare qualcosa?", `No, si apre dal browser${p.piattaforme.includes("Telefono") ? ", anche sul telefono" : " del computer"}. Se vuoi puoi aggiungerlo alla schermata Home come un'app.`],
    ["I miei file vengono caricati su un server?", "No. Il programma lavora sul tuo dispositivo: testi, foto, documenti e registrazioni non lasciano il tuo computer o telefono."],
    [`Quanto risparmio rispetto ${t.a}?`, t.prezzo ? `Circa ${mille(anno)} € all'anno (${v.nota}).` : `Circa ${euro(v.annuo)} € al mese, ${mille(anno)} € all'anno (${v.nota}).`]
  ];
  const jsonld = [
    { "@context": "https://schema.org", "@type": "SoftwareApplication", name: p.nome, applicationCategory: "UtilitiesApplication", operatingSystem: "Web browser",
      url: p.app, description: testo(p.breve), image: `${p.app}anteprima.jpg`, isAccessibleForFree: true, inLanguage: "it",
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "FreeShelf", item: `${SITO}/` },
      { "@type": "ListItem", position: 2, name: "Alternative gratuite", item: `${SITO}/alternative/` },
      { "@type": "ListItem", position: 3, name: `Alternativa ${t.a}`, item: url } ] }
  ];
  const corpo = `
  <p class="briciole"><a href="/">FreeShelf</a> › <a href="/alternative/">Alternative gratuite</a> › ${esc(t.chi)}</p>
  <h1>Alternativa gratuita ${esc(t.a)}: ${esc(p.nome)}</h1>
  <p class="attacco">${esc(t.perche)}</p>
  <div class="azioni">
    <a class="bottone" href="${p.app}">Apri ${esc(p.nome)}, gratis</a>
    <a class="secondario" href="/risparmio/">Calcola quanto risparmi con tutti i programmi</a>
  </div>

  <h2>${esc(p.nome)} e ${esc(t.chi)} a confronto</h2>
  <table class="confronto">
    <thead><tr><th></th><th class="noi">${esc(p.nome)}</th><th>${esc(v.alt)}</th></tr></thead>
    <tbody>
      <tr><th>Prezzo</th><td class="noi">0 €, per sempre</td><td>${t.prezzo ? esc(t.prezzo) : `circa ${euro(v.annuo)} € al mese con l'annuale${v.mensile > v.annuo ? `, ${euro(v.mensile)} € mese per mese` : ""}`}</td></tr>
      <tr><th>In un anno</th><td class="noi">0 €</td><td>circa ${mille(anno)} €</td></tr>${t.servizio ? "" : `
      <tr><th>Account</th><td class="noi">Non serve</td><td>Serve un account</td></tr>
      <tr><th>Codice</th><td class="noi">Aperto (${esc(p.licenza)})</td><td>Chiuso</td></tr>`}
      <tr><th>Dove lavora</th><td class="noi">Sul tuo dispositivo, i file non escono</td><td>${t.servizio ? "In cabina o dal fotografo" : "Sui server del servizio o nell'app"}</td></tr>
    </tbody>
  </table>
  <p class="fonte">Prezzo di ${esc(v.alt)}: ${esc(v.nota)}. <a href="${v.fonte}" rel="nofollow noopener">Fonte</a>.</p>

  <h2>Cosa fa ${esc(p.nome)}</h2>
  <p>${esc(testo(p.descrizione))}</p>

  <h2>Come si usa</h2>
  <ol class="passi">${p.passi.map(x => `<li>${x}</li>`).join("")}</ol>
  <p><a class="bottone" href="${p.app}">Apri ${esc(p.nome)}</a></p>

  <h2>Quello che non fa (per onestà)</h2>
  <ul class="limiti">${p.limiti.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
  <p>${esc(t.quando)}</p>

  <h2>Domande frequenti</h2>
  ${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n  ")}

  <h2>Altre alternative gratuite</h2>
  <ul class="altre">${altre.map(x => `<li><a href="/alternative/${x.t.slug}/"><b>${esc(x.p.nome)}</b><small>al posto ${esc(x.t.di)}</small></a></li>`).join("")}</ul>
  <p><a href="/alternative/">Vedi tutte le alternative gratuite</a></p>
`;
  const dir = path.join(RADICE, "alternative", t.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), pagina({ titolo, descrizione, url, immagine: `${p.app}anteprima.jpg`, corpo, jsonld }));
  generati.push(url);
}

// pagina indice
{
  const url = `${SITO}/alternative/`;
  const totale = Math.round(voci.reduce((s, v) => s + v.annuo, 0) * 12);
  const corpo = `
  <p class="briciole"><a href="/">FreeShelf</a> › Alternative gratuite</p>
  <h1>Alternative gratuite ai programmi in abbonamento</h1>
  <p class="attacco">Per ogni app che paghi al mese per una cosa sola, FreeShelf ha un programma gratis che fa lo stesso lavoro nel browser, senza account e senza caricare i tuoi file. Insieme valgono circa ${mille(totale)} € all'anno di abbonamenti.</p>
  <ul class="altre">${voci.map(x => `<li><a href="/alternative/${x.t.slug}/"><b>Al posto ${esc(x.t.di)}</b><small>${esc(x.p.nome)}: ${esc(x.t.cerca)}</small></a></li>`).join("")}</ul>
  <p style="margin-top:24px"><a class="bottone" href="/risparmio/">Calcola quanto risparmi tu</a></p>
`;
  const jsonld = [{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: voci.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: urlDi(x), name: `Alternativa gratuita ${x.t.a}` })) }];
  fs.writeFileSync(path.join(RADICE, "alternative", "index.html"), pagina({ titolo: "Alternative gratuite a Acrobat, Speechify, CapCut, DeepL e altri | FreeShelf", descrizione: "Programmi gratis e senza account al posto delle app in abbonamento: PDF, lettura ad alta voce, curriculum, sottotitoli, video, fatture, QR e altro. Tutto nel browser.", url, immagine: `${SITO}/anteprima.jpg`, corpo, jsonld }));
  generati.unshift(url);
}

// sitemap: pagina principale, risparmio, programmi, alternative
const urls = [`${SITO}/`, `${SITO}/risparmio/`, ...PROGRAMMI.filter(p => p.app && p.app.startsWith(SITO)).map(p => p.app), ...generati];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...new Set(urls)].map(u => `  <url><loc>${u}</loc><lastmod>${OGGI}</lastmod></url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(RADICE, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(RADICE, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /social/\n\nSitemap: ${SITO}/sitemap.xml\n`);
console.log("pagine:", generati.length, "indirizzi nella sitemap:", new Set(urls).size);
