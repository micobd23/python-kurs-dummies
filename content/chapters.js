/* ============================================================
   chapters.js — die vier Kapitel und ihre Reihenfolge.
   Kapitel sind frei wählbar; innerhalb eines Kapitels wird
   sequenziell freigeschaltet.
   ============================================================ */

import { VSCODE } from './01-vscode.js';
import { PROGRAMMIEREN } from './02-programmieren.js';
import { DATEN } from './03-daten.js';
import { AI } from './04-ai.js';

export const KAPITEL = [
  {
    id: 'vscode',
    nummer: 1,
    symbol: '🧰',
    titel: 'VS Code Grundlagen',
    kurz: 'Das Werkzeug',
    beschreibung: 'Bevor es um Python geht: Wo tippst du deinen Code, wie startest du ihn, und was bedeuten die ganzen Bereiche.',
    abzeichen: '🧰',
    abzeichenName: 'Werkzeugmeister',
    lektionen: VSCODE,
  },
  {
    id: 'programmieren',
    nummer: 2,
    symbol: '🐍',
    titel: 'Python Programmieren',
    kurz: 'Die Sprache',
    beschreibung: 'Von print() bis zu eigenen Funktionen. Ab hier schreibst du echten Code, der wirklich ausgeführt wird.',
    abzeichen: '🐍',
    abzeichenName: 'Code-Schreiber',
    lektionen: PROGRAMMIEREN,
  },
  {
    id: 'daten',
    nummer: 3,
    symbol: '📊',
    titel: 'Python Daten',
    kurz: 'Die Daten',
    beschreibung: 'Dictionaries, Filtern, Gruppieren, Dateien, CSV und JSON — und zum Schluss pandas, das Werkzeug der Profis.',
    abzeichen: '📊',
    abzeichenName: 'Daten-Versteher',
    lektionen: DATEN,
  },
  {
    id: 'ai',
    nummer: 4,
    symbol: '🤖',
    titel: 'AI Engineering',
    kurz: 'Die KI',
    beschreibung: 'Eine KI in eigenen Code einbauen: Prompts, JSON-Antworten, Fehlerbehandlung, Embeddings, RAG und Tool Calling.',
    abzeichen: '🤖',
    abzeichenName: 'AI-Entwickler',
    lektionen: AI,
  },
];

/** Alle Lektionen am Stück, in Kursreihenfolge. */
export const ALLE_LEKTIONEN = KAPITEL.flatMap((k) =>
  k.lektionen.map((l, i) => ({ ...l, kapitelId: k.id, nummerImKapitel: i + 1 }))
);

export function findeLektion(id) {
  return ALLE_LEKTIONEN.find((l) => l.id === id) || null;
}

export function findeKapitel(id) {
  return KAPITEL.find((k) => k.id === id) || null;
}

/** Lektionen eines Kapitels, angereichert um Kapitel-Infos. */
export function lektionenVon(kapitelId) {
  return ALLE_LEKTIONEN.filter((l) => l.kapitelId === kapitelId);
}

/** Nachbarn innerhalb des Kapitels — für Zurück/Weiter. */
export function nachbarn(lektionId) {
  const l = findeLektion(lektionId);
  if (!l) return { vorher: null, nachher: null };
  const liste = lektionenVon(l.kapitelId);
  const i = liste.findIndex((x) => x.id === lektionId);
  return {
    vorher: i > 0 ? liste[i - 1] : null,
    nachher: i < liste.length - 1 ? liste[i + 1] : null,
  };
}
