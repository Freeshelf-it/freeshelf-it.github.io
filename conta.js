/* FreeShelf – contatore anonimo (licenza MIT)
   Conta solo due cose, senza cookie e senza dati personali, con GoatCounter (open source):
   1. una visita quando si apre una pagina (si invia solo il percorso, es. "/cv-libero/");
   2. un utilizzo, una volta per visita, quando qualcuno comincia davvero a usare un programma
      (scrive o sceglie un file, scarica un risultato o stampa).
   Non invia: testo, file, nomi, indirizzi della pagina dopo "?" o "#", provenienza, dimensioni dello schermo. */
(() => {
  const SITO = "https://freeshelf.goatcounter.com/count";
  const io = document.currentScript;
  const app = io && io.dataset.app; // es. "fattura-facile"; assente sulla pagina principale
  // Per non contare le proprie visite (chi gestisce il sito): aprire una volta una pagina con #non-contarmi alla fine
  // dell'indirizzo; con #contarmi si torna a essere contati. Vale per tutti i programmi, su quel browser.
  try {
    if (location.hash === "#non-contarmi") { localStorage.setItem("freeshelf-non-contare", "1"); history.replaceState(null, "", location.pathname + location.search); }
    if (location.hash === "#contarmi") { localStorage.removeItem("freeshelf-non-contare"); history.replaceState(null, "", location.pathname + location.search); }
  } catch (e) {}
  if (navigator.webdriver || /^(localhost|127\.|\[::1\])/.test(location.hostname) || location.protocol === "file:") return;
  try { if (localStorage.getItem("freeshelf-non-contare") === "1") return; } catch (e) {}

  const invia = (percorso, titolo, evento) => {
    const q = new URLSearchParams({ p: percorso, t: titolo || "", rnd: Math.random().toString(36).slice(2) });
    if (evento) q.set("e", "true");
    const url = `${SITO}?${q}`;
    try { if (navigator.sendBeacon && navigator.sendBeacon(url)) return; } catch (e) {}
    try { fetch(url, { method: "GET", mode: "no-cors", keepalive: true, credentials: "omit" }).catch(() => {}); } catch (e) {}
  };

  invia(location.pathname, app ? document.title.split("–")[0].trim() : "FreeShelf");

  if (!app) return;
  let contato = false;
  const uso = () => { if (contato) return; contato = true; invia(`uso-${app}`, `Uso: ${app}`, true); stop(); };
  const suInput = e => { if (e.isTrusted && e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) uso(); };
  const suClick = e => { const a = e.target.closest && e.target.closest("a[download]"); if (a) uso(); };
  const stop = () => { document.removeEventListener("change", suInput, true); document.removeEventListener("input", suInput, true); document.removeEventListener("click", suClick, true); removeEventListener("beforeprint", uso); removeEventListener("drop", uso, true); };
  document.addEventListener("change", suInput, true);
  document.addEventListener("input", suInput, true);
  document.addEventListener("click", suClick, true);
  addEventListener("beforeprint", uso);
  addEventListener("drop", uso, true);
})();
