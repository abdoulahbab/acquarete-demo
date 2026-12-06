// Builds the Acquarete demo site (style A, editorial) as plain static HTML.
// Text is kept word-for-word from the published site: Abdo reads it in demo clip 9.
// Usage: node build.mjs   → writes the 6 pages next to this file.
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const DESC = "Acquarete Orobica Impianti Srl: impianti idrici, trattamento acque e manutenzione in provincia di Bergamo. Sito dimostrativo di un'azienda fittizia.";
const NAV = [['index.html', 'Home'], ['chi-siamo.html', 'Chi siamo'], ['servizi.html', 'Servizi'], ['news.html', 'News e gare'], ['lavora-con-noi.html', 'Lavora con noi'], ['contatti.html', 'Contatti']];

const page = (file, title, main) => `<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · Acquarete Orobica Impianti Srl</title><meta name="description" content="${DESC}">
<meta name="robots" content="noindex">
<link rel="stylesheet" href="tokens/aesop.css"><link rel="stylesheet" href="css/site.css"></head><body>
<div class="demo">Sito dimostrativo: azienda fittizia creata per una demo di software. Nomi, numeri e notizie sono inventati.</div>
<header class="site-head"><div class="wrap"><a class="mark" href="index.html">Acquarete Orobica Impianti Srl<small>Seriate (BG) · dal 1998</small></a>
<nav class="site-nav">${NAV.map(([href, label]) => `<a href="${href}"${href === file ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav></div></header>
<main>
${main}
</main>
<footer class="site-foot"><div class="wrap"><span class="mark">Acquarete</span><span>Acquarete Orobica Impianti Srl (fittizia) · Seriate (BG) · P.IVA 00000000000</span><a href="contatti.html">Contatti</a></div></footer>
</body></html>
`;

const intro = (eyebrow, h1) => `<section class="wrap intro"><p class="eyebrow">${eyebrow}</p><h1>${h1}</h1></section>`;

const pages = {
  'index.html': ['Home', `<section class="wrap hero"><div><p class="eyebrow">Impianti idrici · Bergamo</p>
<h1>Acqua, calore e manutenzione per chi non può fermarsi</h1>
<p class="lead">Dal 1998 progettiamo, installiamo e manteniamo impianti idrici, di trattamento acque e centrali termiche per industrie, strutture sanitarie, condomini ed enti pubblici della Lombardia.</p>
<a class="btn" href="servizi.html">Servizi</a></div>
<div class="field" aria-hidden="true"><svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#FFFEF2" stroke-opacity=".28">
<circle cx="430" cy="170" r="40"/><circle cx="430" cy="170" r="90"/><circle cx="430" cy="170" r="150"/><circle cx="430" cy="170" r="220"/><circle cx="430" cy="170" r="300"/><circle cx="430" cy="170" r="390"/>
<circle cx="430" cy="170" r="6" fill="#F2A541" stroke="none"/></svg></div></section>
<section class="band section"><div class="wrap"><dl class="facts">
<div><dt>45 persone</dt><dd>di cui 32 tecnici in campo e 9 in ufficio tecnico, gare e amministrazione.</dd></div>
<div><dt>1.200 interventi l'anno</dt><dd>manutenzioni programmate e chiamate urgenti, con reperibilità 24/7.</dd></div>
<div><dt>ISO 9001 e 14001</dt><dd>sistema di gestione certificato, audit annuale.</dd></div></dl></div></section>
<section class="wrap section"><h2>Ultime notizie</h2><div class="rows compact">
<article class="row"><time datetime="2026-11-18">18 novembre 2026</time><p>Aggiudicata la gara per la manutenzione degli impianti di trattamento acque di tre RSA della provincia.</p><a class="link" href="news.html">Leggi</a></article>
<article class="row"><time datetime="2026-11-03">3 novembre 2026</time><p>Cerchiamo un/una addetto/a ufficio gare e un/una back office tecnico.</p><a class="link" href="lavora-con-noi.html">Posizioni aperte</a></article>
</div></section>`],

  'chi-siamo.html': ['Chi siamo', `${intro('Dal 1998 · Seriate', 'Chi siamo')}
<div class="wrap">
<section class="article"><h2>La società</h2><div>
<p class="lead">Acquarete Orobica nasce nel 1998 a Seriate come piccola impresa di idraulica. Oggi è una società di impianti con tre linee: <b>trattamento acque</b> (addolcimento, osmosi, disinfezione anti-legionella), <b>centrali termiche</b> e <b>manutenzione programmata</b>.</p>
<p>Lavoriamo per circa 380 clienti attivi: il 40% del fatturato viene da contratti di manutenzione pluriennali, il 35% da gare pubbliche e il resto da progetti per l'industria alimentare e sanitaria.</p>
<div class="mix" aria-hidden="true"><span></span><span></span><span></span></div>
<div class="mix-legend" aria-hidden="true"><span><i style="background:var(--brand)"></i>Manutenzione 40%</span><span><i style="background:var(--brand-accent)"></i>Gare pubbliche 35%</span><span><i style="background:var(--line)"></i>Progetti 25%</span></div>
</div></section>
<section class="article"><h2>Come lavoriamo</h2><div>
<p>Ogni intervento produce un rapportino firmato dal cliente, le ore del tecnico e i materiali usati. Oggi i rapportini arrivano in ufficio in parte su carta e in parte via app, e vengono ricontrollati a mano prima della fatturazione mensile.</p>
<p>Per le gare raccogliamo ogni volta certificati, referenze, schede tecniche e dichiarazioni: un lavoro che impegna l'ufficio gare per diversi giorni a procedura.</p>
</div></section>
<section class="article" style="padding-bottom:var(--space-6)"><h2>Qualità</h2><div>
<p>Sistema di gestione certificato ISO 9001:2015 e ISO 14001:2015. Procedure, istruzioni operative e registrazioni sono archiviate nel nostro gestionale documentale, organizzato per cliente e per commessa.</p>
</div></section>
</div>`],

  'servizi.html': ['Servizi', `${intro('Tre linee di lavoro', 'Servizi')}
<section class="wrap section"><div class="rows">
<article class="row"><span class="num">01</span><div><h3>Trattamento acque</h3><p>Addolcitori, osmosi inversa, filtrazione, dosaggio, disinfezione anti-legionella con analisi periodiche.</p></div><span></span></article>
<article class="row"><span class="num">02</span><div><h3>Centrali termiche</h3><p>Progettazione, sostituzione generatori, pompe di calore, contabilizzazione, conduzione e terzo responsabile.</p></div><span></span></article>
<article class="row"><span class="num">03</span><div><h3>Manutenzione</h3><p>Contratti programmati con report trimestrale al cliente, reperibilità 24/7, registro interventi.</p></div><span></span></article>
</div></section>
<section class="band section"><div class="wrap article" style="border-top:0;padding-top:0"><h2>Report per i clienti</h2><div>
<p>Ai clienti con contratto inviamo un report trimestrale con interventi, ore, analisi dell'acqua e prossime scadenze. Il report viene preparato dall'ufficio tecnico a partire dai rapportini e dal gestionale.</p>
</div></div></section>`],

  'news.html': ['News e gare', `${intro('Aggiudicazioni, cantieri, certificazioni', 'News e gare')}
<section class="wrap section" style="padding-bottom:var(--space-6)"><div class="rows">
<article class="row"><time datetime="2026-11-18">18 novembre 2026</time><div><h3>Aggiudicata la manutenzione degli impianti acqua di tre RSA</h3><p>Contratto triennale per trattamento acque e prevenzione legionella in tre residenze per anziani della provincia di Bergamo.</p></div><span></span></article>
<article class="row"><time datetime="2026-10-02">2 ottobre 2026</time><div><h3>Nuova centrale termica per un polo scolastico</h3><p>Sostituzione di due caldaie con pompe di calore e sistema di supervisione. Lavori da completare entro marzo 2027.</p></div><span></span></article>
<article class="row"><time datetime="2026-07-09">9 luglio 2026</time><div><h3>Seconda classificata nella gara per un acquedotto comunale</h3><p>Abbiamo perso per 0,8 punti sull'offerta tecnica: la documentazione andava preparata in meno di due settimane.</p></div><span></span></article>
<article class="row"><time datetime="2026-04-15">15 aprile 2026</time><div><h3>Rinnovate le certificazioni ISO 9001 e 14001</h3><p>Nessuna non conformità maggiore; tra le opportunità di miglioramento, la tracciabilità delle registrazioni di manutenzione.</p></div><span></span></article>
</div></section>`],

  'lavora-con-noi.html': ['Lavora con noi', `${intro('Posizioni aperte', 'Lavora con noi')}
<section class="wrap section"><div class="rows">
<article class="row"><span class="meta">Ufficio gare</span><div><h3>Addetto/a ufficio gare</h3><p>Preparazione della documentazione amministrativa e tecnica per gare pubbliche: raccolta certificati, referenze e schede prodotto, controllo scadenze, caricamento sui portali. Richiesta precisione e capacità di lavorare con scadenze strette.</p></div><a class="link" href="contatti.html">Candidati</a></article>
<article class="row"><span class="meta">Ufficio tecnico</span><div><h3>Back office tecnico</h3><p>Controllo dei rapportini di intervento, inserimento delle ore per commessa, preparazione dei report trimestrali ai clienti e supporto alla fatturazione mensile.</p></div><a class="link" href="contatti.html">Candidati</a></article>
</div>
<p style="margin-top:var(--space-4)">Inviare il curriculum dalla pagina <a href="contatti.html">Contatti</a>.</p></section>`],

  'contatti.html': ['Contatti', `${intro('Seriate · Bergamo', 'Contatti')}
<section class="wrap section" style="padding-bottom:var(--space-6)"><div class="article" style="border-top:0;padding-top:0">
<p class="address">Sede (fittizia): Via delle Rogge 7, 24068 Seriate (BG).</p>
<div><p class="muted">Questo è un sito dimostrativo: non esiste un'azienda reale con questo nome e non ci sono recapiti attivi.</p></div>
</div></section>`],
};

for (const [file, [title, main]] of Object.entries(pages)) {
  writeFileSync(join(here, file), page(file, title, main));
  console.log(file);
}
