/* ============================================================
   fortschritt.js — wer darf wohin?

   Regel (so mit Michael abgestimmt):
   - Kapitel sind frei wählbar
   - innerhalb eines Kapitels geht es nur der Reihe nach weiter
   ============================================================ */

import { store } from './store.js';
import { KAPITEL, lektionenVon, findeLektion } from '../content/chapters.js';

/** Ist diese Lektion freigeschaltet? */
export function istFrei(lektion) {
  const liste = lektionenVon(lektion.kapitelId);
  const i = liste.findIndex((l) => l.id === lektion.id);
  if (i <= 0) return true;                       // erste Lektion eines Kapitels: immer frei
  return store.istFertig(liste[i - 1].id);       // sonst: Vorgängerin muss geschafft sein
}

export function istFreiById(id) {
  const l = findeLektion(id);
  return l ? istFrei(l) : false;
}

/** Fortschritt eines Kapitels: { fertig, gesamt, anteil, komplett } */
export function kapitelFortschritt(kapitelId) {
  const liste = lektionenVon(kapitelId);
  const fertig = liste.filter((l) => store.istFertig(l.id)).length;
  return {
    fertig,
    gesamt: liste.length,
    anteil: liste.length ? fertig / liste.length : 0,
    komplett: liste.length > 0 && fertig === liste.length,
  };
}

export function gesamtFortschritt() {
  const gesamt = KAPITEL.reduce((s, k) => s + k.lektionen.length, 0);
  const fertig = store.anzahlFertig();
  return { fertig, gesamt, anteil: gesamt ? fertig / gesamt : 0 };
}

/** Die nächste sinnvolle Lektion — für „Weiterlernen“ auf der Startseite. */
export function naechsteOffene() {
  for (const kapitel of KAPITEL) {
    for (const lektion of lektionenVon(kapitel.id)) {
      if (!store.istFertig(lektion.id)) return lektion;
    }
  }
  return null;
}
