/* ============================================================
   Kapitel 1 — VS Code Grundlagen
   Kein Python, nur das Werkzeug. Übungen sind Quiz-Fragen,
   weil man "Wo ist das Terminal?" nicht sinnvoll programmiert.
   ============================================================ */

/* Schematische Zeichnung der VS-Code-Oberfläche.
   Bewusst selbst gezeichnet statt Screenshot: bleibt scharf,
   passt sich hell/dunkel an und veraltet nicht mit dem nächsten Update. */
const OBERFLAECHE_SVG = `
<svg viewBox="0 0 640 340" role="img" aria-label="Schema der VS-Code-Oberfläche"
     style="width:100%;height:auto;border-radius:9px;border:1px solid var(--linie);background:var(--flaeche-sanft);margin-bottom:14px">
  <style>
    .rahmen { fill: var(--flaeche-karte); stroke: var(--linie-stark); stroke-width: 1.2; }
    .feld   { fill: var(--flaeche-sanft); stroke: var(--linie); stroke-width: 1; }
    .dunkel { fill: var(--code-flaeche); }
    .txt    { font: 600 11px var(--schrift, sans-serif); fill: var(--text-leise); }
    .num    { font: 700 11px var(--schrift, sans-serif); fill: #fff; }
    .kreis  { fill: var(--bernstein); }
    .zeile  { fill: var(--code-leise); opacity: .5; }
  </style>

  <rect x="8" y="8" width="624" height="324" rx="9" class="rahmen"/>

  <!-- Aktivitätsleiste -->
  <rect x="8" y="8" width="46" height="324" rx="9" class="feld"/>
  <rect x="46" y="8" width="8" height="324" class="feld"/>
  <text x="24" y="42" class="txt" font-size="15">📄</text>
  <text x="24" y="76" class="txt" font-size="15">🔍</text>
  <text x="24" y="110" class="txt" font-size="15">🔀</text>
  <text x="24" y="144" class="txt" font-size="15">▶️</text>
  <text x="24" y="178" class="txt" font-size="15">🧩</text>
  <circle cx="31" cy="36" r="11" class="kreis" opacity=".18"/>

  <!-- Explorer -->
  <rect x="54" y="8" width="140" height="324" class="feld"/>
  <text x="66" y="30" class="txt" font-size="9">EXPLORER</text>
  <text x="66" y="52" class="txt">📁 mein-projekt</text>
  <text x="76" y="72" class="txt">📄 start.py</text>
  <text x="76" y="92" class="txt">📄 notizen.txt</text>

  <!-- Reiter -->
  <rect x="194" y="8" width="438" height="28" class="feld"/>
  <rect x="200" y="10" width="82" height="26" fill="var(--flaeche-karte)"/>
  <text x="210" y="27" class="txt">start.py</text>

  <!-- Editor -->
  <rect x="194" y="36" width="438" height="196" fill="var(--flaeche-karte)"/>
  <rect x="210" y="52" width="150" height="5" rx="2.5" class="zeile"/>
  <rect x="210" y="70" width="230" height="5" rx="2.5" class="zeile"/>
  <rect x="226" y="88" width="180" height="5" rx="2.5" class="zeile"/>
  <rect x="210" y="106" width="120" height="5" rx="2.5" class="zeile"/>
  <rect x="210" y="124" width="200" height="5" rx="2.5" class="zeile"/>

  <!-- Terminal -->
  <rect x="194" y="232" width="438" height="76" class="dunkel"/>
  <text x="208" y="252" font="11px monospace" fill="var(--code-leise)" font-size="10" font-family="monospace">PROBLEME  AUSGABE  TERMINAL</text>
  <text x="208" y="274" fill="var(--code-string)" font-size="11" font-family="monospace">$ python3 start.py</text>
  <text x="208" y="292" fill="var(--code-text)" font-size="11" font-family="monospace">Hallo, Python!</text>

  <!-- Statusleiste -->
  <rect x="8" y="308" width="624" height="24" fill="var(--bernstein)" opacity=".85"/>
  <text x="24" y="324" class="num" font-size="10">main*</text>
  <text x="520" y="324" class="num" font-size="10">Python 3.12.1</text>

  <!-- Nummern-Marker -->
  <g>
    <circle cx="31" cy="200" r="10" class="kreis"/><text x="27.5" y="204" class="num">1</text>
    <circle cx="124" cy="200" r="10" class="kreis"/><text x="120.5" y="204" class="num">2</text>
    <circle cx="413" cy="160" r="10" class="kreis"/><text x="409.5" y="164" class="num">3</text>
    <circle cx="600" cy="252" r="10" class="kreis"/><text x="596.5" y="256" class="num">4</text>
    <circle cx="300" cy="320" r="10" class="kreis"/><text x="296.5" y="324" class="num">5</text>
  </g>
</svg>`;

