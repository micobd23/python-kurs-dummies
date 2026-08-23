/* ============================================================
   feedback.js — Korrektur, Fehlerübersetzung, Konfetti

   Grundidee des Kurses: Eine falsche Antwort ist kein Misserfolg,
   sondern der Moment, in dem etwas erklärt wird. Deshalb bekommt
   jeder Fehler eine Erklärung auf Deutsch — und Weiter bleibt
   gesperrt, bis es sitzt.
   ============================================================ */

/** Deutsche Erklärungen zu den Fehlertypen, die Anfängern am häufigsten begegnen. */
const ERKLAERUNGEN = {
  SyntaxError: {
    kurz: 'Python versteht den Aufbau der Zeile nicht.',
    was: 'Meistens fehlt eine schließende Klammer, ein Anführungszeichen oder der Doppelpunkt am Ende. Schau auch die Zeile <strong>darüber</strong> an — oft steckt der Fehler dort.',
  },
  IndentationError: {
    kurz: 'Die Einrückung stimmt nicht.',
    was: 'Nach einer Zeile mit Doppelpunkt (<code>if</code>, <code>for</code>, <code>def</code>) muss die nächste Zeile eingerückt sein — mit 4 Leerzeichen. Alle Zeilen eines Blocks brauchen dieselbe Einrückung.',
  },
  TabError: {
    kurz: 'Tabs und Leerzeichen sind gemischt.',
    was: 'Nimm durchgehend Leerzeichen. Markier den Block und rück ihn einmal komplett neu ein.',
  },
  NameError: {
    kurz: 'Diesen Namen kennt Python nicht.',
    was: 'Entweder ist der Name vertippt, oder die Variable wurde noch nicht angelegt. Achte auch auf Groß-/Kleinschreibung: <code>Name</code> und <code>name</code> sind verschieden.',
  },
  TypeError: {
    kurz: 'Die Typen passen nicht zusammen.',
    was: 'Klassiker: Text und Zahl verrechnen. <code>"Ich bin " + 34</code> geht nicht — nimm einen f-String: <code>f"Ich bin {alter}"</code>.',
  },
  ValueError: {
    kurz: 'Der Typ passt, aber der Wert nicht.',
    was: 'Zum Beispiel <code>int("abc")</code> — das ist zwar Text, aber keine Zahl.',
  },
  IndexError: {
    kurz: 'Diese Position gibt es in der Liste nicht.',
    was: 'Denk an die Zählung ab 0: Bei 3 Einträgen sind nur 0, 1 und 2 gültig. Das letzte Element bekommst du sicher mit <code>[-1]</code>.',
  },
  KeyError: {
    kurz: 'Diesen Schlüssel gibt es im Dictionary nicht.',
    was: 'Prüf die Schreibweise. Wenn der Schlüssel fehlen <em>darf</em>, nimm <code>.get("schluessel", standardwert)</code>.',
  },
  AttributeError: {
    kurz: 'Dieses Objekt hat die Methode nicht.',
    was: 'Oft steckt dahinter ein falscher Typ — etwa <code>.append()</code> auf einem Text statt auf einer Liste. Prüf mit <code>type(x)</code>, was du wirklich vor dir hast.',
  },
  ZeroDivisionError: {
    kurz: 'Durch null geteilt.',
    was: 'Meistens ist eine Liste leer und <code>len(liste)</code> ergibt 0. Vorher prüfen: <code>if len(liste) &gt; 0:</code>',
  },
  ModuleNotFoundError: {
    kurz: 'Dieses Modul gibt es hier nicht.',
    was: 'Prüf die Schreibweise. Außerhalb dieses Kurses installierst du fremde Pakete mit <code>pip install paketname</code>.',
  },
  ImportError: {
    kurz: 'Der Import hat nicht geklappt.',
    was: 'Der Name nach <code>from … import</code> existiert so nicht. Prüf die Schreibweise.',
  },
  TimeoutError: {
    kurz: 'Dein Programm läuft zu lange.',
    was: 'Sehr wahrscheinlich eine Endlosschleife: Die Bedingung einer <code>while</code>-Schleife wird nie falsch. Verändert sich der Zähler in der Schleife?',
  },
  AssertionError: {
    kurz: 'Die Prüfung ist nicht aufgegangen.',
    was: 'Der Code läuft zwar, liefert aber noch nicht das erwartete Ergebnis.',
  },
};

