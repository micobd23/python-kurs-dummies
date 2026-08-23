/* ============================================================
   python-runtime.js — echtes Python im Browser (Pyodide)

   Wird bewusst erst geladen, wenn die erste Code-Übung geöffnet
   wird: Der Interpreter ist ein paar Megabyte groß, und die
   Quiz-Lektionen brauchen ihn nicht.
   ============================================================ */

const PYODIDE_VERSION = 'v0.26.4';
const PYODIDE_URL = `https://cdn.jsdelivr.net/pyodide/${PYODIDE_VERSION}/full/`;

let pyodide = null;
let ladeVersprechen = null;
const geladenePakete = new Set();

/** Wächter gegen Endlosschleifen: bricht nach ein paar Sekunden ab. */
const WACHHUND = `
import sys, time
_pkd_start = time.time()
def _pkd_wacht(frame, event, arg):
    if time.time() - _pkd_start > 6:
        raise TimeoutError("Dein Programm laeuft zu lange - steckt da eine Endlosschleife drin?")
    return _pkd_wacht
sys.settrace(_pkd_wacht)
`;

const WACHHUND_AUS = 'import sys\nsys.settrace(None)\n';

/* Ausgabe in Python selbst einsammeln.
   Pyodides eigene setStdout({batched}) liefert die Zeilen ohne die
   Zeilenumbrueche - mehrzeilige Ausgaben klebten dadurch zusammen. */
const AUSGABE_AN = 'import sys, io\n_pkd_puffer = io.StringIO()\n_pkd_alt_out = sys.stdout\nsys.stdout = _pkd_puffer\n';
const AUSGABE_AUS = 'import sys\nsys.stdout = _pkd_alt_out\n';

function skriptLaden(src) {
  return new Promise((erfuellen, ablehnen) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = erfuellen;
    s.onerror = () => ablehnen(new Error('Pyodide konnte nicht geladen werden.'));
    document.head.appendChild(s);
  });
}

/**
 * Lädt den Python-Interpreter. Mehrfache Aufrufe teilen sich denselben Ladevorgang.
 * @param {(text: string) => void} melde  Statusmeldungen für die Oberfläche
 */
export function pythonBereitmachen(melde = () => {}) {
  if (pyodide) return Promise.resolve(pyodide);
  if (ladeVersprechen) return ladeVersprechen;

  ladeVersprechen = (async () => {
    melde('Python wird geladen … (einmalig, ein paar Sekunden)');
    if (!window.loadPyodide) await skriptLaden(PYODIDE_URL + 'pyodide.js');

    pyodide = await window.loadPyodide({ indexURL: PYODIDE_URL });

    // Die simulierte KI-API ins virtuelle Dateisystem legen
    melde('Kursmodule werden vorbereitet …');
    try {
      const quelle = await fetch('content/kurs_ai.py').then((r) => r.text());
      pyodide.FS.writeFile('kurs_ai.py', quelle, { encoding: 'utf8' });
    } catch (e) {
      console.warn('kurs_ai.py konnte nicht geladen werden.', e);
    }

    melde('Bereit.');
    return pyodide;
  })();

  return ladeVersprechen;
}

/** Zusatzpakete (z. B. pandas) nachladen — nur einmal pro Sitzung. */
export async function paketeLaden(namen = [], melde = () => {}) {
  if (!namen.length) return;
  const fehlend = namen.filter((n) => !geladenePakete.has(n));
  if (!fehlend.length) return;

  melde(`${fehlend.join(', ')} wird nachgeladen … (einmalig, kann etwas dauern)`);
  await pyodide.loadPackage(fehlend);
  fehlend.forEach((n) => geladenePakete.add(n));

  // Einmal ungebremst importieren, damit der spätere Import im
  // überwachten Nutzercode nicht durch den Wachhund ausgebremst wird.
  for (const n of fehlend) {
    try { pyodide.runPython(`import ${n}`); } catch (e) { /* egal */ }
  }
}

