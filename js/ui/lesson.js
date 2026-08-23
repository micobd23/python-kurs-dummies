/* ============================================================
   lesson.js — eine Lektion darstellen: Erklärung, Beispiel, Übung

   Kernstück ist die Korrektur: Bei einer falschen Antwort bleibt
   „Weiter“ gesperrt und es erscheint ein Tipp — Stufe für Stufe.
   Nach drei Versuchen darf man sich die Lösung ansehen (weniger
   Punkte, aber niemand bleibt stecken).
   ============================================================ */

import { store } from '../store.js';
import { KAPITEL, findeKapitel, nachbarn, lektionenVon } from '../../content/chapters.js';
import { istFrei, kapitelFortschritt } from '../fortschritt.js';
import { zurLektion, zurStartseite } from '../router.js';
import { baueQuizUebung } from '../exercises/quiz.js';
import { bauePythonUebung } from '../exercises/python.js';
import { fehlerHtml, tippHtml, hinweisHtml, erfolgHtml, konfetti, escape } from './feedback.js';

/* ---------------- Syntaxfarben ---------------- */
const SCHLUESSELWORTE = new Set([
  'and','as','assert','break','class','continue','def','del','elif','else','except','False',
  'finally','for','from','global','if','import','in','is','lambda','None','nonlocal','not','or',
  'pass','raise','return','True','try','while','with','yield',
]);

const EINGEBAUT = new Set([
  'print','len','int','str','float','bool','list','dict','set','tuple','range','sum','min','max',
  'sorted','round','type','input','open','abs','enumerate','zip','map','filter','isinstance','callable',
]);

/** Sehr einfache Einfärbung — reicht für Lernbeispiele und braucht keine Bibliothek. */
export function faerbe(code) {
  const teile = [];
  let i = 0;

  while (i < code.length) {
    const zeichen = code[i];

    // Kommentar bis Zeilenende
    if (zeichen === '#') {
      const ende = code.indexOf('\n', i);
      const bis = ende === -1 ? code.length : ende;
      teile.push(`<span class="tok-com">${escape(code.slice(i, bis))}</span>`);
      i = bis;
      continue;
    }

    // Zeichenkette
    if (zeichen === '"' || zeichen === "'") {
      let j = i + 1;
      while (j < code.length && code[j] !== zeichen) {
        if (code[j] === '\\') j++;
        j++;
      }
      teile.push(`<span class="tok-str">${escape(code.slice(i, j + 1))}</span>`);
      i = j + 1;
      continue;
    }

    // Zahl
    if (/[0-9]/.test(zeichen) && !/[\w]/.test(code[i - 1] || '')) {
      let j = i;
      while (j < code.length && /[0-9._]/.test(code[j])) j++;
      teile.push(`<span class="tok-num">${escape(code.slice(i, j))}</span>`);
      i = j;
      continue;
    }

    // Wort
    if (/[A-Za-z_]/.test(zeichen)) {
      let j = i;
      while (j < code.length && /[\w]/.test(code[j])) j++;
      const wort = code.slice(i, j);
      if (SCHLUESSELWORTE.has(wort)) teile.push(`<span class="tok-key">${escape(wort)}</span>`);
      else if (EINGEBAUT.has(wort)) teile.push(`<span class="tok-fun">${escape(wort)}</span>`);
      else teile.push(escape(wort));
      i = j;
      continue;
    }

    teile.push(escape(zeichen));
    i++;
  }

  return teile.join('');
}

function codeBlockHtml(code, sprache = 'Python', mitKopieren = true) {
  return `
    <div class="code-block">
      <div class="code-kopf">
        <span>${escape(sprache)}</span>
        ${mitKopieren ? '<button type="button" class="kopier-knopf">kopieren</button>' : ''}
      </div>
      <pre><code>${sprache === 'Python' ? faerbe(code) : escape(code)}</code></pre>
    </div>`;
}

/* ---------------- Lektion zeichnen ---------------- */

