/* ============================================================
   store.js — merkt sich alles im localStorage des Browsers.
   Kein Login, kein Server: der Fortschritt lebt auf diesem Gerät.
   ============================================================ */

const SCHLUESSEL = 'pkd_stand_v1';

const STANDARD = {
  version: 1,
  fertig: {},          // { lektionId: { punkte, tipps, am } }
  punkte: 0,
  thema: 'hell',
  streak: 0,
  letzterTag: null,    // "2026-08-23"
  abzeichen: [],       // Kapitel-IDs, die vollständig geschafft sind
  offen: ['vscode'],   // im Menü aufgeklappte Kapitel
};

function heute() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function tageDazwischen(a, b) {
  const ms = new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00');
  return Math.round(ms / 86400000);
}

function lesen() {
  try {
    const roh = localStorage.getItem(SCHLUESSEL);
    if (!roh) return { ...STANDARD };
    return { ...STANDARD, ...JSON.parse(roh) };
  } catch (e) {
    console.warn('Fortschritt konnte nicht gelesen werden, starte frisch.', e);
    return { ...STANDARD };
  }
}

let stand = lesen();

function schreiben() {
  try {
    localStorage.setItem(SCHLUESSEL, JSON.stringify(stand));
  } catch (e) {
    console.warn('Fortschritt konnte nicht gespeichert werden.', e);
  }
}

/* ---------------- Lesen ---------------- */
export const store = {
  get punkte() { return stand.punkte; },
  get streak() { return stand.streak; },
  get thema() { return stand.thema; },
  get abzeichen() { return stand.abzeichen; },

  istFertig(id) { return Boolean(stand.fertig[id]); },
  ergebnis(id) { return stand.fertig[id] || null; },
  anzahlFertig() { return Object.keys(stand.fertig).length; },

  istKapitelOffen(id) { return stand.offen.includes(id); },

  /* ---------------- Schreiben ---------------- */

  /** Lektion als geschafft ablegen. Punkte gibt es nur beim ersten Mal. */
  abschliessen(id, { punkte = 10, tipps = 0 } = {}) {
    if (stand.fertig[id]) return 0;                 // schon erledigt: keine Punkte doppelt
    stand.fertig[id] = { punkte, tipps, am: heute() };
    stand.punkte += punkte;
    this.streakPflegen();
    schreiben();
    return punkte;
  },

  /** Kapitel-Abzeichen vergeben. Gibt true zurück, wenn es neu ist. */
  abzeichenVergeben(kapitelId) {
    if (stand.abzeichen.includes(kapitelId)) return false;
    stand.abzeichen.push(kapitelId);
    stand.punkte += 50;                             // Bonus fürs ganze Kapitel
    schreiben();
    return true;
  },

  /** Lernstreak: heute gelernt = weiter, gestern zuletzt = +1, sonst zurück auf 1. */
  streakPflegen() {
    const t = heute();
    if (stand.letzterTag === t) return;
    if (stand.letzterTag && tageDazwischen(stand.letzterTag, t) === 1) stand.streak += 1;
    else stand.streak = 1;
    stand.letzterTag = t;
    schreiben();
  },

  kapitelUmschalten(id) {
    const i = stand.offen.indexOf(id);
    if (i >= 0) stand.offen.splice(i, 1);
    else stand.offen.push(id);
    schreiben();
  },

  kapitelOeffnen(id) {
    if (!stand.offen.includes(id)) { stand.offen.push(id); schreiben(); }
  },

  themaSetzen(neu) { stand.thema = neu; schreiben(); },

  allesLoeschen() {
    stand = { ...STANDARD };
    schreiben();
  },
};