/** Übersetzt eine Pyodide-Fehlermeldung in Typ, Text und Zeilennummer. */
function fehlerZerlegen(roh) {
  const zeilen = String(roh).trim().split('\n');
  const letzte = zeilen[zeilen.length - 1] || '';
  const treffer = letzte.match(/^(\w+Error|\w+Exception|TimeoutError|Exception|StopIteration):?\s*(.*)$/);

  let zeilenNr = null;
  for (const z of zeilen) {
    const m = z.match(/File "<exec>", line (\d+)/);
    if (m) zeilenNr = parseInt(m[1], 10);
  }

  return {
    typ: treffer ? treffer[1] : 'Fehler',
    meldung: treffer ? treffer[2] : letzte,
    zeile: zeilenNr,
    roh: zeilen.slice(-8).join('\n'),
  };
}

/**
 * Führt Nutzercode aus und prüft ihn.
 *
 * Jeder Lauf bekommt einen **frischen Namensraum** — sonst würden Variablen
 * aus einem früheren Versuch übrig bleiben und eine Aufgabe fälschlich als
 * gelöst gelten.
 *
 * @returns {{ok: boolean, ausgabe: string, fehler: object|null, grund: string|null}}
 */
export async function fuehreAus(code, optionen = {}) {
  const { eingaben = [], dateien = {}, pruefTest = null, pruefStdout = null, pruefen = true } = optionen;

  if (!pyodide) throw new Error('Python ist noch nicht bereit.');

  // Vorbereitete Dateien ins virtuelle Dateisystem schreiben
  for (const [name, inhalt] of Object.entries(dateien)) {
    try { pyodide.FS.writeFile(name, inhalt, { encoding: 'utf8' }); }
    catch (e) { console.warn('Datei konnte nicht angelegt werden:', name, e); }
  }

  const ns = pyodide.globals.get('dict')();

  try {
    // input() durch vorbereitete Antworten ersetzen (im Browser gibt es keine Konsole)
    pyodide.runPython(
      `__pkd_eingaben = ${JSON.stringify(eingaben)}\n` +
      'def input(prompt=""):\n' +
      '    if __pkd_eingaben:\n' +
      '        return __pkd_eingaben.pop(0)\n' +
      '    return ""\n',
      { globals: ns }
    );

    pyodide.runPython(AUSGABE_AN, { globals: ns });
    pyodide.runPython(WACHHUND, { globals: ns });

    let ausgabe = '';
    try {
      pyodide.runPython(code, { globals: ns });
    } finally {
      pyodide.runPython(WACHHUND_AUS, { globals: ns });
      pyodide.runPython(AUSGABE_AUS, { globals: ns });
      ausgabe = String(pyodide.runPython('_pkd_puffer.getvalue()', { globals: ns })).replace(/\s+$/, '');
    }

    if (!pruefen) return { ok: true, ausgabe, fehler: null, grund: null };

    // 1. Erwartete Ausgabe vergleichen
    if (pruefStdout !== null) {
      const soll = pruefStdout.trim().replace(/\r/g, '');
      const ist = ausgabe.trim().replace(/\r/g, '');
      if (soll !== ist) {
        return {
          ok: false,
          ausgabe,
          fehler: null,
          grund: ist === ''
            ? 'Dein Programm hat nichts ausgegeben. Fehlt ein print()?'
            : `Erwartet war:\n${soll}\n\nDeine Ausgabe:\n${ist}`,
        };
      }
    }

    // 2. Versteckte Prüfung — der Quelltext steht als _quelltext bereit
    if (pruefTest) {
      pyodide.runPython(`_quelltext = ${JSON.stringify(code)}`, { globals: ns });
      try {
        pyodide.runPython(pruefTest, { globals: ns });
      } catch (e) {
        const f = fehlerZerlegen(e.message);
        return {
          ok: false,
          ausgabe,
          fehler: null,
          grund: f.meldung || 'Die Prüfung ist nicht durchgelaufen.',
        };
      }
    }

    return { ok: true, ausgabe, fehler: null, grund: null };
  } catch (e) {
    let bisher = '';
    try {
      bisher = String(pyodide.runPython('_pkd_puffer.getvalue()', { globals: ns })).replace(/\s+$/, '');
    } catch (e2) { /* Puffer existiert nicht - dann eben leer */ }
    return {
      ok: false,
      ausgabe: bisher,
      fehler: fehlerZerlegen(e.message || e),
      grund: null,
    };
  } finally {
    try { ns.destroy(); } catch (e) { /* egal */ }
  }
}

export function istPythonBereit() {
  return Boolean(pyodide);
}
