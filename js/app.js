/* ============================================================
   app.js — Einstiegspunkt: verbindet Route, Menü und Inhalt
   ============================================================ */

import { store } from './store.js';
import { KAPITEL, findeLektion, findeKapitel } from '../content/chapters.js';
import { aktuelleRoute, beiRouteWechsel, zurStartseite, zumSpickzettel } from './router.js';
import { zeichneMenue } from './ui/sidebar.js';
import { zeichneLektion } from './ui/lesson.js';
import { zeichneStartseite, zeichneSpickzettel } from './ui/pages.js';
import { escape } from './ui/feedback.js';

const inhalt = document.getElementById('inhalt');
const pfad = document.getElementById('pfad');
const menue = document.getElementById('menue');
const abdunkler = document.getElementById('abdunkler');

/* ---------------- Kopfzeile ---------------- */
let letztePunkte = store.punkte;

function kopfAktualisieren() {
  const punkteFeld = document.querySelector('#stat-punkte b');
  const streakFeld = document.querySelector('#stat-streak b');
  if (punkteFeld) {
    punkteFeld.textContent = store.punkte;
    if (store.punkte > letztePunkte) {
      const stat = document.getElementById('stat-punkte');
      stat.classList.remove('puls');
      void stat.offsetWidth;          // Animation neu starten
      stat.classList.add('puls');
    }
    letztePunkte = store.punkte;
  }
  if (streakFeld) streakFeld.textContent = store.streak;
}

function pfadSetzen(route) {
  if (route.name === 'lektion') {
    const l = findeLektion(route.id);
    if (l) {
      const k = findeKapitel(l.kapitelId);
      pfad.innerHTML = `${k.symbol} ${escape(k.titel)} · <b>${escape(l.titel)}</b>`;
      return;
    }
  }
  pfad.innerHTML = route.name === 'spick' ? '<b>📋 Spickzettel</b>' : '<b>Übersicht</b>';
}

/* ---------------- Menü (mobil) ---------------- */
function menueSchliessen() {
  menue.classList.remove('offen');
  abdunkler.classList.remove('offen');
}

document.getElementById('menue-knopf')?.addEventListener('click', () => {
  menue.classList.toggle('offen');
  abdunkler.classList.toggle('offen');
});
abdunkler.addEventListener('click', menueSchliessen);

/* ---------------- Thema ---------------- */
function themaAnwenden(thema) {
  document.documentElement.setAttribute('data-theme', thema);
  const knopf = document.getElementById('thema-knopf');
  if (knopf) {
    knopf.textContent = thema === 'dunkel' ? '☀️' : '🌙';
    knopf.setAttribute('aria-label', thema === 'dunkel' ? 'Helles Design' : 'Dunkles Design');
  }
}

document.getElementById('thema-knopf')?.addEventListener('click', () => {
  const neu = (document.documentElement.getAttribute('data-theme') === 'dunkel') ? 'hell' : 'dunkel';
  store.themaSetzen(neu);
  themaAnwenden(neu);
});

document.getElementById('marke-knopf')?.addEventListener('click', zurStartseite);
document.getElementById('spick-knopf')?.addEventListener('click', () => {
  zumSpickzettel();
  menueSchliessen();
});

/* ---------------- Zeichnen ---------------- */
function alleAktualisieren() {
  const route = aktuelleRoute();
  zeichneMenue(route.name === 'lektion' ? route.id : null);
  kopfAktualisieren();
}

function zeichnen(route) {
  pfadSetzen(route);
  menueSchliessen();

  if (route.name === 'lektion') {
    zeichneLektion(inhalt, route.id, alleAktualisieren);
  } else if (route.name === 'spick') {
    zeichneSpickzettel(inhalt);
  } else {
    zeichneStartseite(inhalt);
  }

  zeichneMenue(route.name === 'lektion' ? route.id : null);
  kopfAktualisieren();
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

/* ---------------- Start ---------------- */
themaAnwenden(store.thema);
beiRouteWechsel(zeichnen);
zeichnen(aktuelleRoute());

// Für die Fehlersuche in der Browser-Konsole
window.PKD = { store, KAPITEL };
