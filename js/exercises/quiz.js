/* ============================================================
   quiz.js — Übungen ohne Code: Auswahl, Lückentext, Sortieren
   Für Lektionen, in denen es nichts zu programmieren gibt
   (VS Code, KI-Konzepte).
   ============================================================ */

import { escape } from '../ui/feedback.js';

function mischen(liste) {
  const kopie = [...liste];
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

/* ---------------------------------------------------------------
   Auswahlfragen — eine oder mehrere richtige Antworten
   --------------------------------------------------------------- */
function baueAuswahl(uebung) {
  const mehrfach = uebung.typ === 'multi';
  const richtig = mehrfach ? [...uebung.richtig].sort() : [uebung.richtig];
  let gewaehlt = new Set();
  let gesperrt = false;

  return {
    html() {
      const optionen = uebung.optionen.map((text, i) => `
        <button type="button" class="quiz-option" data-i="${i}" data-mehrfach="${mehrfach}">
          <span class="quiz-kaestchen">✓</span>
          <span>${text}</span>
        </button>`).join('');
      const hinweis = mehrfach
        ? '<p class="leise" style="margin-bottom:10px">Mehrere Antworten sind richtig — wähl alle passenden aus.</p>'
        : '';
      return `${hinweis}<div class="quiz-liste">${optionen}</div>`;
    },

    verdrahten(wurzel) {
      wurzel.querySelectorAll('.quiz-option').forEach((knopf) => {
        knopf.addEventListener('click', () => {
          if (gesperrt) return;
          const i = Number(knopf.dataset.i);
          if (mehrfach) {
            if (gewaehlt.has(i)) gewaehlt.delete(i);
            else gewaehlt.add(i);
          } else {
            gewaehlt = new Set([i]);
          }
          wurzel.querySelectorAll('.quiz-option').forEach((k) => {
            k.classList.toggle('gewaehlt', gewaehlt.has(Number(k.dataset.i)));
          });
        });
      });
    },

    async pruefen(wurzel) {
      if (gewaehlt.size === 0) {
        return { ok: false, grund: 'Wähl zuerst eine Antwort aus.', stumm: true };
      }
      const gewaehltSortiert = [...gewaehlt].sort();
      const ok = JSON.stringify(gewaehltSortiert) === JSON.stringify(richtig);

      // Nur die eigene Auswahl einfärben — die Lösung wird nicht verraten
      wurzel.querySelectorAll('.quiz-option').forEach((k) => {
        const i = Number(k.dataset.i);
        k.classList.remove('richtig', 'falsch');
        if (!gewaehlt.has(i)) return;
        if (ok) k.classList.add('richtig');
        else k.classList.add('falsch');
      });

      if (ok) return { ok: true };
      const grund = mehrfach && gewaehltSortiert.length !== richtig.length
        ? `Du hast ${gewaehltSortiert.length} Antwort(en) gewählt — es sind ${richtig.length} richtig.`
        : 'Das ist es noch nicht. Schau dir den Tipp an.';
      return { ok: false, grund };
    },

    sperren(wurzel) {
      gesperrt = true;
      wurzel.querySelectorAll('.quiz-option').forEach((k) => { k.disabled = true; });
    },

    loesungZeigen(wurzel) {
      gewaehlt = new Set(richtig);
      wurzel.querySelectorAll('.quiz-option').forEach((k) => {
        const i = Number(k.dataset.i);
        k.classList.remove('gewaehlt', 'falsch');
        k.classList.toggle('richtig', richtig.includes(i));
      });
    },
  };
}

/* ---------------------------------------------------------------
   Lückentext
   --------------------------------------------------------------- */
function baueLuecke(uebung) {
  const anzahl = uebung.loesungen.length;

  // Exakter Vergleich: In Python ist Groß-/Kleinschreibung bedeutsam
  // (-v und -V sind zwei verschiedene Schalter, print und Print zwei Namen).
  const passt = (i, wert) =>
    uebung.loesungen[i].some((l) => l === wert.trim());

  /** Stimmt nur die Schreibweise nicht? Dann gezielt darauf hinweisen. */
  const nurSchreibweise = (i, wert) =>
    !passt(i, wert) &&
    uebung.loesungen[i].some((l) => l.toLowerCase() === wert.trim().toLowerCase());

  return {
    html() {
      const satz = escape(uebung.satz).replace(/\{\{(\d+)\}\}/g, (_, i) =>
        `<input type="text" class="luecke-feld" data-i="${i}" spellcheck="false" autocomplete="off" aria-label="Lücke ${Number(i) + 1}">`
      );
      return `<div class="luecke-satz">${satz}</div>`;
    },

    verdrahten(wurzel) {
      wurzel.querySelectorAll('.luecke-feld').forEach((feld) => {
        feld.addEventListener('input', () => feld.classList.remove('richtig', 'falsch'));
      });
    },

    async pruefen(wurzel) {
      const felder = [...wurzel.querySelectorAll('.luecke-feld')];
      if (felder.some((f) => f.value.trim() === '')) {
        return { ok: false, grund: 'Füll zuerst alle Lücken aus.', stumm: true };
      }

      let alleRichtig = true;
      felder.forEach((f) => {
        const i = Number(f.dataset.i);
        const ok = passt(i, f.value);
        f.classList.toggle('richtig', ok);
        f.classList.toggle('falsch', !ok);
        if (!ok) alleRichtig = false;
      });

      if (alleRichtig) return { ok: true };

      if (felder.some((f) => nurSchreibweise(Number(f.dataset.i), f.value))) {
        return {
          ok: false,
          grund: 'Fast! Achte auf die Groß-/Kleinschreibung — in Python ist die bedeutsam.',
        };
      }

      const falsche = felder.filter((f) => f.classList.contains('falsch')).length;
      return {
        ok: false,
        grund: falsche === anzahl
          ? `Keine der ${anzahl} Lücken stimmt bisher.`
          : 'Eine Lücke stimmt schon — die rot markierte noch nicht.',
      };
    },

    sperren(wurzel) {
      wurzel.querySelectorAll('.luecke-feld').forEach((f) => { f.disabled = true; });
    },

    loesungZeigen(wurzel) {
      wurzel.querySelectorAll('.luecke-feld').forEach((f) => {
        f.value = uebung.loesungen[Number(f.dataset.i)][0];
        f.classList.remove('falsch');
        f.classList.add('richtig');
      });
    },
  };
}

/* ---------------------------------------------------------------
   Zeilen sortieren
   --------------------------------------------------------------- */
function baueSortieren(uebung) {
  const richtig = uebung.zeilen;
  // Solange mischen, bis die Reihenfolge tatsächlich eine andere ist
  let aktuell = mischen(richtig);
  let versuche = 0;
  while (JSON.stringify(aktuell) === JSON.stringify(richtig) && versuche++ < 10) {
    aktuell = mischen(richtig);
  }
  let gesperrt = false;

  function zeichnen(wurzel) {
    const liste = wurzel.querySelector('.sortier-liste');
    liste.innerHTML = aktuell.map((zeile, i) => `
      <div class="sortier-zeile" data-i="${i}">
        <span class="sortier-griffe">
          <button type="button" data-richtung="-1" aria-label="nach oben" ${i === 0 || gesperrt ? 'disabled' : ''}>▲</button>
          <button type="button" data-richtung="1" aria-label="nach unten" ${i === aktuell.length - 1 || gesperrt ? 'disabled' : ''}>▼</button>
        </span>
        <span class="sortier-text">${escape(zeile)}</span>
      </div>`).join('');

    liste.querySelectorAll('button').forEach((knopf) => {
      knopf.addEventListener('click', () => {
        if (gesperrt) return;
        const zeile = knopf.closest('.sortier-zeile');
        const i = Number(zeile.dataset.i);
        const ziel = i + Number(knopf.dataset.richtung);
        if (ziel < 0 || ziel >= aktuell.length) return;
        [aktuell[i], aktuell[ziel]] = [aktuell[ziel], aktuell[i]];
        zeichnen(wurzel);
      });
    });
  }

  return {
    html() {
      return `
        <p class="leise" style="margin-bottom:10px">Mit ▲ und ▼ verschiebst du die Zeilen.</p>
        <div class="sortier-liste"></div>`;
    },

    verdrahten(wurzel) { zeichnen(wurzel); },

    async pruefen(wurzel) {
      const ok = JSON.stringify(aktuell) === JSON.stringify(richtig);
      const zeilen = [...wurzel.querySelectorAll('.sortier-zeile')];
      zeilen.forEach((z, i) => {
        z.classList.remove('richtig', 'falsch');
        z.classList.add(aktuell[i] === richtig[i] ? 'richtig' : 'falsch');
      });
      if (ok) return { ok: true };
      const treffer = aktuell.filter((z, i) => z === richtig[i]).length;
      return {
        ok: false,
        grund: `${treffer} von ${richtig.length} Zeilen stehen an der richtigen Stelle (grün markiert).`,
      };
    },

    sperren(wurzel) {
      gesperrt = true;
      wurzel.querySelectorAll('.sortier-griffe button').forEach((b) => { b.disabled = true; });
    },

    loesungZeigen(wurzel) {
      aktuell = [...richtig];
      zeichnen(wurzel);
      wurzel.querySelectorAll('.sortier-zeile').forEach((z) => z.classList.add('richtig'));
    },
  };
}

export function baueQuizUebung(uebung) {
  if (uebung.typ === 'luecke') return baueLuecke(uebung);
  if (uebung.typ === 'sortieren') return baueSortieren(uebung);
  return baueAuswahl(uebung);
}
