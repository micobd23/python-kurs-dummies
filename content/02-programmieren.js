/* ============================================================
   Kapitel 2 — Python Programmieren Grundlagen
   Ab hier schreibst du echten Code, der wirklich ausgeführt wird.
   Variablennamen bewusst auf Deutsch: so siehst du sofort,
   was Python vorgibt und was du selbst benannt hast.
   ============================================================ */

export const PROGRAMMIEREN = [
  {
    id: 'prog-1',
    titel: 'print() — dein erstes Programm',
    minuten: 3,
    einleitung: `
      <p><code>print()</code> gibt etwas auf dem Bildschirm aus. Das ist traditionell das Erste, was man in einer neuen Sprache lernt — und ehrlich gesagt auch das, was du später beim Fehlersuchen am häufigsten benutzt.</p>
      <p>Der Text muss in <strong>Anführungszeichen</strong> stehen. Dadurch weiß Python: Das ist Text, kein Befehl.</p>
      <p>Zeilen, die mit <code>#</code> beginnen, sind <strong>Kommentare</strong>. Python überliest sie komplett. Sie sind nur für Menschen da — für dich in drei Wochen zum Beispiel.</p>`,
    beispiel: {
      titel: 'Ausgeben und kommentieren',
      code: `# Das hier ist ein Kommentar - Python ignoriert die Zeile
print("Hallo, Python!")
print("Ich lerne gerade programmieren.")`,
      erklaerung: [
        'Jedes <code>print()</code> beginnt eine neue Zeile in der Ausgabe.',
        'Die runden Klammern gehören dazu — ohne sie passiert nichts.',
        'Einfache Anführungszeichen gehen genauso: <code>print(\'Hallo\')</code>.',
      ],
      hinweis: 'Klick auf „Ausführen“, um den Beispielcode selbst laufen zu lassen — du kannst ihn auch verändern.',
    },
    spickzettel: { was: 'Etwas ausgeben', wie: 'print("Text")' },
    uebung: {
      typ: 'python',
      aufgabe: 'Gib mit <code>print()</code> genau diesen Text aus: <code>Mein erstes Python-Programm</code>',
      start: '# Schreib deinen Code hier\n',
      pruefStdout: 'Mein erstes Python-Programm',
      tipps: [
        'Du brauchst genau eine Zeile — den Befehl aus dem Beispiel.',
        'Der Text gehört in Anführungszeichen und in die runden Klammern.',
        'So sieht es aus: <code>print("Mein erstes Python-Programm")</code>',
      ],
      loesung: 'print("Mein erstes Python-Programm")',
    },
  },

  {
    id: 'prog-2',
    titel: 'Variablen: Werte einen Namen geben',
    minuten: 4,
    einleitung: `
      <p>Eine <strong>Variable</strong> ist ein Name für einen Wert. Du schreibst <code>name = "Michael"</code> und kannst ab da überall <code>name</code> schreiben, statt den Text zu wiederholen.</p>
      <p>Das Gleichheitszeichen bedeutet hier <em>nicht</em> „ist gleich“ wie in der Mathematik, sondern: <strong>„leg diesen Wert unter diesem Namen ab“</strong>. Es wird immer von rechts nach links gelesen.</p>
      <p>Regeln für Namen: Kleinbuchstaben, keine Leerzeichen (nimm <code>_</code>), keine Umlaute, und der Name sollte sagen, was drinsteckt. <code>preis</code> ist gut, <code>x</code> ist es selten.</p>`,
    beispiel: {
      titel: 'Speichern, benutzen, überschreiben',
      code: `name = "Michael"
alter = 34

print(name)
print(alter)

# Eine Variable kann jederzeit neu belegt werden
alter = 35
print(alter)`,
      erklaerung: [
        'Beim Ausgeben einer Variable kommen <strong>keine</strong> Anführungszeichen: <code>print(name)</code> gibt den Inhalt aus, <code>print("name")</code> das Wort selbst.',
        'Die letzte Zuweisung gewinnt — <code>alter</code> ist am Ende 35.',
      ],
    },
    spickzettel: { was: 'Wert speichern', wie: 'preis = 19.99' },
    uebung: {
      typ: 'python',
      aufgabe: 'Erstelle zwei Variablen: <code>mein_name</code> mit deinem Namen als Text und <code>mein_alter</code> mit einer ganzen Zahl. Gib danach beide mit <code>print()</code> aus.',
      start: 'mein_name = \nmein_alter = \n',
      pruefTest: `assert 'mein_name' in globals(), "Die Variable mein_name gibt es noch nicht."
assert 'mein_alter' in globals(), "Die Variable mein_alter gibt es noch nicht."
assert isinstance(mein_name, str) and len(mein_name) > 0, "mein_name sollte ein Text in Anfuehrungszeichen sein."
assert isinstance(mein_alter, int), "mein_alter sollte eine ganze Zahl ohne Anfuehrungszeichen sein."`,
      tipps: [
        'Links der Name, dann <code>=</code>, rechts der Wert.',
        'Text braucht Anführungszeichen, eine Zahl nicht: <code>34</code>, nicht <code>"34"</code>.',
        'Zum Beispiel: <code>mein_name = "Michael"</code> und <code>mein_alter = 34</code>, danach zwei <code>print()</code>-Zeilen.',
      ],
      loesung: 'mein_name = "Michael"\nmein_alter = 34\n\nprint(mein_name)\nprint(mein_alter)',
    },
  },

  {
    id: 'prog-3',
    titel: 'Datentypen: Text, Zahl, Wahrheitswert',
    minuten: 4,
    einleitung: `
      <p>Python unterscheidet, <em>welche Art</em> von Wert in einer Variable steckt. Die vier, die du am Anfang brauchst:</p>
      <ul>
        <li><code>str</code> — Text („String“), immer in Anführungszeichen: <code>"Hallo"</code></li>
        <li><code>int</code> — ganze Zahl: <code>42</code></li>
        <li><code>float</code> — Kommazahl, mit <strong>Punkt</strong> statt Komma: <code>19.99</code></li>
        <li><code>bool</code> — Wahrheitswert: <code>True</code> oder <code>False</code> (groß geschrieben!)</li>
      </ul>
      <p>Warum das wichtig ist: <code>"5" + "5"</code> ergibt <code>"55"</code>, aber <code>5 + 5</code> ergibt <code>10</code>. Derselbe Befehl, komplett unterschiedliches Ergebnis — je nach Typ.</p>
      <p>Mit <code>type()</code> kannst du jederzeit nachsehen, was du vor dir hast.</p>`,
    beispiel: {
      titel: 'Typen prüfen und umwandeln',
      code: `preis = 19.99
menge = 3
artikel = "Kaffee"
vorraetig = True

print(type(preis))
print(type(menge))

# Umwandeln: str -> int
eingabe = "42"
zahl = int(eingabe)
print(zahl + 8)`,
      erklaerung: [
        '<code>type()</code> verrät dir den Typ — bei Fehlern oft der schnellste Weg zur Ursache.',
        '<code>int("42")</code> macht aus dem Text die Zahl 42, <code>str(42)</code> geht in die andere Richtung.',
        '<code>float("19.99")</code> funktioniert genauso für Kommazahlen.',
      ],
      hinweis: 'Kommazahlen immer mit Punkt: 19.99, nicht 19,99. Ein Komma würde Python als Trennzeichen lesen.',
    },
    spickzettel: { was: 'Typ prüfen / umwandeln', wie: 'type(x) · int("42") · str(42)' },
    uebung: {
      typ: 'python',
      aufgabe: 'Die Variable <code>anzahl_text</code> enthält den Text <code>"7"</code>. Wandle sie in eine Zahl um, speichere sie in <code>anzahl</code> und gib <code>anzahl * 3</code> aus (Ergebnis: 21).',
      start: 'anzahl_text = "7"\n\n# Wandle um und gib das Dreifache aus\n',
      pruefStdout: '21',
      pruefTest: `assert isinstance(anzahl, int), "anzahl sollte eine ganze Zahl sein, kein Text."`,
      tipps: [
        'Es gibt eine Funktion, die aus Text eine ganze Zahl macht.',
        'Ohne Umwandlung würde <code>"7" * 3</code> den Text dreimal wiederholen: 777.',
        '<code>anzahl = int(anzahl_text)</code> und dann <code>print(anzahl * 3)</code>',
      ],
      loesung: 'anzahl_text = "7"\n\nanzahl = int(anzahl_text)\nprint(anzahl * 3)',
    },
  },

  {
    id: 'prog-4',
    titel: 'Rechnen: die Operatoren',
    minuten: 4,
    einleitung: `
      <p>Die Grundrechenarten sehen aus, wie du es erwartest. Drei Operatoren sind neu für die meisten:</p>
      <ul>
        <li><code>/</code> teilt und liefert <strong>immer</strong> eine Kommazahl: <code>10 / 2</code> → <code>5.0</code></li>
        <li><code>//</code> teilt ganzzahlig, schneidet den Rest ab: <code>7 // 2</code> → <code>3</code></li>
        <li><code>%</code> („Modulo“) gibt den <strong>Rest</strong> der Division: <code>7 % 2</code> → <code>1</code></li>
        <li><code>**</code> potenziert: <code>2 ** 3</code> → <code>8</code></li>
      </ul>
      <p><code>%</code> wirkt zunächst exotisch, ist aber der Standardtrick für „ist das gerade?“ (<code>zahl % 2 == 0</code>) oder „jedes fünfte Element“.</p>`,
    beispiel: {
      titel: 'Alle Operatoren im Einsatz',
      code: `preis = 19.99
menge = 3
gesamt = preis * menge
print(gesamt)

print(7 / 2)    # 3.5
print(7 // 2)   # 3
print(7 % 2)    # 1
print(2 ** 10)  # 1024

# Kurzschreibweise: Variable verändern
punkte = 10
punkte += 5     # dasselbe wie: punkte = punkte + 5
print(punkte)`,
      erklaerung: [
        'Punkt vor Strich gilt auch hier — Klammern setzen, wenn du dir unsicher bist.',
        '<code>+=</code>, <code>-=</code>, <code>*=</code> sind Abkürzungen, die du überall sehen wirst.',
        'Ergebnisse von <code>/</code> haben immer <code>.0</code> am Ende, auch wenn es glatt aufgeht.',
      ],
    },
    spickzettel: { was: 'Ganzzahl-Division & Rest', wie: '7 // 2 → 3 · 7 % 2 → 1' },
    uebung: {
      typ: 'python',
      aufgabe: 'Berechne den Gesamtpreis für <code>4</code> Artikel zu je <code>12.50</code> Euro, speichere ihn in <code>gesamt</code> und gib ihn aus.',
      start: 'menge = 4\neinzelpreis = 12.50\n\n',
      pruefStdout: '50.0',
      pruefTest: `assert abs(gesamt - 50.0) < 0.001, "gesamt sollte 50.0 sein."`,
      tipps: [
        'Du musst die beiden vorgegebenen Variablen miteinander verrechnen.',
        'Multiplizieren geht mit <code>*</code>.',
        '<code>gesamt = menge * einzelpreis</code>, danach <code>print(gesamt)</code>',
      ],
      loesung: 'menge = 4\neinzelpreis = 12.50\n\ngesamt = menge * einzelpreis\nprint(gesamt)',
    },
  },

  {
    id: 'prog-5',
    titel: 'Strings: f-Strings und Methoden',
    minuten: 5,
    einleitung: `
      <p>Text und Variablen zusammensetzen brauchst du ständig. Der moderne Weg dafür heißt <strong>f-String</strong>: ein <code>f</code> direkt vor die Anführungszeichen, dann darfst du Variablen in geschweiften Klammern mitten in den Text schreiben.</p>
      <p>Das ist deutlich angenehmer als Aneinanderhängen mit <code>+</code> — und du musst Zahlen nicht extra in Text umwandeln.</p>
      <p>Außerdem können Strings selbst etwas: <strong>Methoden</strong> hängst du mit einem Punkt an, z. B. <code>name.upper()</code>.</p>`,
    beispiel: {
      titel: 'f-Strings und die wichtigsten Methoden',
      code: `name = "michael"
alter = 34

# f-String: das f vor dem Anfuehrungszeichen ist entscheidend
print(f"{name} ist {alter} Jahre alt.")

# Rechnen geht auch direkt in den Klammern
print(f"Naechstes Jahr: {alter + 1}")

# Methoden haengt man mit einem Punkt an
print(name.upper())        # MICHAEL
print(name.capitalize())   # Michael
print(len(name))           # 8 - Anzahl Zeichen
print("  Text  ".strip())  # Leerzeichen aussen weg`,
      erklaerung: [
        'Vergisst du das <code>f</code>, gibt Python wörtlich <code>{name}</code> aus — der häufigste Tippfehler hier.',
        '<code>len()</code> ist eine normale Funktion, steht also <em>vor</em> dem Wert. Methoden wie <code>.upper()</code> stehen dahinter.',
        '<code>.strip()</code> ist Gold wert, wenn du später Eingaben oder Dateien einliest.',
      ],
    },
    spickzettel: { was: 'Text mit Variablen bauen', wie: 'f"{name} ist {alter} Jahre alt"' },
    uebung: {
      typ: 'python',
      aufgabe: 'Gib mit einem f-String genau diesen Satz aus: <code>Kaffee kostet 4.5 Euro.</code> — nutze dafür die beiden vorgegebenen Variablen.',
      start: 'artikel = "Kaffee"\npreis = 4.5\n\n',
      pruefStdout: 'Kaffee kostet 4.5 Euro.',
      tipps: [
        'Fang mit <code>print(f"</code> an — das kleine <code>f</code> nicht vergessen.',
        'Die Variablennamen kommen in geschweifte Klammern, der Rest ist normaler Text.',
        '<code>print(f"{artikel} kostet {preis} Euro.")</code>',
      ],
      loesung: 'artikel = "Kaffee"\npreis = 4.5\n\nprint(f"{artikel} kostet {preis} Euro.")',
    },
  },

  {
    id: 'prog-6',
    titel: 'Eingaben mit input()',
    minuten: 4,
    einleitung: `
      <p><code>input()</code> hält das Programm an und wartet, bis jemand etwas tippt und Enter drückt. Was zurückkommt, ist <strong>immer Text</strong> — auch wenn eine Zahl eingetippt wurde.</p>
      <p>Genau das ist die klassische Stolperfalle: <code>input()</code> liefert <code>"5"</code>, nicht <code>5</code>. Willst du damit rechnen, musst du umwandeln.</p>
      <div class="notiz notiz-info"><span class="notiz-symbol">💡</span><div>Hier im Browser gibt es keine echte Tastatureingabe. Für die Übung sind die Antworten schon hinterlegt — <code>input()</code> liefert der Reihe nach die vorbereiteten Werte. Im Terminal verhält es sich exakt genauso.</div></div>`,
    beispiel: {
      titel: 'Eingabe lesen und umwandeln',
      eingaben: ['Michael', '34'],
      code: `name = input("Wie heisst du? ")
alter_text = input("Wie alt bist du? ")

alter = int(alter_text)   # Text -> Zahl

print(f"Hallo {name}!")
print(f"In 10 Jahren bist du {alter + 10}.")`,
      erklaerung: [
        'Der Text in den Klammern ist die Frage, die vorher angezeigt wird.',
        'Ohne <code>int()</code> würde <code>alter + 10</code> mit einem <code>TypeError</code> abbrechen.',
        'Man kann es auch in einem Rutsch schreiben: <code>alter = int(input("Alter? "))</code>',
      ],
      hinweis: 'Für dieses Beispiel sind "Michael" und "34" als Eingaben hinterlegt.',
    },
    spickzettel: { was: 'Eingabe als Zahl lesen', wie: 'zahl = int(input("Frage: "))' },
    uebung: {
      typ: 'python',
      aufgabe: 'Lies mit <code>input()</code> eine Zahl ein, wandle sie in <code>int</code> um und gib ihr Doppeltes aus. Die hinterlegte Eingabe ist <code>21</code> — es muss also <code>42</code> herauskommen.',
      start: '# Die Eingabe ist bereits vorbereitet: 21\n',
      eingaben: ['21'],
      pruefStdout: '42',
      tipps: [
        'Zuerst einlesen, dann umwandeln, dann ausgeben.',
        'Denk an <code>int(...)</code> — sonst wird der Text verdoppelt statt der Zahl.',
        '<code>zahl = int(input())</code> und danach <code>print(zahl * 2)</code>',
      ],
      loesung: 'zahl = int(input("Zahl: "))\nprint(zahl * 2)',
    },
  },

  {
    id: 'prog-7',
    titel: 'Vergleichen: True oder False',
    minuten: 4,
    einleitung: `
      <p>Vergleiche ergeben immer einen Wahrheitswert — <code>True</code> oder <code>False</code>. Sie sind die Grundlage für jede Entscheidung im Code.</p>
      <ul>
        <li><code>==</code> gleich &nbsp;·&nbsp; <code>!=</code> ungleich</li>
        <li><code>&lt;</code> <code>&gt;</code> <code>&lt;=</code> <code>&gt;=</code> kleiner/größer</li>
      </ul>
      <p><strong>Aufgepasst:</strong> ein <code>=</code> weist zu, zwei <code>==</code> vergleichen. Das verwechselt jeder mal.</p>
      <p>Mehrere Vergleiche verbindest du mit <code>and</code> (beide müssen stimmen), <code>or</code> (mindestens einer) und <code>not</code> (dreht um).</p>`,
    beispiel: {
      titel: 'Vergleiche und Logik',
      code: `alter = 34
punkte = 80

print(alter == 34)        # True
print(alter != 34)        # False
print(punkte >= 100)      # False

# Verknuepfen
print(alter > 18 and punkte > 50)   # True - beides stimmt
print(alter > 40 or punkte > 50)    # True - eins reicht
print(not punkte > 50)              # False - umgedreht

# Ergebnis laesst sich speichern
ist_erwachsen = alter >= 18
print(ist_erwachsen)`,
      erklaerung: [
        'Ein Vergleich ist selbst ein Wert — du kannst ihn ausgeben oder in einer Variable ablegen.',
        '<code>and</code> ist strenger als <code>or</code>: bei <code>and</code> müssen wirklich alle Teile stimmen.',
        'Namen wie <code>ist_erwachsen</code> machen späteren Code deutlich lesbarer.',
      ],
    },
    spickzettel: { was: 'Gleichheit prüfen', wie: 'a == b  (ein = weist nur zu!)' },
    uebung: {
      typ: 'python',
      aufgabe: 'Speichere in <code>darf_rein</code>, ob jemand mindestens <code>18</code> Jahre alt ist <strong>und</strong> ein Ticket hat. Gib das Ergebnis aus (hier: <code>True</code>).',
      start: 'alter = 22\nhat_ticket = True\n\ndarf_rein = \n',
      pruefStdout: 'True',
      pruefTest: `assert darf_rein is True, "darf_rein sollte True sein."
_p = _quelltext
assert 'and' in _p, "Verknuepfe die beiden Bedingungen mit and."`,
      tipps: [
        'Du brauchst einen Vergleich für das Alter und dann eine Verknüpfung mit <code>hat_ticket</code>.',
        '„Mindestens 18“ heißt <code>&gt;=</code>, nicht <code>&gt;</code>.',
        '<code>darf_rein = alter &gt;= 18 and hat_ticket</code>',
      ],
      loesung: 'alter = 22\nhat_ticket = True\n\ndarf_rein = alter >= 18 and hat_ticket\nprint(darf_rein)',
    },
  },

  {
    id: 'prog-8',
    titel: 'if / elif / else: Entscheidungen',
    minuten: 5,
    einleitung: `
      <p>Mit <code>if</code> führt dein Programm Code nur aus, <em>wenn</em> eine Bedingung stimmt. Zwei Dinge sind dabei Pflicht:</p>
      <ol>
        <li>Der <strong>Doppelpunkt</strong> am Zeilenende.</li>
        <li>Die <strong>Einrückung</strong> darunter — üblicherweise 4 Leerzeichen. In Python ist das keine Optik, sondern Bedeutung: Die Einrückung sagt, was zum <code>if</code> gehört.</li>
      </ol>
      <p><code>elif</code> („else if“) prüft eine weitere Möglichkeit, <code>else</code> fängt alles Übrige ab. Python geht von oben nach unten und nimmt den <strong>ersten</strong> Treffer.</p>`,
    beispiel: {
      titel: 'Mehrstufige Entscheidung',
      code: `punkte = 72

if punkte >= 90:
    note = "sehr gut"
elif punkte >= 70:
    note = "gut"
elif punkte >= 50:
    note = "bestanden"
else:
    note = "nicht bestanden"

print(f"{punkte} Punkte: {note}")`,
      erklaerung: [
        'Nur ein Zweig wird ausgeführt — der erste, dessen Bedingung stimmt.',
        'Die Reihenfolge ist entscheidend: stünde <code>&gt;= 50</code> ganz oben, wären 95 Punkte auch nur „bestanden“.',
        '<code>else</code> braucht keine Bedingung, es ist der Auffangfall.',
      ],
      hinweis: 'Vergessene Einrückung ist der häufigste Anfängerfehler. Python meldet dann "IndentationError".',
    },
    spickzettel: { was: 'Entscheidung', wie: 'if x > 5:\\n    ...\\nelse:\\n    ...' },
    uebung: {
      typ: 'python',
      aufgabe: 'Schreibe eine Prüfung für <code>temperatur</code>: ab <code>25</code> gib <code>Warm</code> aus, ab <code>15</code> gib <code>Mild</code> aus, sonst <code>Kalt</code>. Bei <code>18</code> muss <code>Mild</code> herauskommen.',
      start: 'temperatur = 18\n\n',
      pruefStdout: 'Mild',
      pruefTest: `_p = _quelltext
assert 'elif' in _p, "Nutze elif fuer den mittleren Fall."
assert 'else' in _p, "Der Auffangfall fehlt - nutze else."`,
      tipps: [
        'Fang mit dem höchsten Wert an und arbeite dich nach unten.',
        'Doppelpunkt am Zeilenende, darunter 4 Leerzeichen einrücken.',
        'Aufbau: <code>if temperatur &gt;= 25:</code> … <code>elif temperatur &gt;= 15:</code> … <code>else:</code> …',
      ],
      loesung: 'temperatur = 18\n\nif temperatur >= 25:\n    print("Warm")\nelif temperatur >= 15:\n    print("Mild")\nelse:\n    print("Kalt")',
    },
  },

  {
    id: 'prog-9',
    titel: 'Listen: mehrere Werte in einer Variable',
    minuten: 5,
    einleitung: `
      <p>Eine <strong>Liste</strong> hält mehrere Werte unter einem Namen — in eckigen Klammern, durch Kommas getrennt. Sie behält die Reihenfolge bei und darf gemischte Typen enthalten.</p>
      <p>An einzelne Werte kommst du über den <strong>Index</strong>, also die Position. Und der beginnt bei <strong>0</strong>, nicht bei 1. Das erste Element ist <code>liste[0]</code>.</p>
      <p>Negative Indizes zählen von hinten: <code>liste[-1]</code> ist das letzte Element — praktisch, wenn du nicht weißt, wie lang die Liste ist.</p>`,
    beispiel: {
      titel: 'Anlegen, lesen, verändern',
      code: `einkauf = ["Kaffee", "Milch", "Brot"]

print(einkauf[0])     # Kaffee  (das erste!)
print(einkauf[-1])    # Brot    (das letzte)
print(len(einkauf))   # 3

# Hinzufuegen und entfernen
einkauf.append("Butter")
einkauf.remove("Milch")
print(einkauf)

# Ausschnitt ("Slice"): ab 0 bis vor 2
print(einkauf[0:2])`,
      erklaerung: [
        '<code>.append()</code> hängt hinten an, <code>.remove()</code> löscht den ersten passenden Wert.',
        'Beim Slicing <code>[0:2]</code> ist die erste Zahl dabei, die zweite nicht mehr — das ist überall in Python so.',
        '<code>einkauf[3]</code> bei nur 3 Einträgen gibt einen <code>IndexError</code>: gültig sind 0, 1 und 2.',
      ],
    },
    spickzettel: { was: 'Liste & Zugriff', wie: 'liste = [1, 2, 3] · liste[0] · liste[-1]' },
    uebung: {
      typ: 'python',
      aufgabe: 'Füge der Liste <code>"Butter"</code> hinzu und gib danach das <strong>letzte</strong> Element aus.',
      start: 'einkauf = ["Kaffee", "Milch", "Brot"]\n\n',
      pruefStdout: 'Butter',
      pruefTest: `assert einkauf == ["Kaffee", "Milch", "Brot", "Butter"], "Butter sollte hinten an die Liste angehaengt sein."`,
      tipps: [
        'Es gibt eine Methode, die einen Wert hinten anhängt.',
        'Für das letzte Element brauchst du keinen Zähler — es gibt einen Index dafür.',
        '<code>einkauf.append("Butter")</code> und dann <code>print(einkauf[-1])</code>',
      ],
      loesung: 'einkauf = ["Kaffee", "Milch", "Brot"]\n\neinkauf.append("Butter")\nprint(einkauf[-1])',
    },
  },

  {
    id: 'prog-10',
    titel: 'for-Schleifen: jedes Element durchgehen',
    minuten: 5,
    einleitung: `
      <p>Eine <code>for</code>-Schleife geht eine Liste Element für Element durch. Statt drei Mal <code>print()</code> zu schreiben, schreibst du es einmal — und es funktioniert auch bei 10.000 Einträgen.</p>
      <p>Der Aufbau: <code>for element in liste:</code> — Doppelpunkt, darunter eingerückt der Code, der pro Durchgang läuft. Den Namen vor <code>in</code> vergibst du selbst; nimm einen, der beschreibt, was drinsteckt.</p>
      <p>Brauchst du eine feste Anzahl Wiederholungen, hilft <code>range()</code>: <code>range(5)</code> liefert 0, 1, 2, 3, 4.</p>`,
    beispiel: {
      titel: 'Über Listen und Zahlen laufen',
      code: `einkauf = ["Kaffee", "Milch", "Brot"]

for artikel in einkauf:
    print(f"Noch kaufen: {artikel}")

# Feste Anzahl Durchgaenge
for i in range(3):
    print(f"Durchgang {i}")

# Summe aufbauen - ein sehr haeufiges Muster
preise = [4.5, 1.2, 2.8]
summe = 0
for preis in preise:
    summe += preis
print(f"Gesamt: {summe}")`,
      erklaerung: [
        '<code>artikel</code> ist ein frei gewählter Name und enthält in jedem Durchgang den nächsten Wert.',
        '<code>range(3)</code> zählt 0, 1, 2 — die 3 selbst ist nicht dabei.',
        'Bei <code>for i in range(3):</code> heißt die Variable <code>i</code> statt eines langen Namens — das ist eine weitverbreitete Abkürzung für „Index“ bei reinen Zahlenschleifen, kein Widerspruch zur Regel von eben.',
        'Das Summen-Muster (Startwert anlegen, in der Schleife aufaddieren) begegnet dir ständig wieder.',
      ],
    },
    spickzettel: { was: 'Alle Elemente durchgehen', wie: 'for x in liste:\\n    print(x)' },
    uebung: {
      typ: 'python',
      aufgabe: 'Gib mit einer <code>for</code>-Schleife jede Zahl aus der Liste <strong>verdoppelt</strong> aus — also untereinander <code>4</code>, <code>10</code>, <code>14</code>.',
      start: 'zahlen = [2, 5, 7]\n\n',
      pruefStdout: '4\n10\n14',
      pruefTest: `_p = _quelltext
assert 'for' in _p, "Nutze eine for-Schleife."`,
      tipps: [
        'Der Aufbau ist <code>for zahl in zahlen:</code> mit Doppelpunkt.',
        'In der eingerückten Zeile gibst du das Doppelte aus, nicht die Zahl selbst.',
        '<code>for zahl in zahlen:</code> und darunter eingerückt <code>print(zahl * 2)</code>',
      ],
      loesung: 'zahlen = [2, 5, 7]\n\nfor zahl in zahlen:\n    print(zahl * 2)',
    },
  },

  {
    id: 'prog-11',
    titel: 'while, break und continue',
    minuten: 5,
    einleitung: `
      <p>Eine <code>while</code>-Schleife läuft, <strong>solange</strong> eine Bedingung wahr ist. Nimm sie, wenn du vorher nicht weißt, wie viele Durchgänge es werden — bei einer bekannten Liste ist <code>for</code> die bessere Wahl.</p>
      <p>Wichtig: In der Schleife muss sich etwas ändern, das die Bedingung irgendwann <code>False</code> werden lässt. Sonst läuft sie ewig.</p>
      <p>Zwei Notausgänge gibt es in beiden Schleifentypen:</p>
      <ul>
        <li><code>break</code> — Schleife sofort ganz verlassen</li>
        <li><code>continue</code> — diesen Durchgang überspringen, mit dem nächsten weitermachen</li>
      </ul>`,
    beispiel: {
      titel: 'Countdown, break und continue',
      code: `countdown = 3
while countdown > 0:
    print(countdown)
    countdown -= 1     # ohne diese Zeile: Endlosschleife!
print("Los!")

# break: beim ersten Treffer aussteigen
for zahl in [3, 8, 12, 5]:
    if zahl > 10:
        print(f"Gefunden: {zahl}")
        break

# continue: bestimmte Faelle ueberspringen
for zahl in [1, 2, 3, 4, 5, 6]:
    if zahl % 2 != 0:
        continue        # ungerade -> ueberspringen
    print(zahl)`,
      erklaerung: [
        '<code>countdown -= 1</code> ist der Ausstieg aus der <code>while</code>-Schleife — fehlt sie, hängt das Programm.',
        '<code>break</code> ist ideal für „suche das erste Element, das …“.',
        '<code>zahl % 2 != 0</code> heißt „Rest bei Division durch 2 ist nicht 0“, also ungerade.',
      ],
      hinweis: 'Hängt dein Programm hier im Browser, hilft ein Neuladen der Seite. Im Terminal brichst du mit Strg+C ab.',
    },
    spickzettel: { was: 'Solange-Schleife', wie: 'while bedingung:\\n    ...  · break · continue' },
    uebung: {
      typ: 'python',
      aufgabe: 'Gib mit einer <code>while</code>-Schleife die Zahlen <code>1</code> bis <code>5</code> untereinander aus.',
      start: 'zaehler = 1\n\n',
      pruefStdout: '1\n2\n3\n4\n5',
      pruefTest: `_p = _quelltext
assert 'while' in _p, "Nutze hier eine while-Schleife."`,
      tipps: [
        'Die Bedingung lautet: solange der Zähler kleiner oder gleich 5 ist.',
        'Vergiss nicht, den Zähler in der Schleife zu erhöhen — sonst läuft sie ewig.',
        '<code>while zaehler &lt;= 5:</code>, darunter <code>print(zaehler)</code> und <code>zaehler += 1</code>',
      ],
      loesung: 'zaehler = 1\n\nwhile zaehler <= 5:\n    print(zaehler)\n    zaehler += 1',
    },
  },

  {
    id: 'prog-12',
    titel: 'Funktionen: eigenen Code wiederverwenden',
    minuten: 6,
    einleitung: `
      <p>Eine <strong>Funktion</strong> ist ein Stück Code, dem du einen Namen gibst und das du beliebig oft aufrufen kannst. Du kennst schon fertige (<code>print()</code>, <code>len()</code>) — jetzt schreibst du eigene.</p>
      <p>Drei Bestandteile:</p>
      <ul>
        <li><code>def name(...)</code> — Definition, mit Doppelpunkt und eingerücktem Körper</li>
        <li><strong>Parameter</strong> in den Klammern — die Werte, die von außen hereinkommen</li>
        <li><code>return</code> — das Ergebnis, das zurückgegeben wird</li>
      </ul>
      <p>Der entscheidende Unterschied: <strong><code>print()</code> zeigt etwas an, <code>return</code> gibt etwas zurück.</strong> Nur mit <code>return</code> kannst du weiterrechnen. Eine Funktion ohne <code>return</code> liefert <code>None</code>.</p>`,
    beispiel: {
      titel: 'Definieren und aufrufen',
      code: `def begruesse(name):
    return f"Hallo, {name}!"

# Aufrufen - erst hier passiert wirklich etwas
print(begruesse("Michael"))
print(begruesse("Anna"))

# Mit mehreren Parametern
def berechne_gesamt(preis, menge):
    return preis * menge

summe = berechne_gesamt(4.5, 3)
print(summe)

# Nach return ist Schluss - die Zeile danach laeuft nie
def test():
    return 1
    print("wird nie ausgefuehrt")`,
      erklaerung: [
        'Die Definition allein tut nichts — erst der Aufruf <code>begruesse("Michael")</code> führt sie aus.',
        'Weil <code>berechne_gesamt</code> etwas <em>zurückgibt</em>, kannst du das Ergebnis speichern und weiterverwenden.',
        'Mit <code>print()</code> statt <code>return</code> wäre <code>summe</code> hier <code>None</code> — ein Klassiker beim Fehlersuchen.',
      ],
    },
    spickzettel: { was: 'Eigene Funktion', wie: 'def name(param):\\n    return wert' },
    uebung: {
      typ: 'python',
      aufgabe: 'Schreibe eine Funktion <code>verdopple(zahl)</code>, die das Doppelte <strong>zurückgibt</strong> (nicht ausgibt). Ruf sie danach mit <code>21</code> auf und gib das Ergebnis aus.',
      start: 'def verdopple(zahl):\n    \n',
      pruefStdout: '42',
      pruefTest: `assert callable(verdopple), "verdopple sollte eine Funktion sein."
assert verdopple(5) == 10, "verdopple(5) sollte 10 zurueckgeben."
assert verdopple(0) == 0, "verdopple(0) sollte 0 zurueckgeben."`,
      tipps: [
        'Im Funktionskörper brauchst du <code>return</code>, nicht <code>print</code>.',
        'Zurückgeben sollst du <code>zahl * 2</code>.',
        '<code>def verdopple(zahl):</code> → <code>    return zahl * 2</code>, danach <code>print(verdopple(21))</code>',
      ],
      loesung: 'def verdopple(zahl):\n    return zahl * 2\n\nprint(verdopple(21))',
    },
  },

  {
    id: 'prog-13',
    titel: 'Standardwerte & mehrere Rückgaben',
    minuten: 5,
    einleitung: `
      <p>Zwei Erweiterungen, die Funktionen deutlich angenehmer machen.</p>
      <p><strong>Standardwerte:</strong> Schreibst du <code>def gruss(name, anrede="Hallo")</code>, ist <code>anrede</code> optional. Wird beim Aufruf nichts übergeben, gilt der Standard. Parameter mit Standardwert müssen immer <em>hinten</em> stehen.</p>
      <p><strong>Mehrere Rückgabewerte:</strong> <code>return a, b</code> gibt beides zurück. Beim Aufruf kannst du es direkt auf zwei Variablen verteilen: <code>x, y = funktion()</code>.</p>`,
    beispiel: {
      titel: 'Optional und mehrfach',
      code: `def gruss(name, anrede="Hallo"):
    return f"{anrede}, {name}!"

print(gruss("Michael"))              # Standard wird benutzt
print(gruss("Anna", "Guten Morgen")) # Standard wird ueberschrieben

# Auch per Name aufrufbar - sehr lesbar
print(gruss(name="Tim", anrede="Hi"))

def min_max(zahlen):
    return min(zahlen), max(zahlen)

kleinster, groesster = min_max([4, 9, 2, 7])
print(kleinster, groesster)`,
      erklaerung: [
        'Der Standardwert steht in der Definition, nicht im Aufruf.',
        'Beim Aufruf mit Namen (<code>anrede="Hi"</code>) ist die Reihenfolge egal — hilfreich bei vielen Parametern.',
        '<code>min_max</code> liefert eigentlich ein Tupel; das Verteilen auf zwei Variablen nennt man „Entpacken“.',
        '<code>print(kleinster, groesster)</code> gibt zwei Werte auf einmal aus — <code>print()</code> akzeptiert mehrere, durch Komma getrennte Werte und setzt beim Ausgeben automatisch ein Leerzeichen dazwischen. Deshalb steht hier <code>2 9</code> und nicht <code>29</code>.',
      ],
    },
    spickzettel: { was: 'Optionaler Parameter', wie: 'def f(a, b=10): ...' },
    uebung: {
      typ: 'python',
      aufgabe: 'Erweitere <code>preis_mit_steuer</code> um einen optionalen Parameter <code>satz</code> mit Standardwert <code>0.19</code>. Die Funktion soll <code>preis * (1 + satz)</code> zurückgeben. Der Aufruf unten muss <code>119.0</code> ergeben.',
      start: 'def preis_mit_steuer(preis):\n    return preis\n\nprint(preis_mit_steuer(100))\n',
      pruefStdout: '119.0',
      pruefTest: `assert abs(preis_mit_steuer(100) - 119.0) < 0.001, "Ohne zweites Argument sollten 119.0 herauskommen."
assert abs(preis_mit_steuer(100, 0.07) - 107.0) < 0.001, "Mit satz=0.07 sollten 107.0 herauskommen."`,
      tipps: [
        'Der zweite Parameter bekommt seinen Standardwert direkt in der Klammer der Definition.',
        'Die Zeile beginnt mit <code>def preis_mit_steuer(preis, satz=...)</code>.',
        '<code>def preis_mit_steuer(preis, satz=0.19):</code> → <code>    return preis * (1 + satz)</code>',
      ],
      loesung: 'def preis_mit_steuer(preis, satz=0.19):\n    return preis * (1 + satz)\n\nprint(preis_mit_steuer(100))',
    },
  },

  {
    id: 'prog-14',
    titel: 'Fehler lesen und Fehler finden',
    minuten: 6,
    einleitung: `
      <p>Fehlermeldungen sind keine Strafe, sondern die beste Hilfe, die du bekommst. Python sagt dir ziemlich genau, <em>was</em> los ist und <em>wo</em>. Lies eine Meldung immer <strong>von unten nach oben</strong>: die letzte Zeile ist die Diagnose.</p>
      <p>Die fünf, die dir am häufigsten begegnen:</p>
      <ul>
        <li><code>SyntaxError</code> — Tippfehler im Aufbau, meist eine fehlende Klammer oder ein fehlender Doppelpunkt. Schau auch die Zeile <em>darüber</em> an.</li>
        <li><code>NameError</code> — ein Name existiert nicht: vertippt oder noch nicht angelegt.</li>
        <li><code>TypeError</code> — falsche Typen kombiniert, klassisch Text + Zahl.</li>
        <li><code>IndexError</code> — Position gibt es in der Liste nicht (Zählung ab 0!).</li>
        <li><code>IndentationError</code> — Einrückung fehlt oder passt nicht zusammen.</li>
      </ul>
      <p>Und wenn kein Fehler kommt, aber trotzdem Unsinn herauskommt: <code>print()</code> an mehrere Stellen setzen und schauen, wo die Werte kippen. Unspektakulär, aber es funktioniert.</p>`,
    beispiel: {
      titel: 'Ein TypeError und seine Lösung',
      code: `alter = 34

# Das hier bricht ab:
# print("Ich bin " + alter)
# TypeError: can only concatenate str (not "int") to str

# Loesung 1: umwandeln
print("Ich bin " + str(alter))

# Loesung 2 (schoener): f-String
print(f"Ich bin {alter}")

# Loesung 3: print mit Komma
print("Ich bin", alter)`,
      erklaerung: [
        'Die Meldung sagt wörtlich: An einen Text lässt sich nur Text anhängen, kein <code>int</code>.',
        'Der f-String ist meistens der beste Weg — er wandelt automatisch um.',
        'Kommentiere zum Ausprobieren die kaputte Zeile ein (<code>#</code> entfernen) und schau dir die echte Meldung an.',
      ],
      hinweis: 'Fehlermeldungen bekommst du hier im Kurs immer zweispaltig: links das Original, rechts auf Deutsch erklärt.',
    },
    spickzettel: { was: 'Fehler lesen', wie: 'Letzte Zeile zuerst — sie nennt Typ und Ursache' },
    uebung: {
      typ: 'python',
      aufgabe: 'Der folgende Code hat <strong>zwei</strong> Fehler: ein Text wird mit einer Zahl verkettet, und die Einrückung fehlt. Repariere beides, sodass <code>Michael ist 34</code> ausgegeben wird.',
      start: 'name = "Michael"\nalter = 34\n\nif alter > 18:\nprint(name + " ist " + alter)\n',
      pruefStdout: 'Michael ist 34',
      tipps: [
        'Nach einem <code>if …:</code> muss die nächste Zeile eingerückt sein — 4 Leerzeichen.',
        'Für das Zusammensetzen von Text und Zahl ist ein f-String der einfachste Weg.',
        'Eingerückt und als f-String: <code>    print(f"{name} ist {alter}")</code>',
      ],
      loesung: 'name = "Michael"\nalter = 34\n\nif alter > 18:\n    print(f"{name} ist {alter}")',
    },
  },

  {
    id: 'prog-15',
    titel: 'Module: fertigen Code mitbenutzen',
    minuten: 5,
    einleitung: `
      <p>Vieles musst du gar nicht selbst schreiben. Python bringt eine große <strong>Standardbibliothek</strong> mit — fertige Module, die du mit <code>import</code> hereinholst.</p>
      <p>Drei Wege gibt es:</p>
      <ul>
        <li><code>import math</code> → Zugriff über <code>math.sqrt(16)</code></li>
        <li><code>from math import sqrt</code> → direkt <code>sqrt(16)</code></li>
        <li><code>import numpy as np</code> → Kurzname, üblich bei großen Paketen</li>
      </ul>
      <p>Was nicht mitgeliefert wird — <code>pandas</code>, <code>requests</code> und alles andere von außen — installierst du im Terminal mit <code>pip install paketname</code>. Danach funktioniert <code>import</code> genauso.</p>`,
    beispiel: {
      titel: 'Drei nützliche Module',
      code: `import math
import random
from datetime import date

print(math.sqrt(16))      # 4.0
print(math.pi)            # 3.14159...
print(round(math.pi, 2))  # 3.14

print(random.randint(1, 6))          # Wuerfel
print(random.choice(["a", "b", "c"]))

heute = date.today()
print(heute.year)`,
      erklaerung: [
        '<code>import</code>-Zeilen gehören ganz nach oben in die Datei — so macht man das überall.',
        '<code>round(wert, 2)</code> rundet auf zwei Nachkommastellen und braucht gar keinen Import.',
        '<code>random</code> liefert bei jedem Lauf ein anderes Ergebnis — führ das Beispiel ruhig mehrfach aus.',
      ],
      hinweis: 'Nenne deine eigene Datei nie "math.py" oder "random.py" — Python würde dann deine Datei importieren statt des Moduls.',
    },
    spickzettel: { was: 'Modul einbinden', wie: 'import math · from math import sqrt' },
    uebung: {
      typ: 'python',
      aufgabe: 'Importiere <code>math</code> und gib die Quadratwurzel von <code>144</code> aus (Ergebnis: <code>12.0</code>).',
      start: '',
      pruefStdout: '12.0',
      pruefTest: `_p = _quelltext
assert 'import' in _p, "Du musst das Modul zuerst importieren."`,
      tipps: [
        'Erste Zeile: das Modul importieren.',
        'Die Funktion für die Quadratwurzel heißt <code>sqrt</code> (von „square root“).',
        '<code>import math</code> und darunter <code>print(math.sqrt(144))</code>',
      ],
      loesung: 'import math\n\nprint(math.sqrt(144))',
    },
  },
];