const STANDARD_ERKLAERUNG = {
  kurz: 'Beim Ausführen ist etwas schiefgegangen.',
  was: 'Lies die Meldung links von unten nach oben — die letzte Zeile nennt Typ und Ursache.',
};

export function fehlerErklaeren(fehler) {
  return ERKLAERUNGEN[fehler.typ] || STANDARD_ERKLAERUNG;
}

/** Zweispaltige Fehlerdarstellung: Original links, Erklärung rechts. */
export function fehlerHtml(fehler) {
  const e = fehlerErklaeren(fehler);
  const zeile = fehler.zeile ? ` <span class="leise">(Zeile ${fehler.zeile})</span>` : '';
  return `
    <div class="fehler-gitter">
      <div class="fehler-feld">
        <h4>Was Python sagt</h4>
        <pre>${escape(fehler.typ)}: ${escape(fehler.meldung)}</pre>
      </div>
      <div class="fehler-feld">
        <h4>Was das heißt</h4>
        <p><strong>${e.kurz}</strong>${zeile}</p>
        <p style="margin-top:6px">${e.was}</p>
      </div>
    </div>`;
}

export function tippHtml(nummer, text, gesamt) {
  return `
    <div class="tipp-karte">
      <div class="tipp-kopf">💡 Tipp ${nummer} von ${gesamt}</div>
      <div class="tipp-text">${text}</div>
    </div>`;
}

export function hinweisHtml(text) {
  return `
    <div class="tipp-karte">
      <div class="tipp-kopf">🔍 Noch nicht ganz</div>
      <div class="tipp-text">${text}</div>
    </div>`;
}

const LOB = [
  'Richtig!', 'Sitzt!', 'Genau so!', 'Sauber gelöst!', 'Perfekt!', 'Das war’s!',
];

/** art: 'ohne' | 'tipp' | 'loesung' */
export function erfolgHtml(punkte, art) {
  const lob = LOB[Math.floor(Math.random() * LOB.length)];
  const zusatz = art === 'loesung'
    ? 'Mit der Lösung nachvollzogen — auch so lernt man. Beim nächsten Mal klappt es allein.'
    : art === 'tipp'
      ? 'Mit Tipp gelöst — zählt genauso. Verstanden ist verstanden.'
      : 'Ohne Tipp gelöst.';
  return `
    <div class="erfolg-karte">
      <div class="erfolg-kopf">✅ ${lob}</div>
      <div class="leise">${zusatz} <strong>+${punkte} Punkte</strong></div>
    </div>`;
}

/* ---------------- Konfetti ---------------- */
const KONFETTI_FARBEN = ['#c87d3f', '#6d8c5a', '#b5583f', '#d9a441', '#4f7d80'];

/** Nur beim Abschluss eines ganzen Kapitels — sonst nutzt es sich ab. */
export function konfetti(anzahl = 70) {
  const buehne = document.getElementById('konfetti');
  if (!buehne) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  for (let i = 0; i < anzahl; i++) {
    const stueck = document.createElement('div');
    stueck.className = 'konfetti-stueck';
    stueck.style.left = `${Math.random() * 100}%`;
    stueck.style.background = KONFETTI_FARBEN[i % KONFETTI_FARBEN.length];
    stueck.style.animationDuration = `${2 + Math.random() * 1.8}s`;
    stueck.style.animationDelay = `${Math.random() * 0.5}s`;
    buehne.appendChild(stueck);
    setTimeout(() => stueck.remove(), 4800);
  }
}

export function escape(text) {
  const d = document.createElement('div');
  d.textContent = String(text ?? '');
  return d.innerHTML;
}