export const VSCODE = [
  {
    id: 'vsc-1',
    titel: 'Was ist VS Code — und warum überhaupt?',
    minuten: 3,
    einleitung: `
      <p>Python-Code ist am Ende nur <strong>Text</strong>. Du könntest ihn theoretisch in jedem Schreibprogramm tippen. Aber ein Code-Editor nimmt dir eine Menge ab: Er färbt den Code ein, zeigt Tippfehler an, bevor du das Programm startest, und kann es direkt ausführen.</p>
      <p><strong>Visual Studio Code</strong> (kurz „VS Code“) ist der beliebteste davon: kostenlos, für Mac, Windows und Linux, und du wirst ihn in so gut wie jedem Tutorial wiedersehen. Deshalb fangen wir damit an — nicht mit Python.</p>
      <p>Herunterladen kannst du ihn auf <a href="https://code.visualstudio.com" target="_blank" rel="noopener">code.visualstudio.com</a>. Und ganz wichtig: <strong>VS Code ist nicht Python.</strong> Das sind zwei getrennte Programme. VS Code ist die Werkstatt, Python ist der Motor, der deinen Code laufen lässt. Beides muss installiert sein.</p>`,
    beispiel: {
      titel: 'So sieht der Unterschied aus',
      code: `# In einem normalen Texteditor: alles gleich grau
# In VS Code: farbig, und Fehler werden unterringelt

name = "Michael"
print(name)`,
      erklaerung: [
        '<code>name</code> und <code>print</code> bekommen in VS Code unterschiedliche Farben — du siehst sofort, was Python-Befehl ist und was dein eigener Name.',
        'Vertippst du dich bei <code>print</code>, unterringelt VS Code das Wort rot, noch bevor du das Programm startest.',
        'Dir fällt vielleicht auf: <code>"Michael"</code> steht in Anführungszeichen, <code>name</code> nicht. Das ist kein Zufall — dazu mehr gleich in Kapitel 2, wenn es um Variablen geht.',
      ],
      hinweis: 'Die Farben in diesem Kurs sind übrigens dieselbe Idee — nur direkt hier im Browser.',
    },
    spickzettel: { was: 'VS Code herunterladen', wie: 'code.visualstudio.com' },
    uebung: {
      typ: 'single',
      aufgabe: 'Was brauchst du <strong>zusätzlich</strong> zu VS Code, damit dein Python-Code tatsächlich laufen kann?',
      optionen: [
        'Eine Python-Installation auf dem Computer',
        'Gar nichts — VS Code kann Python von Haus aus ausführen',
        'Einen Internetzugang, damit VS Code den Code online ausführt',
        'Ein kostenpflichtiges VS-Code-Abo',
      ],
      richtig: 0,
      tipps: [
        'Denk an das Bild aus der Erklärung: Werkstatt und Motor.',
        'VS Code ist ein Editor — er schreibt und startet Code, aber er *ist* keine Programmiersprache.',
        'Du brauchst Python selbst, installiert auf deinem Rechner. VS Code alleine reicht nicht.',
      ],
      loesung: 'Eine Python-Installation auf dem Computer.',
    },
  },

  {
    id: 'vsc-2',
    titel: 'Die Oberfläche: fünf Bereiche, mehr nicht',
    minuten: 4,
    einleitung: `
      <p>Beim ersten Öffnen wirkt VS Code voll. Ist es aber nicht — es sind im Grunde nur fünf Bereiche. Wenn du die kennst, findest du dich überall zurecht.</p>
      ${OBERFLAECHE_SVG}
      <ol>
        <li><strong>Aktivitätsleiste</strong> (ganz links): die Symbolspalte. Umschalten zwischen Dateien, Suche, Git und Erweiterungen.</li>
        <li><strong>Explorer</strong>: alle Dateien deines geöffneten Ordners. Hier klickst du dich durch dein Projekt.</li>
        <li><strong>Editor</strong>: die große Fläche in der Mitte. Hier tippst du deinen Code.</li>
        <li><strong>Terminal</strong>: die schwarze Konsole unten. Hier <em>startest</em> du dein Programm und siehst die Ausgabe.</li>
        <li><strong>Statusleiste</strong>: der schmale Streifen ganz unten. Zeigt u. a. welche Python-Version gerade aktiv ist.</li>
      </ol>
      <p>Merk dir vor allem den Unterschied zwischen 3 und 4: Im <strong>Editor schreibst</strong> du, im <strong>Terminal läuft</strong> es.</p>`,
    beispiel: {
      titel: 'Der typische Ablauf',
      sprache: 'ablauf',
      code: `1. Explorer   ->  start.py anklicken
2. Editor     ->  print("Hallo") tippen
3. Speichern  ->  Cmd+S  (Windows: Strg+S)
4. Terminal   ->  python3 start.py
5. Terminal   ->  Hallo`,
      erklaerung: [
        'Schreiben und Ausführen sind zwei getrennte Schritte — deshalb auch zwei getrennte Bereiche.',
        'Ohne Schritt 3 startest du die alte Version deiner Datei. Der häufigste Anfängerfehler überhaupt.',
      ],
    },
    spickzettel: { was: 'Terminal öffnen', wie: 'Strg + ö   ·   Ctrl + `' },
    uebung: {
      typ: 'single',
      aufgabe: 'Du hast <code>print("Hallo")</code> in den Editor getippt und drückst Enter. Es passiert nichts. Warum?',
      optionen: [
        'Enter macht im Editor nur eine neue Zeile — starten musst du das Programm im Terminal',
        'Der Code ist falsch geschrieben',
        'VS Code startet Programme nur alle paar Sekunden automatisch',
        'Du musst erst eine Erweiterung kaufen',
      ],
      richtig: 0,
      tipps: [
        'Schau dir noch mal an, was Bereich 3 und Bereich 4 jeweils tun.',
        'Im Editor wird geschrieben. Wo wird ausgeführt?',
        'Enter fügt im Editor eine Zeile ein. Ausgeführt wird im Terminal mit <code>python3 datei.py</code>.',
      ],
      loesung: 'Der Editor schreibt nur — gestartet wird im Terminal.',
    },
  },

  {
    id: 'vsc-3',
    titel: 'Ordner öffnen statt Dateien öffnen',
    minuten: 4,
    einleitung: `
      <p>Der wichtigste Gewöhnungsschritt am Anfang: In VS Code öffnest du <strong>keine einzelne Datei</strong>, sondern immer einen <strong>Ordner</strong>. Dieser Ordner ist dein Projekt.</p>
      <p>Warum? Weil Programme fast nie aus einer Datei bestehen. Sobald du eine zweite Datei einbindest, eine Textdatei einliest oder Git benutzt, muss VS Code wissen, wo „hier“ ist. Der geöffnete Ordner ist dieses „hier“.</p>
      <p><strong>So gehst du vor:</strong></p>
      <ol>
        <li>Auf dem Schreibtisch einen Ordner anlegen, z. B. <code>python-uebungen</code>.</li>
        <li>In VS Code: <em>Datei → Ordner öffnen…</em> und diesen Ordner auswählen.</li>
        <li>Im Explorer auf das Symbol <strong>Neue Datei</strong> klicken und sie <code>start.py</code> nennen.</li>
      </ol>
      <p>Die Endung <code>.py</code> ist dabei nicht schmückendes Beiwerk — daran erkennt VS Code, dass es Python ist, und schaltet Einfärbung und Fehlerprüfung ein.</p>`,
    beispiel: {
      titel: 'Ein sauberer Projektordner',
      sprache: 'ablauf',
      code: `python-uebungen/          <- diesen Ordner in VS Code öffnen
├── start.py              <- dein Code
├── notizen.txt           <- irgendeine Textdatei
└── daten/
    └── preise.csv        <- Daten, die dein Code später liest`,
      erklaerung: [
        'Alles, was zum Projekt gehört, liegt in <em>einem</em> Ordner — inklusive Datendateien.',
        'Später schreibst du <code>open("daten/preise.csv")</code>. Der Pfad funktioniert nur, weil VS Code diesen Ordner als Ausgangspunkt kennt.',
      ],
      hinweis: 'Nimm für Datei- und Ordnernamen Kleinbuchstaben ohne Leerzeichen und ohne Umlaute — das erspart dir später eine Menge merkwürdiger Fehler.',
    },
    spickzettel: { was: 'Projektordner öffnen', wie: 'Datei → Ordner öffnen…' },
    uebung: {
      typ: 'multi',
      aufgabe: 'Welche Dateinamen sind für ein Python-Skript sinnvoll gewählt? <em>(mehrere richtig)</em>',
      optionen: [
        '<code>start.py</code>',
        '<code>daten_auswertung.py</code>',
        '<code>Meine Übung.py</code>',
        '<code>start.txt</code>',
      ],
      richtig: [0, 1],
      tipps: [
        'Zwei Dinge zählen: die richtige Endung und ein Name ohne Stolperfallen.',
        'Leerzeichen und Umlaute machen später beim Aufruf im Terminal Ärger. Und <code>.txt</code> ist kein Python.',
        'Richtig sind <code>start.py</code> und <code>daten_auswertung.py</code> — Kleinbuchstaben, Unterstriche statt Leerzeichen, Endung <code>.py</code>.',
      ],
      loesung: '<code>start.py</code> und <code>daten_auswertung.py</code>',
    },
  },

  {
    id: 'vsc-4',
    titel: 'Das Terminal: dein Programm starten',
    minuten: 4,
    einleitung: `
      <p>Das Terminal ist die schwarze Fläche unten. Es sieht altmodisch aus, ist aber der direkteste Weg, mit deinem Computer zu reden: Du tippst einen Befehl, drückst Enter, bekommst eine Antwort.</p>
      <p><strong>Öffnen:</strong> <kbd>Strg</kbd> + <kbd>ö</kbd> (deutsche Tastatur) bzw. <kbd>Ctrl</kbd> + <kbd>&#96;</kbd>, oder über das Menü <em>Terminal → Neues Terminal</em>.</p>
      <p>Der wichtigste Befehl für dich ist einer:</p>`,
    beispiel: {
      titel: 'Programm ausführen',
      sprache: 'terminal',
      code: `$ python3 start.py
Hallo, Python!

$ python3 --version
Python 3.12.1`,
      erklaerung: [
        'Das <code>$</code> tippst du <strong>nicht</strong> mit — es zeigt nur an, dass das Terminal auf eine Eingabe wartet.',
        '<code>python3 start.py</code> heißt: „Python, führ mir bitte die Datei start.py aus.“',
        '<code>python3 --version</code> ist der schnellste Test, ob Python überhaupt installiert ist.',
      ],
      hinweis: 'Auf Windows heißt der Befehl meistens nur "python" statt "python3". Wenn eins nicht klappt, probier das andere.',
    },
    spickzettel: { was: 'Programm starten', wie: 'python3 start.py' },
    uebung: {
      typ: 'luecke',
      aufgabe: 'Vervollständige die Terminal-Befehle. Links: die Datei <code>auswertung.py</code> ausführen. Rechts: prüfen, welche Python-Version installiert ist.',
      satz: `$ {{0}} auswertung.py
$ python3 {{1}}`,
      loesungen: [
        ['python3', 'python'],
        ['--version', '-V'],
      ],
      tipps: [
        'Beide Zeilen fangen mit demselben Programmnamen an — dem, mit dem du Python aufrufst.',
        'Für die Version gibt es einen Zusatz mit zwei Bindestrichen davor.',
        'Zeile 1: <code>python3</code>. Zeile 2: <code>--version</code>.',
      ],
      loesung: '<code>python3 auswertung.py</code> und <code>python3 --version</code>',
    },
  },

  {
    id: 'vsc-5',
    titel: 'Erweiterungen & die Handgriffe, die du täglich brauchst',
    minuten: 4,
    einleitung: `
      <p>Zwei Dinge machen VS Code für Python richtig gut — und danach kannst du loslegen.</p>
      <p><strong>1. Die Python-Erweiterung.</strong> Klick in der Aktivitätsleiste auf das Puzzleteil 🧩, such nach „Python“ und installiere die Erweiterung von Microsoft. Sie bringt Autovervollständigung, Fehlerprüfung und einen ▶-Knopf oben rechts zum Ausführen.</p>
      <p><strong>2. Den Interpreter wählen.</strong> Unten rechts in der Statusleiste steht die aktive Python-Version. Steht dort nichts, drück <kbd>Cmd/Strg</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>, tippe <em>Python: Select Interpreter</em> und wähl deine Version. Das ist die Antwort auf gefühlt jedes „bei mir geht's nicht“.</p>
      <p>Und dann noch die Tastenkürzel, die du wirklich jeden Tag benutzt:</p>`,
    beispiel: {
      titel: 'Die sechs wichtigsten Kürzel',
      sprache: 'ablauf',
      code: `Cmd/Strg + S            Speichern
Cmd/Strg + P            Datei blitzschnell öffnen (Namen tippen)
Cmd/Strg + Shift + P    Befehlspalette — kann ALLES
Cmd/Strg + /            Zeile aus-/einkommentieren
Cmd/Strg + F            Im Text suchen
Alt + Pfeil hoch/runter Zeile verschieben`,
      erklaerung: [
        'Wenn du dir nur eins merkst: <strong>Cmd/Strg + Shift + P</strong>. Jede Funktion von VS Code ist darüber per Namen erreichbar.',
        '<code>Cmd/Strg + /</code> wirst du beim Debuggen ständig benutzen, um Zeilen kurz stillzulegen.',
      ],
      hinweis: 'Auf dem Mac ist es Cmd, auf Windows und Linux Strg. Sonst identisch.',
    },
    spickzettel: { was: 'Befehlspalette (kann alles)', wie: 'Cmd/Strg + Shift + P' },
    uebung: {
      typ: 'single',
      aufgabe: 'Dein Code ist richtig, aber VS Code meckert trotzdem und findet <code>import math</code> nicht. Was prüfst du zuerst?',
      optionen: [
        'Ob unten rechts der richtige Python-Interpreter ausgewählt ist',
        'Ob du genug Arbeitsspeicher hast',
        'Ob deine Internetverbindung steht',
        'Ob die Datei zu lang ist',
      ],
      richtig: 0,
      tipps: [
        'Es geht um den zweiten der beiden Einrichtungsschritte aus der Erklärung.',
        'VS Code muss wissen, <em>welches</em> Python es benutzen soll — das steht in der Statusleiste.',
        'Interpreter prüfen: <em>Python: Select Interpreter</em> über die Befehlspalette.',
      ],
      loesung: 'Den ausgewählten Python-Interpreter (Statusleiste unten rechts).',
    },
  },
];
