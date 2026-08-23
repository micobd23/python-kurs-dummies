/* ============================================================
   sidebar.js — Menü mit Kapiteln, Fortschrittsringen und
   Schloss-/Häkchen-Symbolen pro Lektion.
   ============================================================ */

import { store } from '../store.js';
import { KAPITEL, lektionenVon } from '../../content/chapters.js';
import { istFrei, kapitelFortschritt } from '../fortschritt.js';
import { zurLektion } from '../router.js';
import { escape } from './feedback.js';

function ringHtml(anteil, komplett) {
  const umfang = 2 * Math.PI * 10;
  const gefuellt = umfang * anteil;
  return `
    <svg class="ring ${komplett ? 'ring-fertig' : ''}" viewBox="0 0 26 26" aria-hidden="true">
      <circle class="ring-spur" cx="13" cy="13" r="10" fill="none" stroke-width="3"></circle>
      <circle class="ring-fuell" cx="13" cy="13" r="10" fill="none" stroke-width="3"
              stroke-linecap="round" stroke-dasharray="${gefuellt} ${umfang}"></circle>
    </svg>`;
}

export function zeichneMenue(aktiveId) {
  const behaelter = document.getElementById('menue-liste');
  if (!behaelter) return;

  behaelter.innerHTML = KAPITEL.map((kapitel) => {
    const fort = kapitelFortschritt(kapitel.id);
    const lektionen = lektionenVon(kapitel.id);
    const offen = store.istKapitelOffen(kapitel.id) || lektionen.some((l) => l.id === aktiveId);

    const eintraege = lektionen.map((lektion) => {
      const frei = istFrei(lektion);
      const fertig = store.istFertig(lektion.id);
      const aktiv = lektion.id === aktiveId;
      const symbol = fertig ? '✓' : frei ? '○' : '🔒';
      const klasse = fertig ? 'fertig' : 'offen';

      return `
        <button type="button" class="menue-lektion ${aktiv ? 'aktiv' : ''}"
                data-lektion="${lektion.id}" ${frei ? '' : 'disabled'}
                title="${frei ? '' : 'Erst die Lektion davor abschließen'}">
          <span class="lektion-symbol ${klasse}">${symbol}</span>
          <span>${lektion.nummerImKapitel}. ${escape(lektion.titel)}</span>
        </button>`;
    }).join('');

    return `
      <div class="menue-kapitel">
        <button type="button" class="menue-kapitel-kopf" data-kapitel="${kapitel.id}" aria-expanded="${offen}">
          ${ringHtml(fort.anteil, fort.komplett)}
          <span class="menue-kapitel-titel">
            ${kapitel.symbol} ${escape(kapitel.titel)}
            <span class="menue-kapitel-zahl">${fort.fertig} / ${fort.gesamt} Lektionen</span>
          </span>
          <span class="pfeil">▶</span>
        </button>
        <div class="menue-lektionen" ${offen ? '' : 'hidden'}>${eintraege}</div>
      </div>`;
  }).join('');

  behaelter.querySelectorAll('.menue-kapitel-kopf').forEach((knopf) => {
    knopf.addEventListener('click', () => {
      store.kapitelUmschalten(knopf.dataset.kapitel);
      zeichneMenue(aktiveId);
    });
  });

  behaelter.querySelectorAll('.menue-lektion').forEach((knopf) => {
    knopf.addEventListener('click', () => zurLektion(knopf.dataset.lektion));
  });
}
