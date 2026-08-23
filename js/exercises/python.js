/* ============================================================
   python.js — Code-Übungen mit echtem Python

   Der Nutzer tippt Code, Pyodide führt ihn aus. Geprüft wird
   zweifach: die Ausgabe (pruefStdout) und/oder ein unsichtbarer
   assert-Test (pruefTest), der auch den Quelltext sehen kann.
   ============================================================ */

import { pythonBereitmachen, paketeLaden, fuehreAus, istPythonBereit } from '../python-runtime.js';
import { escape } from '../ui/feedback.js';

export function bauePythonUebung(uebung, lektion) {
  const pakete = uebung.pakete || lektion.pakete || [];
  const dateien = uebung.dateien || lektion.dateien || {};
  const eingaben = uebung.eingaben || lektion.eingaben || [];
  let gesperrt = false;

  function statusZeigen(wurzel, text) {
    const feld = wurzel.querySelector('.python-status');
    if (!feld) return;
    feld.innerHTML = text
      ? `<div class="laden"><span class="dreher"></span><span>${escape(text)}</span></div>`
      : '';
  }

  function ausgabeZeigen(wurzel, text, titel = 'Ausgabe') {
    const feld = wurzel.querySelector('.python-ausgabe');
    if (!feld) return;
    if (text === null) { feld.innerHTML = ''; return; }
    feld.innerHTML = `
      <div class="ausgabe-block">
        <div class="code-kopf"><span>${escape(titel)}</span></div>
        <pre>${escape(text === '' ? '(keine Ausgabe)' : text)}</pre>
      </div>`;
  }

  /** Sorgt dafür, dass Interpreter und Zusatzpakete bereitstehen. */
  async function vorbereiten(wurzel) {
    if (!istPythonBereit()) {
      await pythonBereitmachen((t) => statusZeigen(wurzel, t));
    }
    if (pakete.length) {
      await paketeLaden(pakete, (t) => statusZeigen(wurzel, t));
    }
    statusZeigen(wurzel, '');
  }

  return {
    html() {
      return `
        <div class="python-status"></div>
        <div class="editor-huelle">
          <div class="code-kopf">
            <span>deine_loesung.py</span>
            <span>Python</span>
          </div>
          <textarea class="editor" spellcheck="false" autocomplete="off" autocapitalize="off"
                    aria-label="Code-Editor">${escape(uebung.start || '')}</textarea>
        </div>
        <div class="python-ausgabe"></div>`;
    },

    verdrahten(wurzel) {
      const editor = wurzel.querySelector('.editor');

      // Tab soll einrücken statt zum nächsten Element zu springen
      editor.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          e.preventDefault();
          const start = editor.selectionStart;
          const ende = editor.selectionEnd;
          editor.value = editor.value.slice(0, start) + '    ' + editor.value.slice(ende);
          editor.selectionStart = editor.selectionEnd = start + 4;
        }
      });

      // Höhe an den Inhalt anpassen
      const anpassen = () => {
        editor.style.height = 'auto';
        editor.style.height = Math.max(150, editor.scrollHeight) + 'px';
      };
      editor.addEventListener('input', anpassen);
      anpassen();

      // Interpreter im Hintergrund schon mal anwerfen
      vorbereiten(wurzel).catch((e) => statusZeigen(wurzel, 'Python konnte nicht geladen werden.'));
    },

    /** Nur ausführen, ohne Bewertung — zum Ausprobieren. */
    async ausfuehren(wurzel) {
      const editor = wurzel.querySelector('.editor');
      statusZeigen(wurzel, 'Läuft …');
      await vorbereiten(wurzel);
      const ergebnis = await fuehreAus(editor.value, { eingaben, dateien, pruefen: false });
      statusZeigen(wurzel, '');
      if (ergebnis.fehler) {
        ausgabeZeigen(wurzel, `${ergebnis.ausgabe}\n${ergebnis.fehler.typ}: ${ergebnis.fehler.meldung}`.trim(), 'Ausgabe (mit Fehler)');
        return { ok: false, fehler: ergebnis.fehler };
      }
      ausgabeZeigen(wurzel, ergebnis.ausgabe);
      return { ok: true };
    },

    async pruefen(wurzel) {
      const editor = wurzel.querySelector('.editor');
      const code = editor.value;

      const start = (uebung.start || '').trim();
      if (code.trim() === '') {
        return { ok: false, grund: 'Schreib zuerst deinen Code in den Editor.', stumm: true };
      }
      // Bei "repariere den Code"-Aufgaben steht schon etwas da — dann passt
      // ein anderer Hinweis als bei einem leeren Editor.
      if (start !== '' && code.trim() === start) {
        const nurKommentare = start.split('\n').every((z) => z.trim() === '' || z.trim().startsWith('#'));
        return {
          ok: false,
          stumm: true,
          grund: nurKommentare
            ? 'Schreib zuerst deinen Code in den Editor.'
            : 'Du hast am Code noch nichts geändert — pass ihn erst an.',
        };
      }

      statusZeigen(wurzel, 'Läuft …');
      await vorbereiten(wurzel);

      const ergebnis = await fuehreAus(code, {
        eingaben,
        dateien,
        pruefStdout: uebung.pruefStdout ?? null,
        pruefTest: uebung.pruefTest ?? null,
      });
      statusZeigen(wurzel, '');
      ausgabeZeigen(wurzel, ergebnis.ausgabe);

      if (ergebnis.ok) return { ok: true };
      if (ergebnis.fehler) return { ok: false, fehler: ergebnis.fehler };
      return { ok: false, grund: ergebnis.grund };
    },

    sperren(wurzel) {
      gesperrt = true;
      const editor = wurzel.querySelector('.editor');
      if (editor) editor.readOnly = true;
    },

    loesungZeigen(wurzel) {
      const editor = wurzel.querySelector('.editor');
      if (editor && uebung.loesung) {
        editor.value = uebung.loesung;
        editor.dispatchEvent(new Event('input'));
      }
    },
  };
}
