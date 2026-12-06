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

/* FreeShelf – "Mandalo a un amico" (licenza MIT)
   Un piccolo avviso, discreto, che compare solo dopo che un programma ti ha dato un risultato
   (un file scaricato, una stampa, una traduzione finita), e solo se:
   - è almeno il secondo risultato che ottieni con FreeShelf (prima ti lasciamo provare in pace);
   - non te l'abbiamo già mostrato negli ultimi 30 giorni, in nessun programma;
   - non hai scelto "Non mostrarlo più".
   Si chiude da solo dopo 15 secondi. Non manda nulla a nessuno finché non premi un pulsante.
   Un programma può segnalare un risultato con: dispatchEvent(new Event("freeshelf:risultato")) */
(() => {
  const io = document.currentScript;
  const app = io && io.dataset.app;
  if (!app || window.top !== window) return;
  const CHIAVE = "freeshelf-condividi";
  const GIORNI = 30, ATTESA = 1400, DURATA = 15000;
  const leggi = () => { try { return JSON.parse(localStorage.getItem(CHIAVE)) || {}; } catch (e) { return {}; } };
  const scrivi = s => { try { localStorage.setItem(CHIAVE, JSON.stringify(s)); } catch (e) {} };
  const contare = () => { try { return !navigator.webdriver && localStorage.getItem("freeshelf-non-contare") !== "1" && location.hostname.endsWith("github.io"); } catch (e) { return false; } };
  const conta = evento => {
    if (!contare()) return;
    const q = new URLSearchParams({ p: `condividi-${evento}-${app}`, t: `Condividi (${evento}): ${app}`, e: "true", rnd: Math.random().toString(36).slice(2) });
    try { navigator.sendBeacon("https://freeshelf.goatcounter.com/count?" + q); } catch (e) {}
  };

  let giaQuesta = false;
  function risultato() {
    if (giaQuesta) return;
    const s = leggi();
    s.risultati = (s.risultati || 0) + 1;
    scrivi(s);
    if (s.mai || s.risultati < 2) return;
    if (s.ultimo && Date.now() - s.ultimo < GIORNI * 864e5) return;
    giaQuesta = true;
    setTimeout(mostra, ATTESA);
  }

  // i risultati: file scaricati (anche quelli creati dal programma), stampe, o un segnale del programma
  const eUnRisultato = a => a && a.hasAttribute && a.hasAttribute("download") && !/\.json$/i.test(a.download || "");
  const clickOriginale = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () { if (eUnRisultato(this)) risultato(); return clickOriginale.apply(this, arguments); };
  document.addEventListener("click", e => { const a = e.target.closest && e.target.closest("a[download]"); if (e.isTrusted && eUnRisultato(a)) risultato(); }, true);
  addEventListener("afterprint", risultato);
  addEventListener("freeshelf:risultato", risultato);

  function mostra() {
    const s = leggi(); s.ultimo = Date.now(); scrivi(s);
    const nome = (document.title.split(/\s[–-]\s/)[0] || "FreeShelf").trim();
    const url = location.origin + location.pathname;
    const messaggio = `Ti consiglio ${nome}: è gratis, senza account e senza pubblicità, funziona dal browser. ${url}`;

    const ombra = document.createElement("div");
    ombra.style.cssText = "position:fixed;z-index:2147483000;left:16px;bottom:16px;max-width:min(360px,calc(100vw - 32px))";
    const r = ombra.attachShadow({ mode: "open" });
    r.innerHTML = `<style>
      .c { font: 15px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: #1f2420; background: #fffdf8; border: 1px solid #ddd3c0; border-radius: 14px; box-shadow: 0 8px 28px rgba(40,30,15,.18); padding: 14px 14px 12px 16px; position: relative; animation: su .35s ease-out; }
      @keyframes su { from { opacity: 0; transform: translateY(10px); } }
      @media (prefers-reduced-motion: reduce) { .c { animation: none; } }
      p { margin: 0 28px 10px 0; } b { font-weight: 700; }
      .a { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
      button { font: inherit; font-size: 14px; font-weight: 600; border-radius: 10px; padding: 7px 12px; cursor: pointer; border: 1px solid #ddd3c0; background: #fff; color: #1f2420; }
      button.p { background: #1f6b4a; border-color: #1f6b4a; color: #fff; }
      button:hover { filter: brightness(.96); }
      button:focus-visible { outline: 3px solid #b7791f; outline-offset: 2px; }
      .x { position: absolute; top: 6px; right: 6px; border: 0; background: transparent; font-size: 20px; line-height: 1; padding: 6px 8px; color: #5b625c; }
      .mai { border: 0; background: transparent; color: #5b625c; font-weight: 400; font-size: 13px; padding: 7px 4px; text-decoration: underline; }
    </style>
    <div class="c" role="status" aria-live="polite">
      <button class="x" aria-label="Chiudi">×</button>
      <p><b>Ti è stato utile?</b> Mandalo a qualcuno che paga ancora un abbonamento per farlo. È il modo migliore per aiutare FreeShelf.</p>
      <div class="a">
        <button class="p" data-f="manda">${navigator.share ? "Condividi" : "WhatsApp"}</button>
        <button data-f="copia">Copia il link</button>
        <button class="mai" data-f="mai">Non mostrarlo più</button>
      </div>
    </div>`;
    document.body.appendChild(ombra);
    conta("visto");
    let timer = setTimeout(chiudi, DURATA);
    ombra.addEventListener("mouseenter", () => clearTimeout(timer));
    ombra.addEventListener("focusin", () => clearTimeout(timer));
    function chiudi() { clearTimeout(timer); ombra.remove(); }
    r.querySelector(".x").onclick = chiudi;
    r.querySelector(".a").onclick = async e => {
      const f = e.target.dataset && e.target.dataset.f; if (!f) return;
      if (f === "mai") { const s = leggi(); s.mai = true; scrivi(s); conta("mai"); return chiudi(); }
      if (f === "copia") {
        try { await navigator.clipboard.writeText(url); e.target.textContent = "Copiato ✓"; conta("copia"); } catch (err) { e.target.textContent = url; }
        clearTimeout(timer); timer = setTimeout(chiudi, 2500); return;
      }
      if (f === "manda") {
        conta("manda");
        if (navigator.share) { try { await navigator.share({ title: nome, text: messaggio.replace(" " + url, ""), url }); } catch (err) {} }
        else window.open("https://wa.me/?text=" + encodeURIComponent(messaggio), "_blank", "noopener");
        chiudi();
      }
    };
  }
})();
