/* ============================================================
   pages.js — Startseite und Spickzettel
   ============================================================ */

import { store } from '../store.js';
import { KAPITEL, lektionenVon } from '../../content/chapters.js';
import { kapitelFortschritt, gesamtFortschritt, naechsteOffene } from '../fortschritt.js';
import { zurLektion } from '../router.js';
import { escape } from './feedback.js';

export function zeichneStartseite(wurzel) {
  const gesamt = gesamtFortschritt();
  const naechste = naechsteOffene();
  const prozent = Math.round(gesamt.anteil * 100);

  const begruessung = gesamt.fertig === 0
    ? 'Fang einfach oben an. Jede Lektion dauert ein paar Minuten, und du kannst jederzeit aufhören und später weitermachen.'
    : gesamt.fertig === gesamt.gesamt
      ? 'Alle Lektionen geschafft. Respekt! Der Spickzettel bleibt dir als Nachschlagewerk.'
      : `Du hast <strong>${gesamt.fertig} von ${gesamt.gesamt}</strong> Lektionen geschafft. Weiter geht’s.`;

  const karten = KAPITEL.map((kapitel) => {
    const fort = kapitelFortschritt(kapitel.id);
    const erste = lektionenVon(kapitel.id)[0];
    const naechsteImKapitel = lektionenVon(kapitel.id).find((l) => !store.istFertig(l.id)) || erste;
    const prozentK = Math.round(fort.anteil * 100);

    return `
      <button type="button" class="kapitel-karte" data-lektion="${naechsteImKapitel.id}">
        <span class="kapitel-karte-symbol">${kapitel.symbol}</span>
        <span class="kapitel-karte-inhalt">
          <h3>${kapitel.nummer}. ${escape(kapitel.titel)} ${fort.komplett ? '✓' : ''}</h3>
          <p>${escape(kapitel.beschreibung)}</p>
          <span class="balken"><span class="balken-fuell" style="width:${prozentK}%"></span></span>
          <span class="leise" style="display:block;margin-top:6px">${fort.fertig} / ${fort.gesamt} Lektionen</span>
        </span>
      </button>`;
  }).join('');

  const abzeichen = KAPITEL.map((k) => {
    const verdient = store.abzeichen.includes(k.id);
    return `
      <div class="abzeichen ${verdient ? 'verdient' : ''}" title="${verdient ? 'Freigeschaltet' : 'Kapitel komplett abschließen'}">
        <span class="abzeichen-symbol">${k.abzeichen}</span>
        <span class="abzeichen-name">${escape(k.abzeichenName)}</span>
      </div>`;
  }).join('');

  wurzel.innerHTML = `
    <div class="held">
      <h1>Python-Kurs-Dummies</h1>
      <p class="held-text">${begruessung}</p>
    </div>

    ${naechste ? `
    <section class="karte">
      <div class="karte-marke">Weitermachen</div>
      <h3>${escape(naechste.titel)}</h3>
      <p class="leise">${naechste.minuten} Min · ${escape(KAPITEL.find((k) => k.id === naechste.kapitelId).titel)}</p>
      <div class="uebung-leiste" style="margin-top:12px">
        <button class="knopf knopf-primaer" data-lektion="${naechste.id}">
          ${gesamt.fertig === 0 ? 'Los geht’s →' : 'Weiterlernen →'}
        </button>
      </div>
    </section>` : ''}

    <section class="karte">
      <div class="karte-marke">Gesamtfortschritt</div>
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:10px">
        <strong style="font-size:1.6rem">${prozent}%</strong>
        <span class="leise">${gesamt.fertig} von ${gesamt.gesamt} Lektionen · ${store.punkte} Punkte</span>
      </div>
      <div class="balken"><div class="balken-fuell" style="width:${prozent}%"></div></div>
    </section>

    <h2 style="margin:26px 0 12px">Kapitel</h2>
    <div class="kapitel-gitter">${karten}</div>

    <section class="karte">
      <div class="karte-marke">Abzeichen</div>
      <div class="abzeichen-reihe">${abzeichen}</div>
    </section>

    <section class="karte">
      <div class="karte-marke">Gut zu wissen</div>
      <ul style="margin:0">
        <li><strong>Kapitel</strong> kannst du frei wählen — <strong>innerhalb</strong> eines Kapitels geht es der Reihe nach.</li>
        <li>Bei einer falschen Antwort geht es nicht weiter, aber du bekommst gestufte Tipps. Nach drei Versuchen darfst du dir die Lösung ansehen.</li>
        <li>Dein Fortschritt liegt <strong>nur in diesem Browser</strong> (kein Login). Anderes Gerät heißt: von vorn.</li>
      </ul>
    </section>`;

  wurzel.querySelectorAll('[data-lektion]').forEach((el) => {
    el.addEventListener('click', () => zurLektion(el.dataset.lektion));
  });
}

export function zeichneSpickzettel(wurzel) {
  const abschnitte = KAPITEL.map((kapitel) => {
    const zeilen = lektionenVon(kapitel.id)
      .filter((l) => l.spickzettel)
      .map((l) => {
        const frei = store.istFertig(l.id);
        const wie = escape(l.spickzettel.wie).replace(/\\n/g, '<br>');
        return `
          <tr>
            <td><code>${frei ? wie : '· · ·'}</code></td>
            <td>${escape(l.spickzettel.was)}${frei ? '' : ' <span class="leise">(noch gesperrt)</span>'}</td>
          </tr>`;
      }).join('');

    if (!zeilen) return '';
    return `
      <section class="karte">
        <div class="karte-marke">${kapitel.symbol} ${escape(kapitel.titel)}</div>
        <table class="spick-tabelle">
          <thead><tr><th>Schreibweise</th><th>Wofür</th></tr></thead>
          <tbody>${zeilen}</tbody>
        </table>
      </section>`;
  }).join('');

  wurzel.innerHTML = `
    <div class="held">
      <h1>📋 Spickzettel</h1>
      <p class="held-text">Alles Wichtige auf einen Blick. Einträge schalten sich frei, sobald du die zugehörige Lektion geschafft hast — so wächst dein eigenes Nachschlagewerk mit.</p>
    </div>
    ${abschnitte}`;
}