export function zeichneLektion(wurzel, lektionId, aufAenderung) {
  const alle = KAPITEL.flatMap((k) => lektionenVon(k.id));
  const lektion = alle.find((l) => l.id === lektionId);

  if (!lektion) {
    wurzel.innerHTML = '<div class="karte"><p>Diese Lektion gibt es nicht.</p></div>';
    return;
  }

  if (!istFrei(lektion)) {
    const liste = lektionenVon(lektion.kapitelId);
    const vorige = liste[liste.findIndex((l) => l.id === lektion.id) - 1];
    wurzel.innerHTML = `
      <div class="karte zentriert">
        <h2>🔒 Noch gesperrt</h2>
        <p class="leise">Mach zuerst die Lektion davor — dann geht es hier weiter.</p>
        <button class="knopf knopf-primaer" id="zur-vorigen">Zu „${escape(vorige.titel)}“</button>
      </div>`;
    wurzel.querySelector('#zur-vorigen').addEventListener('click', () => zurLektion(vorige.id));
    return;
  }

  const kapitel = findeKapitel(lektion.kapitelId);
  const { vorher, nachher } = nachbarn(lektion.id);
  const schonFertig = store.istFertig(lektion.id);
  const hatUebung = Boolean(lektion.uebung);

  const b = lektion.beispiel;
  const beispielHtml = b ? `
    <section class="karte">
      <div class="karte-marke">Beispiel</div>
      ${b.titel ? `<h3>${b.titel}</h3>` : ''}
      ${codeBlockHtml(b.code, b.sprache === 'terminal' ? 'Terminal' : b.sprache === 'ablauf' ? 'Ablauf' : 'Python')}
      ${b.erklaerung?.length ? `<ul class="erklaer-liste">${b.erklaerung.map((e) => `<li><span>${e}</span></li>`).join('')}</ul>` : ''}
      ${b.hinweis ? `<div class="notiz notiz-info" style="margin-top:14px"><span class="notiz-symbol">💡</span><div>${b.hinweis}</div></div>` : ''}
      ${b.sprache || !hatUebung ? '' : '<div class="uebung-leiste" style="margin-top:14px"><button class="knopf knopf-still" id="beispiel-ausfuehren">▶ Beispiel ausführen</button></div><div id="beispiel-ausgabe"></div>'}
    </section>` : '';

  wurzel.innerHTML = `
    <div class="lektion-kopf">
      <div class="lektion-meta">
        <span class="chip">${kapitel.symbol} ${escape(kapitel.titel)}</span>
        <span>Lektion ${lektion.nummerImKapitel} von ${lektionenVon(kapitel.id).length}</span>
        <span>·</span>
        <span>${lektion.minuten} Min</span>
        ${schonFertig ? '<span class="chip chip-erfolg">✓ geschafft</span>' : ''}
      </div>
      <h1>${escape(lektion.titel)}</h1>
    </div>

    <section class="karte">
      <div class="karte-marke">Erklärung</div>
      ${lektion.einleitung}
    </section>

    ${beispielHtml}

    ${hatUebung ? `
    <section class="karte" id="uebung-karte">
      <div class="karte-marke">Übung</div>
      <p>${lektion.uebung.aufgabe}</p>
      <div id="uebung-bereich"></div>
      <div id="uebung-feedback"></div>
      <div class="uebung-leiste">
        <button class="knopf knopf-primaer" id="pruefen-knopf">Prüfen</button>
        ${lektion.uebung.typ === 'python' ? '<button class="knopf knopf-still" id="ausfuehren-knopf">▶ Ausführen</button>' : ''}
        <button class="knopf knopf-schlicht" id="loesung-knopf" hidden>Lösung ansehen</button>
      </div>
    </section>` : ''}

    ${lektion.abschluss ? `<section class="karte" id="abschluss-karte" ${store.istFertig(lektion.id) ? '' : 'hidden'}>${lektion.abschluss}</section>` : ''}

    <div id="kapitel-ende"></div>

    <nav class="blaettern">
      ${vorher ? `<button class="knopf knopf-still" id="zurueck-knopf">← Zurück</button>` : '<button class="knopf knopf-still" id="uebersicht-knopf">← Übersicht</button>'}
      <div class="rechts" id="weiter-bereich"></div>
    </nav>`;

  // ---------- Kopieren ----------
  wurzel.querySelectorAll('.kopier-knopf').forEach((knopf) => {
    knopf.addEventListener('click', async () => {
      const text = knopf.closest('.code-block').querySelector('code').textContent;
      try {
        await navigator.clipboard.writeText(text);
        knopf.textContent = 'kopiert ✓';
        setTimeout(() => { knopf.textContent = 'kopieren'; }, 1500);
      } catch (e) {
        knopf.textContent = 'ging nicht';
      }
    });
  });

  // ---------- Zurück / Übersicht ----------
  wurzel.querySelector('#zurueck-knopf')?.addEventListener('click', () => zurLektion(vorher.id));
  wurzel.querySelector('#uebersicht-knopf')?.addEventListener('click', zurStartseite);

  // ---------- Weiter-Bereich ----------
  const weiterBereich = wurzel.querySelector('#weiter-bereich');

  function weiterZeichnen() {
    const fertig = store.istFertig(lektion.id);
    if (!hatUebung || fertig) {
      weiterBereich.innerHTML = nachher
        ? '<button class="knopf knopf-primaer" id="weiter-knopf">Weiter →</button>'
        : '<button class="knopf knopf-erfolg" id="weiter-knopf">Kapitel abschließen →</button>';
      weiterBereich.querySelector('#weiter-knopf').addEventListener('click', () => {
        if (nachher) zurLektion(nachher.id);
        else zurStartseite();
      });
    } else {
      weiterBereich.innerHTML = '<span class="gesperrt-hinweis">🔒 Löse die Übung, um weiterzukommen</span>';
    }
  }
  weiterZeichnen();

  if (!hatUebung) return;

  // ---------- Übung ----------
  const uebung = lektion.uebung;
  const bereich = wurzel.querySelector('#uebung-bereich');
  const feedback = wurzel.querySelector('#uebung-feedback');
  const pruefenKnopf = wurzel.querySelector('#pruefen-knopf');
  const loesungKnopf = wurzel.querySelector('#loesung-knopf');
  const ausfuehrenKnopf = wurzel.querySelector('#ausfuehren-knopf');

  const modul = uebung.typ === 'python' ? bauePythonUebung(uebung, lektion) : baueQuizUebung(uebung);
  bereich.innerHTML = modul.html();
  modul.verdrahten(bereich);

  // Beispiel ausführen (nutzt ein eigenes, unbewertetes Modul)
  const beispielKnopf = wurzel.querySelector('#beispiel-ausfuehren');
  if (beispielKnopf && b) {
    const beispielModul = bauePythonUebung(
      { start: b.code, pakete: lektion.pakete, dateien: b.dateien || lektion.dateien, eingaben: b.eingaben || lektion.eingaben },
      lektion
    );
    const ziel = wurzel.querySelector('#beispiel-ausgabe');
    ziel.innerHTML = `<div style="display:none">${beispielModul.html()}</div>`;
    const versteckt = ziel.firstElementChild;
    versteckt.querySelector('.editor').value = b.code;

    beispielKnopf.addEventListener('click', async () => {
      beispielKnopf.disabled = true;
      beispielKnopf.textContent = '… läuft';
      ziel.querySelector('.python-status')?.parentElement?.removeAttribute('style');
      versteckt.style.display = '';
      versteckt.querySelector('.editor-huelle').style.display = 'none';
      await beispielModul.ausfuehren(versteckt);
      beispielKnopf.disabled = false;
      beispielKnopf.textContent = '▶ Nochmal ausführen';
    });
  }

  let versuche = 0;
  let tippStufe = 0;
  let loesungBenutzt = false;
  const tipps = uebung.tipps || [];

  function abschliessen() {
    const punkte = loesungBenutzt ? 5 : (tippStufe > 0 ? 10 : 15);
    const vergeben = store.abschliessen(lektion.id, { punkte, tipps: tippStufe });

    const art = loesungBenutzt ? 'loesung' : (tippStufe > 0 ? 'tipp' : 'ohne');
    feedback.innerHTML = erfolgHtml(vergeben || punkte, art);
    modul.sperren(bereich);
    pruefenKnopf.disabled = true;
    pruefenKnopf.textContent = '✓ Geschafft';
    loesungKnopf.hidden = true;
    wurzel.querySelector('#abschluss-karte')?.removeAttribute('hidden');

    weiterZeichnen();
    aufAenderung?.();

    // Kapitel komplett? Dann Abzeichen und Konfetti.
    const fort = kapitelFortschritt(lektion.kapitelId);
    if (fort.komplett && store.abzeichenVergeben(lektion.kapitelId)) {
      const ende = wurzel.querySelector('#kapitel-ende');
      ende.innerHTML = `
        <section class="karte zentriert" style="border-color:var(--bernstein)">
          <div style="font-size:2.6rem;line-height:1">${kapitel.abzeichen}</div>
          <h2>Kapitel geschafft!</h2>
          <p class="leise">Du hast <strong>${escape(kapitel.titel)}</strong> komplett durch —
             Abzeichen „${escape(kapitel.abzeichenName)}“ freigeschaltet. <strong>+50 Punkte</strong></p>
          <button class="knopf knopf-primaer" id="zur-uebersicht">Zur Übersicht</button>
        </section>`;
      ende.querySelector('#zur-uebersicht').addEventListener('click', zurStartseite);
      ende.scrollIntoView({ behavior: 'smooth', block: 'center' });
      konfetti();
      aufAenderung?.();
    }
  }

  async function pruefen() {
    pruefenKnopf.disabled = true;
    const vorher = pruefenKnopf.textContent;
    pruefenKnopf.textContent = 'Prüfe …';

    let ergebnis;
    try {
      ergebnis = await modul.pruefen(bereich);
    } catch (e) {
      console.error(e);
      ergebnis = { ok: false, grund: 'Da ist etwas schiefgelaufen. Versuch es noch einmal.' };
    }

    pruefenKnopf.disabled = false;
    pruefenKnopf.textContent = vorher;

    if (ergebnis.ok) { abschliessen(); return; }

    // „stumm“ = Nutzer hat noch gar nichts eingegeben: nur hinweisen, nicht als Versuch zählen
    if (ergebnis.stumm) {
      feedback.innerHTML = hinweisHtml(escape(ergebnis.grund));
      return;
    }

    versuche++;
    tippStufe = Math.min(versuche, tipps.length);

    const teile = [];
    if (ergebnis.fehler) teile.push(fehlerHtml(ergebnis.fehler));
    else if (ergebnis.grund) teile.push(hinweisHtml(`<pre style="margin:0;font-family:var(--schrift-code);font-size:.82rem;white-space:pre-wrap">${escape(ergebnis.grund)}</pre>`));

    if (tippStufe > 0) teile.push(tippHtml(tippStufe, tipps[tippStufe - 1], tipps.length));

    feedback.innerHTML = `<div class="feedback">${teile.join('')}</div>`;

    if (versuche >= 3 && uebung.loesung) loesungKnopf.hidden = false;
  }

  pruefenKnopf.addEventListener('click', pruefen);

  ausfuehrenKnopf?.addEventListener('click', async () => {
    ausfuehrenKnopf.disabled = true;
    const ergebnis = await modul.ausfuehren(bereich);
    if (ergebnis && ergebnis.fehler) {
      feedback.innerHTML = `<div class="feedback">${fehlerHtml(ergebnis.fehler)}</div>`;
    }
    ausfuehrenKnopf.disabled = false;
  });

  loesungKnopf.addEventListener('click', () => {
    loesungBenutzt = true;
    modul.loesungZeigen(bereich);
    feedback.innerHTML = `
      <div class="notiz notiz-gut">
        <span class="notiz-symbol">🔑</span>
        <div>Das ist die Lösung. Schau sie dir in Ruhe an und klick dann auf <strong>Prüfen</strong> —
        so weißt du sicher, dass sie läuft. Die Lektion zählt trotzdem als geschafft.</div>
      </div>`;
    loesungKnopf.hidden = true;
  });

  // Bereits gelöst? Dann direkt im Fertig-Zustand anzeigen.
  if (schonFertig) {
    modul.sperren(bereich);
    pruefenKnopf.disabled = true;
    pruefenKnopf.textContent = '✓ Geschafft';
    feedback.innerHTML = `
      <div class="notiz notiz-gut">
        <span class="notiz-symbol">✅</span>
        <div>Diese Lektion hast du schon geschafft. Du kannst sie jederzeit nachlesen.</div>
      </div>`;
  }
}
