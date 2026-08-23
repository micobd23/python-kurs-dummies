/* ============================================================
   Kapitel 3 — Python Daten Grundlagen
   Erst mit Bordmitteln arbeiten (damit du verstehst, was passiert),
   danach zwei Lektionen echtes pandas.
   ============================================================ */

export const DATEN = [
  {
    id: 'daten-1',
    titel: 'Dictionaries: Werte mit Namen statt Nummer',
    minuten: 5,
    einleitung: `
      <p>Bei einer Liste holst du Werte über die Position: <code>liste[0]</code>. Bei einem <strong>Dictionary</strong> holst du sie über einen <strong>Schlüssel</strong>: <code>person["name"]</code>. Viel lesbarer, sobald ein Wert eine Bedeutung hat.</p>
      <p>Geschweifte Klammern, und jedes Paar ist <code>"schluessel": wert</code>. Ein Dictionary ist die natürliche Form für „ein Ding mit mehreren Eigenschaften“ — ein Nutzer, ein Produkt, eine Messung.</p>
      <p>Wichtig: <code>person["email"]</code> bricht mit einem <code>KeyError</code> ab, wenn es den Schlüssel nicht gibt. <code>person.get("email")</code> gibt stattdessen <code>None</code> zurück — oder einen Standardwert, den du angibst.</p>
      <p>Achtung, Verwechslungsgefahr: Bei einem Funktionsaufruf wie <code>gruss(name="Tim")</code> stand ein <strong>Gleichheitszeichen</strong>. Bei einem Dictionary steht zwischen Schlüssel und Wert ein <strong>Doppelpunkt</strong>: <code>{"name": "Tim"}</code>. Sieht ähnlich aus, ist aber zweierlei — Doppelpunkt beim Anlegen eines Dictionary-Eintrags, Gleichheitszeichen beim Benennen eines Funktionsarguments.</p>`,
    beispiel: {
      titel: 'Anlegen, lesen, ergänzen',
      code: `person = {
    "name": "Michael",
    "alter": 34,
    "stadt": "Koeln"
}

print(person["name"])
print(person.get("email", "nicht angegeben"))

# Ergaenzen und aendern
person["email"] = "michael@example.com"
person["alter"] = 35

# Alle Paare durchgehen
for schluessel, wert in person.items():
    print(f"{schluessel}: {wert}")`,
      erklaerung: [
        '<code>person["email"] = ...</code> legt den Schlüssel an, wenn es ihn noch nicht gibt, und überschreibt ihn sonst.',
        '<code>.items()</code> liefert pro Durchgang beides — Schlüssel und Wert.',
        '<code>.keys()</code> gibt nur die Schlüssel, <code>.values()</code> nur die Werte.',
      ],
    },
    spickzettel: { was: 'Dictionary', wie: 'd = {"a": 1} · d["a"] · d.get("b", 0)' },
    uebung: {
      typ: 'python',
      aufgabe: 'Ergänze das Dictionary um den Schlüssel <code>"preis"</code> mit dem Wert <code>4.5</code> und gib danach den Preis aus.',
      start: 'artikel = {"name": "Kaffee", "menge": 3}\n\n',
      pruefStdout: '4.5',
      pruefTest: `assert artikel.get("preis") == 4.5, "Der Schluessel 'preis' sollte den Wert 4.5 haben."
assert artikel.get("name") == "Kaffee", "Die vorhandenen Schluessel sollten erhalten bleiben."`,
      tipps: [
        'Einen neuen Schlüssel legst du an, indem du ihm einfach etwas zuweist.',
        'Der Schlüssel steht in eckigen Klammern und in Anführungszeichen.',
        '<code>artikel["preis"] = 4.5</code> und dann <code>print(artikel["preis"])</code>',
      ],
      loesung: 'artikel = {"name": "Kaffee", "menge": 3}\n\nartikel["preis"] = 4.5\nprint(artikel["preis"])',
    },
  },

  {
    id: 'daten-2',
    titel: 'Verschachtelte Daten: Listen von Dictionaries',
    minuten: 5,
    einleitung: `
      <p>Jetzt kommt die Struktur, in der dir echte Daten praktisch immer begegnen: eine <strong>Liste von Dictionaries</strong>. Jedes Dictionary ist ein Datensatz, die Liste hält alle zusammen.</p>
      <p>Genau so sieht auch fast jede Antwort einer Web-API aus. Wenn du das hier beherrschst, kannst du mit den meisten realen Daten arbeiten.</p>
      <p>Der Zugriff wird von außen nach innen gelesen: <code>verkaeufe[0]["artikel"]</code> heißt „nimm den ersten Datensatz, davon das Feld artikel“.</p>`,
    beispiel: {
      titel: 'Datensätze durchgehen',
      code: `verkaeufe = [
    {"artikel": "Kaffee", "menge": 3, "preis": 4.5},
    {"artikel": "Milch",  "menge": 2, "preis": 1.2},
    {"artikel": "Brot",   "menge": 1, "preis": 2.8},
]

# Ein einzelnes Feld
print(verkaeufe[0]["artikel"])

# Alle durchgehen
for v in verkaeufe:
    zeilensumme = v["menge"] * v["preis"]
    print(f"{v['artikel']}: {zeilensumme:.2f} Euro")`,
      erklaerung: [
        'In einem f-String mit doppelten Anführungszeichen nimmst du innen einfache: <code>{v[\'artikel\']}</code>.',
        '<code>{wert:.2f}</code> formatiert auf zwei Nachkommastellen — sehr praktisch bei Preisen.',
        'Die Schleifenvariable <code>v</code> ist in jedem Durchgang ein komplettes Dictionary.',
      ],
    },
    spickzettel: { was: 'Zugriff verschachtelt', wie: 'daten[0]["feld"]' },
    uebung: {
      typ: 'python',
      aufgabe: 'Gib den Namen des Artikels aus, der die <strong>größte Menge</strong> hat. Erwartet: <code>Kaffee</code>.',
      start: `verkaeufe = [
    {"artikel": "Kaffee", "menge": 3},
    {"artikel": "Milch",  "menge": 2},
    {"artikel": "Brot",   "menge": 1},
]

`,
      pruefStdout: 'Kaffee',
      tipps: [
        'Merk dir während der Schleife den bisher größten Wert — und den zugehörigen Namen.',
        'Starte mit dem ersten Datensatz als „bisher bester“ und vergleiche dann alle weiteren.',
        'Zum Beispiel: <code>bester = verkaeufe[0]</code>, dann in der Schleife <code>if v["menge"] &gt; bester["menge"]: bester = v</code>, am Ende <code>print(bester["artikel"])</code>',
      ],
      loesung: `verkaeufe = [
    {"artikel": "Kaffee", "menge": 3},
    {"artikel": "Milch",  "menge": 2},
    {"artikel": "Brot",   "menge": 1},
]

bester = verkaeufe[0]
for v in verkaeufe:
    if v["menge"] > bester["menge"]:
        bester = v

print(bester["artikel"])`,
    },
  },

  {
    id: 'daten-3',
    titel: 'Tupel und Sets: wann was?',
    minuten: 4,
    einleitung: `
      <p>Neben Liste und Dictionary gibt es noch zwei Sammlungen, die du kennen solltest:</p>
      <p><strong>Tupel</strong> <code>(a, b)</code> — wie eine Liste, aber <em>unveränderlich</em>. Nimm es für Dinge, die zusammengehören und sich nicht ändern: Koordinaten, ein Rückgabepaar aus einer Funktion. Dass es unveränderlich ist, ist ein Vorteil: niemand kann es aus Versehen verändern.</p>
      <p><strong>Set</strong> <code>{a, b}</code> — eine Menge <em>ohne Duplikate</em> und ohne feste Reihenfolge. Der schnellste Weg, Doppelte loszuwerden oder zu prüfen, ob etwas enthalten ist.</p>
      <p>Zwei Stolpersteine, die hier zum ersten Mal zusammentreffen:</p>
      <ul>
        <li>Geschweifte Klammern <code>{}</code> bedeuten je nach Zusammenhang etwas anderes: bei einem Dictionary <code>{"a": 1}</code> Schlüssel-Wert-Paare, bei einem Set <code>{1, 2}</code> nur einzelne Werte, und in einem f-String <code>f"{name}"</code> „hier kommt eine Variable rein“. Python entscheidet anhand des Inhalts, was gemeint ist.</li>
        <li><code>in</code> hast du schon bei <code>for x in liste:</code> gesehen — dort heißt es „geh alle Elemente durch“. Bei <code>"tim" in eindeutig</code> ist es eine <strong>Frage</strong>: „ist das enthalten?“, Antwort <code>True</code> oder <code>False</code>. Gleiches Wort, zwei verschiedene Aufgaben, die sich am Zusammenhang unterscheiden lassen.</li>
      </ul>`,
    beispiel: {
      titel: 'Beide im Einsatz',
      code: `# Tupel - unveraenderlich
punkt = (3, 7)
x, y = punkt
print(x, y)
# punkt[0] = 5   ->  TypeError

# Set - keine Duplikate
besucher = ["anna", "tim", "anna", "lea", "tim"]
eindeutig = set(besucher)
print(eindeutig)
print(len(eindeutig))     # 3

# Zurueck in eine Liste, sortiert
print(sorted(eindeutig))

# Enthalten-Pruefung
print("tim" in eindeutig)`,
      erklaerung: [
        '<code>set(liste)</code> ist die Ein-Zeilen-Antwort auf „mach die Duplikate weg“.',
        'Ein Set hat keine Reihenfolge — mit <code>sorted()</code> bekommst du eine sortierte Liste zurück.',
        '<code>in</code> funktioniert bei allen Sammlungen, bei Sets ist es besonders schnell.',
      ],
    },
    spickzettel: { was: 'Duplikate entfernen', wie: 'sorted(set(liste))' },
    uebung: {
      typ: 'python',
      aufgabe: 'Gib aus, wie viele <strong>verschiedene</strong> Städte in der Liste vorkommen (Ergebnis: <code>3</code>).',
      start: 'staedte = ["Koeln", "Berlin", "Koeln", "Hamburg", "Berlin"]\n\n',
      pruefStdout: '3',
      tipps: [
        'Zuerst die Duplikate entfernen, dann zählen.',
        'Für „entfernen“ gibt es eine Umwandlung, für „zählen“ eine Funktion, die du schon kennst.',
        '<code>print(len(set(staedte)))</code>',
      ],
      loesung: 'staedte = ["Koeln", "Berlin", "Koeln", "Hamburg", "Berlin"]\n\nprint(len(set(staedte)))',
    },
  },

  {
    id: 'daten-4',
    titel: 'List Comprehensions: Schleife in einer Zeile',
    minuten: 5,
    einleitung: `
      <p>Das Muster „neue Liste aus einer bestehenden bauen“ kommt so oft vor, dass Python eine Kurzform dafür hat — die <strong>List Comprehension</strong>.</p>
      <p>Statt vier Zeilen mit leerer Liste und <code>.append()</code> schreibst du eine:</p>
      <p><code>[ausdruck for element in sammlung]</code></p>
      <p>Gelesen wird sie von rechts nach links: erst <code>for …</code> (woher kommen die Werte), dann was vorne damit passiert. Das wirkt anfangs ungewohnt, ist aber überall in echtem Python-Code zu finden.</p>`,
    beispiel: {
      titel: 'Lang und kurz im Vergleich',
      code: `preise = [10, 20, 30]

# Der lange Weg
mit_steuer = []
for p in preise:
    mit_steuer.append(p * 1.19)
print(mit_steuer)

# Dasselbe als Comprehension
mit_steuer = [p * 1.19 for p in preise]
print(mit_steuer)

# Funktioniert mit allem
namen = ["anna", "tim", "lea"]
gross = [n.upper() for n in namen]
print(gross)

laengen = [len(n) for n in namen]
print(laengen)`,
      erklaerung: [
        'Beide Varianten machen exakt dasselbe — die zweite ist nur kürzer.',
        'Die Original-Liste bleibt unverändert, es entsteht eine neue.',
        'Faustregel: passt es bequem in eine Zeile, nimm die Comprehension. Sonst lieber die normale Schleife.',
      ],
    },
    spickzettel: { was: 'Liste umformen', wie: '[x * 2 for x in liste]' },
    uebung: {
      typ: 'python',
      aufgabe: 'Baue mit einer List Comprehension die Liste <code>quadrate</code> mit den Quadratzahlen und gib sie aus. Erwartet: <code>[1, 4, 9, 16]</code>',
      start: 'zahlen = [1, 2, 3, 4]\n\nquadrate = \n',
      pruefStdout: '[1, 4, 9, 16]',
      pruefTest: `assert quadrate == [1, 4, 9, 16], "quadrate sollte [1, 4, 9, 16] sein."
_p = _quelltext
assert 'for' in _p and '[' in _p, "Nutze hier eine List Comprehension."`,
      tipps: [
        'Der Aufbau ist <code>[etwas for x in zahlen]</code>.',
        'Quadrieren geht mit <code>** 2</code> oder <code>x * x</code>.',
        '<code>quadrate = [z ** 2 for z in zahlen]</code>',
      ],
      loesung: 'zahlen = [1, 2, 3, 4]\n\nquadrate = [z ** 2 for z in zahlen]\nprint(quadrate)',
    },
  },

  {
    id: 'daten-5',
    titel: 'Filtern: nur das behalten, was passt',
    minuten: 5,
    einleitung: `
      <p>An eine Comprehension darfst du hinten ein <code>if</code> anhängen. Dann landen nur die Elemente in der neuen Liste, für die die Bedingung stimmt:</p>
      <p><code>[x for x in liste if bedingung]</code></p>
      <p>Das ist der Standardweg zum Filtern — bei einfachen Listen genauso wie bei Listen von Dictionaries. Und du kannst beides kombinieren: vorne umformen, hinten filtern.</p>`,
    beispiel: {
      titel: 'Filtern, auch verschachtelt',
      code: `zahlen = [4, 11, 7, 20, 3]

gross = [z for z in zahlen if z > 5]
print(gross)

gerade = [z for z in zahlen if z % 2 == 0]
print(gerade)

# Umformen UND filtern
verdoppelt_gross = [z * 2 for z in zahlen if z > 5]
print(verdoppelt_gross)

# Auf Datensaetzen
verkaeufe = [
    {"artikel": "Kaffee", "preis": 4.5},
    {"artikel": "Milch",  "preis": 1.2},
    {"artikel": "Brot",   "preis": 2.8},
]
teuer = [v["artikel"] for v in verkaeufe if v["preis"] > 2]
print(teuer)`,
      erklaerung: [
        'Das <code>if</code> steht immer <strong>hinter</strong> dem <code>for</code>-Teil.',
        'Vorne bestimmst du, <em>was</em> in der neuen Liste landet — hier nur der Artikelname, nicht der ganze Datensatz.',
        'Erst filtern, dann weiterverarbeiten: so bleiben Datenmengen klein und der Code lesbar.',
      ],
    },
    spickzettel: { was: 'Filtern', wie: '[x for x in liste if x > 5]' },
    uebung: {
      typ: 'python',
      aufgabe: 'Baue eine Liste <code>bestanden</code> mit allen Namen, die <code>50</code> Punkte oder mehr haben, und gib sie aus. Erwartet: <code>[\'Anna\', \'Lea\']</code>',
      start: `ergebnisse = [
    {"name": "Anna", "punkte": 88},
    {"name": "Tim",  "punkte": 41},
    {"name": "Lea",  "punkte": 67},
]

bestanden = 
`,
      pruefTest: `assert bestanden == ["Anna", "Lea"], "bestanden sollte ['Anna', 'Lea'] sein."`,
      pruefStdout: "['Anna', 'Lea']",
      tipps: [
        'Du willst nur den Namen in der neuen Liste — nicht das ganze Dictionary.',
        'Vorne <code>e["name"]</code>, hinten die Bedingung auf <code>e["punkte"]</code>.',
        '<code>bestanden = [e["name"] for e in ergebnisse if e["punkte"] &gt;= 50]</code>',
      ],
      loesung: `ergebnisse = [
    {"name": "Anna", "punkte": 88},
    {"name": "Tim",  "punkte": 41},
    {"name": "Lea",  "punkte": 67},
]

bestanden = [e["name"] for e in ergebnisse if e["punkte"] >= 50]
print(bestanden)`,
    },
  },

  {
    id: 'daten-6',
    titel: 'Sortieren mit key und lambda',
    minuten: 5,
    einleitung: `
      <p><code>sorted(liste)</code> sortiert aufsteigend, <code>reverse=True</code> dreht um. So weit, so einfach.</p>
      <p>Spannend wird es bei Datensätzen: Wonach soll ein Dictionary sortiert werden? Das sagst du mit <code>key=</code> — einer kleinen Funktion, die pro Element den Wert liefert, nach dem sortiert wird.</p>
      <p>Dafür nutzt man meist ein <strong>lambda</strong>: eine namenlose Mini-Funktion. <code>lambda v: v["preis"]</code> heißt schlicht „nimm von jedem Element das Feld preis“.</p>`,
    beispiel: {
      titel: 'Einfach und nach Feld',
      code: `zahlen = [5, 2, 9, 1]
print(sorted(zahlen))
print(sorted(zahlen, reverse=True))

verkaeufe = [
    {"artikel": "Kaffee", "preis": 4.5},
    {"artikel": "Milch",  "preis": 1.2},
    {"artikel": "Brot",   "preis": 2.8},
]

nach_preis = sorted(verkaeufe, key=lambda v: v["preis"])
for v in nach_preis:
    print(v["artikel"], v["preis"])

# Teuerstes Element direkt
teuerstes = max(verkaeufe, key=lambda v: v["preis"])
print(teuerstes["artikel"])`,
      erklaerung: [
        '<code>sorted()</code> gibt eine <em>neue</em> Liste zurück; <code>liste.sort()</code> würde die vorhandene ändern.',
        'Das <code>key=</code>-Prinzip funktioniert genauso bei <code>min()</code> und <code>max()</code>.',
        'Ein <code>lambda</code> ist nur eine Kurzform — <code>def preis_von(v): return v["preis"]</code> täte dasselbe.',
      ],
    },
    spickzettel: { was: 'Nach Feld sortieren', wie: 'sorted(daten, key=lambda d: d["preis"])' },
    uebung: {
      typ: 'python',
      aufgabe: 'Sortiere die Ergebnisse nach <code>punkte</code> <strong>absteigend</strong> und gib den Namen des Besten aus. Erwartet: <code>Anna</code>',
      start: `ergebnisse = [
    {"name": "Tim",  "punkte": 41},
    {"name": "Anna", "punkte": 88},
    {"name": "Lea",  "punkte": 67},
]

`,
      pruefStdout: 'Anna',
      tipps: [
        'Du brauchst <code>sorted()</code> mit <code>key=</code> und <code>reverse=True</code>.',
        'Nach dem Sortieren steht der Beste an Position <code>[0]</code>.',
        '<code>sortiert = sorted(ergebnisse, key=lambda e: e["punkte"], reverse=True)</code>, dann <code>print(sortiert[0]["name"])</code>',
      ],
      loesung: `ergebnisse = [
    {"name": "Tim",  "punkte": 41},
    {"name": "Anna", "punkte": 88},
    {"name": "Lea",  "punkte": 67},
]

sortiert = sorted(ergebnisse, key=lambda e: e["punkte"], reverse=True)
print(sortiert[0]["name"])`,
    },
  },

  {
    id: 'daten-7',
    titel: 'Auswerten: Summe, Schnitt, Extremwerte',
    minuten: 4,
    einleitung: `
      <p>Für die Standardauswertungen bringt Python fertige Funktionen mit — du musst dafür keine Schleife schreiben:</p>
      <ul>
        <li><code>sum(liste)</code> — Summe</li>
        <li><code>len(liste)</code> — Anzahl</li>
        <li><code>min()</code> / <code>max()</code> — kleinster / größter Wert</li>
        <li><code>round(wert, 2)</code> — runden</li>
      </ul>
      <p>Einen Durchschnitt gibt es nicht als eigene Funktion, aber er ist ja nur <code>sum(x) / len(x)</code>. Aufpassen: Bei einer leeren Liste teilst du durch 0 — das gibt einen <code>ZeroDivisionError</code>.</p>`,
    beispiel: {
      titel: 'Auswertung einer Verkaufsliste',
      code: `preise = [4.5, 1.2, 2.8, 9.9]

print(sum(preise))
print(len(preise))
print(round(sum(preise) / len(preise), 2))
print(min(preise), max(preise))

# Auf Datensaetzen: erst die Zahlen herausziehen
verkaeufe = [
    {"artikel": "Kaffee", "menge": 3, "preis": 4.5},
    {"artikel": "Milch",  "menge": 2, "preis": 1.2},
]
umsatz = sum(v["menge"] * v["preis"] for v in verkaeufe)
print(round(umsatz, 2))`,
      erklaerung: [
        'In <code>sum(...)</code> darf direkt eine Comprehension stehen — die eckigen Klammern kann man sich sparen.',
        '<code>round(x, 2)</code> ist bei Geldbeträgen fast immer nötig, sonst siehst du <code>16.499999</code>.',
        'Prüfe bei echten Daten vorher <code>if len(liste) &gt; 0</code>, bevor du teilst.',
      ],
    },
    spickzettel: { was: 'Durchschnitt', wie: 'round(sum(x) / len(x), 2)' },
    uebung: {
      typ: 'python',
      aufgabe: 'Berechne den <strong>Gesamtumsatz</strong> (Menge × Preis über alle Zeilen), runde auf 2 Stellen und gib ihn aus. Erwartet: <code>18.7</code>',
      start: `verkaeufe = [
    {"artikel": "Kaffee", "menge": 3, "preis": 4.5},
    {"artikel": "Milch",  "menge": 2, "preis": 1.2},
    {"artikel": "Brot",   "menge": 1, "preis": 2.8},
]

`,
      pruefStdout: '18.7',
      tipps: [
        'Pro Zeile ist der Umsatz <code>menge * preis</code> — die Einzelwerte musst du aufaddieren.',
        'Das geht mit einer Schleife oder direkt in <code>sum(...)</code>.',
        '<code>umsatz = sum(v["menge"] * v["preis"] for v in verkaeufe)</code>, dann <code>print(round(umsatz, 2))</code>',
      ],
      loesung: `verkaeufe = [
    {"artikel": "Kaffee", "menge": 3, "preis": 4.5},
    {"artikel": "Milch",  "menge": 2, "preis": 1.2},
    {"artikel": "Brot",   "menge": 1, "preis": 2.8},
]

umsatz = sum(v["menge"] * v["preis"] for v in verkaeufe)
print(round(umsatz, 2))`,
    },
  },

  {
    id: 'daten-8',
    titel: 'Gruppieren: Daten zusammenfassen',
    minuten: 5,
    einleitung: `
      <p>„Umsatz pro Kategorie“, „Anzahl pro Stadt“ — <strong>Gruppieren</strong> ist die häufigste Auswertung überhaupt. Mit Bordmitteln baust du dafür ein Dictionary auf: Schlüssel ist die Gruppe, Wert die Summe oder Anzahl.</p>
      <p>Der Trick ist <code>.get(schluessel, 0)</code>: Beim ersten Auftreten einer Gruppe gibt es noch keinen Wert — <code>.get()</code> liefert dann den Startwert 0, statt mit einem <code>KeyError</code> abzubrechen.</p>
      <p>Fürs reine Zählen gibt es zusätzlich <code>Counter</code> aus dem Modul <code>collections</code>. Genau dieses Gruppieren nimmt dir später <code>pandas</code> mit <code>groupby()</code> in einer Zeile ab — aber es lohnt sich, es einmal selbst gebaut zu haben.</p>`,
    beispiel: {
      titel: 'Summieren und zählen pro Gruppe',
      code: `verkaeufe = [
    {"kategorie": "Getraenk", "betrag": 4.5},
    {"kategorie": "Brot",     "betrag": 2.8},
    {"kategorie": "Getraenk", "betrag": 1.2},
]

summen = {}
for v in verkaeufe:
    k = v["kategorie"]
    summen[k] = summen.get(k, 0) + v["betrag"]

print(summen)

# Nur zaehlen
from collections import Counter
staedte = ["Koeln", "Berlin", "Koeln", "Hamburg"]
print(Counter(staedte))
print(Counter(staedte).most_common(1))`,
      erklaerung: [
        '<code>summen.get(k, 0)</code> heißt: „bisheriger Wert, oder 0, falls die Gruppe neu ist“.',
        '<code>Counter</code> zählt eine Liste in einer Zeile aus.',
        '<code>.most_common(1)</code> liefert die häufigste Gruppe — praktisch für „Top 1“-Fragen.',
      ],
    },
    spickzettel: { was: 'Gruppieren & summieren', wie: 'summen[k] = summen.get(k, 0) + wert' },
    uebung: {
      typ: 'python',
      aufgabe: 'Zähle, wie oft jede Stadt vorkommt, und gib das Dictionary aus. Erwartet: <code>{\'Koeln\': 2, \'Berlin\': 2, \'Hamburg\': 1}</code>',
      start: 'staedte = ["Koeln", "Berlin", "Koeln", "Hamburg", "Berlin"]\n\nanzahl = {}\n',
      pruefTest: `assert anzahl == {"Koeln": 2, "Berlin": 2, "Hamburg": 1}, "anzahl sollte jede Stadt mit ihrer Haeufigkeit enthalten."`,
      pruefStdout: "{'Koeln': 2, 'Berlin': 2, 'Hamburg': 1}",
      tipps: [
        'Geh die Liste mit einer Schleife durch und erhöhe pro Stadt den Zähler.',
        'Nutze <code>.get(stadt, 0)</code>, damit die erste Nennung nicht abbricht.',
        'In der Schleife: <code>anzahl[stadt] = anzahl.get(stadt, 0) + 1</code>, danach <code>print(anzahl)</code>',
      ],
      loesung: 'staedte = ["Koeln", "Berlin", "Koeln", "Hamburg", "Berlin"]\n\nanzahl = {}\nfor stadt in staedte:\n    anzahl[stadt] = anzahl.get(stadt, 0) + 1\n\nprint(anzahl)',
    },
  },

  {
    id: 'daten-9',
    titel: 'Dateien lesen und schreiben',
    minuten: 5,
    einleitung: `
      <p>Bis jetzt standen alle Daten direkt im Code. Realistisch kommen sie aus Dateien.</p>
      <p>Der Standardweg ist <code>with open(...) as f:</code>. Das <code>with</code> sorgt dafür, dass die Datei am Ende automatisch geschlossen wird — auch wenn zwischendurch ein Fehler auftritt. Ohne <code>with</code> vergisst man das Schließen fast immer.</p>
      <p>Die Modi: <code>"r"</code> lesen · <code>"w"</code> schreiben (<strong>überschreibt alles!</strong>) · <code>"a"</code> anhängen. Und <code>encoding="utf-8"</code> gehört immer dazu, sonst gibt es mit Umlauten Ärger.</p>`,
    beispiel: {
      titel: 'Schreiben, dann lesen',
      dateien: { 'notizen.txt': 'Erste Zeile\nZweite Zeile\nDritte Zeile\n' },
      code: `# Schreiben ("w" ueberschreibt die Datei komplett)
with open("einkauf.txt", "w", encoding="utf-8") as f:
    f.write("Kaffee\\n")
    f.write("Milch\\n")

# Ganze Datei als ein Text
with open("einkauf.txt", "r", encoding="utf-8") as f:
    print(f.read())

# Zeilenweise - der uebliche Weg bei groesseren Dateien
with open("notizen.txt", "r", encoding="utf-8") as f:
    for zeile in f:
        print(zeile.strip())`,
      erklaerung: [
        '<code>\\n</code> ist der Zeilenumbruch — beim Schreiben musst du ihn selbst setzen.',
        '<code>.strip()</code> beim Lesen entfernt den Umbruch am Zeilenende.',
        'Die Datei <code>notizen.txt</code> ist für diese Übung schon angelegt — im echten Projekt läge sie in deinem Ordner.',
      ],
      hinweis: 'Hier im Browser existiert ein kleines virtuelles Dateisystem. Der Code ist derselbe wie auf deinem Rechner.',
    },
    spickzettel: { was: 'Datei lesen', wie: 'with open("d.txt", encoding="utf-8") as f:' },
    uebung: {
      typ: 'python',
      aufgabe: 'Lies die Datei <code>notizen.txt</code> und gib aus, <strong>wie viele Zeilen</strong> sie hat. Erwartet: <code>3</code>',
      start: 'with open("notizen.txt", "r", encoding="utf-8") as f:\n    \n',
      dateien: { 'notizen.txt': 'Erste Zeile\nZweite Zeile\nDritte Zeile\n' },
      pruefStdout: '3',
      tipps: [
        'Es gibt eine Methode, die alle Zeilen als Liste liefert.',
        'Danach brauchst du nur noch die Anzahl der Listenelemente.',
        '<code>zeilen = f.readlines()</code> und dann <code>print(len(zeilen))</code>',
      ],
      loesung: 'with open("notizen.txt", "r", encoding="utf-8") as f:\n    zeilen = f.readlines()\n\nprint(len(zeilen))',
    },
  },

  {
    id: 'daten-10',
    titel: 'CSV: Tabellen als Text',
    minuten: 5,
    einleitung: `
      <p>Eine <strong>CSV</strong>-Datei ist eine Tabelle in Textform: die erste Zeile die Spaltennamen, danach eine Zeile pro Datensatz, Werte durch Kommas getrennt. Fast jedes Programm kann CSV exportieren — Excel, Onlineshops, Fitness-Apps.</p>
      <p>Man <em>könnte</em> das mit <code>.split(",")</code> selbst zerlegen, aber das geht schief, sobald ein Wert selbst ein Komma enthält. Deshalb: das mitgelieferte Modul <code>csv</code> benutzen.</p>
      <p><code>csv.DictReader</code> ist dabei das Angenehmste: Es liest jede Zeile direkt als <strong>Dictionary</strong> mit den Spaltennamen als Schlüssel — genau die Struktur aus Lektion „Verschachtelte Daten“.</p>`,
    beispiel: {
      titel: 'CSV einlesen und auswerten',
      dateien: { 'verkaeufe.csv': 'artikel,menge,preis\nKaffee,3,4.50\nMilch,2,1.20\nBrot,1,2.80\n' },
      code: `import csv

with open("verkaeufe.csv", "r", encoding="utf-8") as f:
    zeilen = list(csv.DictReader(f))

print(zeilen[0])

# Achtung: alle Werte kommen als TEXT an
for z in zeilen:
    menge = int(z["menge"])
    preis = float(z["preis"])
    print(f"{z['artikel']}: {menge * preis:.2f}")`,
      erklaerung: [
        '<code>DictReader</code> nimmt die erste Zeile automatisch als Spaltennamen.',
        'Alles aus einer CSV ist erst mal <strong>Text</strong> — vor dem Rechnen also <code>int()</code> oder <code>float()</code>.',
        '<code>list(...)</code> liest alles auf einmal ein; bei sehr großen Dateien lässt man das weg und geht zeilenweise durch.',
      ],
    },
    spickzettel: { was: 'CSV als Dictionaries lesen', wie: 'csv.DictReader(f)' },
    uebung: {
      typ: 'python',
      aufgabe: 'Lies <code>verkaeufe.csv</code> ein und gib den <strong>Gesamtumsatz</strong> (Menge × Preis) gerundet auf 2 Stellen aus. Erwartet: <code>18.7</code>',
      start: 'import csv\n\nwith open("verkaeufe.csv", "r", encoding="utf-8") as f:\n    zeilen = list(csv.DictReader(f))\n\n',
      dateien: { 'verkaeufe.csv': 'artikel,menge,preis\nKaffee,3,4.50\nMilch,2,1.20\nBrot,1,2.80\n' },
      pruefStdout: '18.7',
      tipps: [
        'Denk daran, <code>menge</code> und <code>preis</code> vorher umzuwandeln — sie sind Text.',
        'Danach ist es dasselbe Summen-Muster wie in der Auswerten-Lektion.',
        '<code>umsatz = sum(int(z["menge"]) * float(z["preis"]) for z in zeilen)</code>, dann <code>print(round(umsatz, 2))</code>',
      ],
      loesung: 'import csv\n\nwith open("verkaeufe.csv", "r", encoding="utf-8") as f:\n    zeilen = list(csv.DictReader(f))\n\numsatz = sum(int(z["menge"]) * float(z["preis"]) for z in zeilen)\nprint(round(umsatz, 2))',
    },
  },

  {
    id: 'daten-11',
    titel: 'JSON: das Format des Internets',
    minuten: 5,
    einleitung: `
      <p><strong>JSON</strong> ist das Format, in dem sich Programme im Internet Daten schicken. Jede Web-API, jede Konfigurationsdatei, jede Antwort eines KI-Modells: JSON.</p>
      <p>Praktischerweise sieht es fast aus wie Python-Dictionaries und -Listen. Zwei Funktionen aus dem Modul <code>json</code> reichen:</p>
      <ul>
        <li><code>json.loads(text)</code> — <strong>Text → Python</strong> (das „s“ steht für String)</li>
        <li><code>json.dumps(objekt)</code> — <strong>Python → Text</strong></li>
      </ul>
      <p>Merkhilfe: <em>loads = laden</em>, <em>dumps = rauswerfen</em>. Ohne „s“ (<code>json.load</code>/<code>json.dump</code>) arbeiten dieselben Funktionen direkt mit Dateien.</p>`,
    beispiel: {
      titel: 'Hin und zurück',
      code: `import json

antwort_text = '{"status": "ok", "nutzer": {"name": "Michael", "alter": 34}, "tags": ["a", "b"]}'

daten = json.loads(antwort_text)
print(daten["status"])
print(daten["nutzer"]["name"])
print(daten["tags"][0])

# Zurueck in Text - indent macht es lesbar
zurueck = json.dumps(daten, indent=2)
print(zurueck)`,
      erklaerung: [
        'Nach <code>loads()</code> ist es ein ganz normales Dictionary — du greifst zu wie gewohnt.',
        'Verschachtelt liest man von außen nach innen: <code>daten["nutzer"]["name"]</code>.',
        '<code>indent=2</code> ist nur für die Lesbarkeit; Programme untereinander brauchen es nicht.',
      ],
      hinweis: 'In JSON heißt es true/false/null, in Python True/False/None. Beim Umwandeln übersetzt das Modul das automatisch.',
    },
    spickzettel: { was: 'JSON umwandeln', wie: 'json.loads(text) · json.dumps(obj)' },
    uebung: {
      typ: 'python',
      aufgabe: 'Wandle den JSON-Text um und gib den Namen des Nutzers aus. Erwartet: <code>Michael</code>',
      start: 'import json\n\nantwort = \'{"status": "ok", "nutzer": {"name": "Michael", "alter": 34}}\'\n\n',
      pruefStdout: 'Michael',
      tipps: [
        'Zuerst aus dem Text ein Python-Dictionary machen.',
        'Der Name steckt eine Ebene tiefer — unter <code>nutzer</code>.',
        '<code>daten = json.loads(antwort)</code> und dann <code>print(daten["nutzer"]["name"])</code>',
      ],
      loesung: 'import json\n\nantwort = \'{"status": "ok", "nutzer": {"name": "Michael", "alter": 34}}\'\n\ndaten = json.loads(antwort)\nprint(daten["nutzer"]["name"])',
    },
  },

  {
    id: 'daten-12',
    titel: 'pandas: die Tabelle als Werkzeug',
    minuten: 6,
    pakete: ['pandas'],
    einleitung: `
      <p>Alles, was du gerade selbst gebaut hast — einlesen, filtern, gruppieren — nimmt dir <strong>pandas</strong> ab. Es ist <em>das</em> Datenwerkzeug in Python, und du wirst es in jedem Datenprojekt sehen.</p>
      <p>Das Herzstück ist der <strong>DataFrame</strong>: eine Tabelle mit benannten Spalten. Aus deiner Liste von Dictionaries wird eine Tabelle — dieselben Daten, nur mit sehr viel mehr Möglichkeiten.</p>
      <div class="notiz notiz-info"><span class="notiz-symbol">⏳</span><div>pandas ist ein großes Paket und wird beim ersten Ausführen nachgeladen — das dauert einmalig ein paar Sekunden. In den vorherigen Lektionen war das nicht nötig, deshalb kommt es erst jetzt.</div></div>`,
    beispiel: {
      titel: 'Vom Dictionary zur Tabelle',
      code: `import pandas as pd

verkaeufe = [
    {"artikel": "Kaffee", "menge": 3, "preis": 4.5},
    {"artikel": "Milch",  "menge": 2, "preis": 1.2},
    {"artikel": "Brot",   "menge": 1, "preis": 2.8},
]

df = pd.DataFrame(verkaeufe)
print(df)

# Eine Spalte
print(df["preis"])

# Neue Spalte aus zwei anderen - ohne jede Schleife!
df["umsatz"] = df["menge"] * df["preis"]
print(df)

print(df["umsatz"].sum())
print(df.shape)      # (Zeilen, Spalten)`,
      erklaerung: [
        '<code>import pandas as pd</code> ist die übliche Abkürzung — das <code>pd</code> siehst du überall.',
        '<code>df["menge"] * df["preis"]</code> rechnet auf der <strong>ganzen Spalte</strong> auf einmal. Das ist der eigentliche Gewinn.',
        '<code>.sum()</code>, <code>.mean()</code>, <code>.max()</code> funktionieren direkt auf Spalten.',
      ],
      hinweis: 'df ist der übliche Name für einen DataFrame. Bei mehreren Tabellen gib ihnen sprechendere Namen.',
    },
    spickzettel: { was: 'Tabelle & neue Spalte', wie: 'df = pd.DataFrame(daten) · df["neu"] = df["a"] * df["b"]' },
    uebung: {
      typ: 'python',
      aufgabe: 'Lege die Spalte <code>umsatz</code> als <code>menge * preis</code> an und gib die <strong>Summe</strong> dieser Spalte aus. Erwartet: <code>18.7</code>',
      start: `import pandas as pd

df = pd.DataFrame([
    {"artikel": "Kaffee", "menge": 3, "preis": 4.5},
    {"artikel": "Milch",  "menge": 2, "preis": 1.2},
    {"artikel": "Brot",   "menge": 1, "preis": 2.8},
])

`,
      pakete: ['pandas'],
      pruefStdout: '18.7',
      pruefTest: `assert "umsatz" in df.columns, "Die Spalte 'umsatz' fehlt im DataFrame."`,
      tipps: [
        'Eine neue Spalte legst du an, indem du ihr etwas zuweist — wie bei einem Dictionary.',
        'Du brauchst keine Schleife: Spalte mal Spalte reicht.',
        '<code>df["umsatz"] = df["menge"] * df["preis"]</code>, dann <code>print(df["umsatz"].sum())</code>',
      ],
      loesung: `import pandas as pd

df = pd.DataFrame([
    {"artikel": "Kaffee", "menge": 3, "preis": 4.5},
    {"artikel": "Milch",  "menge": 2, "preis": 1.2},
    {"artikel": "Brot",   "menge": 1, "preis": 2.8},
])

df["umsatz"] = df["menge"] * df["preis"]
print(df["umsatz"].sum())`,
    },
  },

  {
    id: 'daten-13',
    titel: 'pandas: filtern, gruppieren, sortieren',
    minuten: 6,
    pakete: ['pandas'],
    einleitung: `
      <p>Jetzt die drei Handgriffe, für die du pandas eigentlich benutzt — vergleich sie im Kopf mit dem, was du vorher selbst geschrieben hast:</p>
      <ul>
        <li><strong>Filtern:</strong> <code>df[df["preis"] &gt; 2]</code> — die Bedingung steht in den Klammern, das Ergebnis ist eine neue Tabelle.</li>
        <li><strong>Gruppieren:</strong> <code>df.groupby("kategorie")["umsatz"].sum()</code> — dein ganzes Dictionary-Gebastel aus Lektion 8 in einer Zeile.</li>
        <li><strong>Sortieren:</strong> <code>df.sort_values("umsatz", ascending=False)</code></li>
      </ul>
      <p>Die Filterschreibweise wirkt seltsam, weil <code>df["preis"] &gt; 2</code> selbst schon eine Spalte aus <code>True</code>/<code>False</code> ist. Diese Maske legst du über die Tabelle, und übrig bleiben die <code>True</code>-Zeilen.</p>`,
    beispiel: {
      titel: 'Die drei Handgriffe',
      code: `import pandas as pd

df = pd.DataFrame([
    {"artikel": "Kaffee", "kategorie": "Getraenk", "umsatz": 13.5},
    {"artikel": "Milch",  "kategorie": "Getraenk", "umsatz": 2.4},
    {"artikel": "Brot",   "kategorie": "Backware", "umsatz": 2.8},
])

# Filtern
print(df[df["umsatz"] > 3])

# Gruppieren
print(df.groupby("kategorie")["umsatz"].sum())

# Sortieren
print(df.sort_values("umsatz", ascending=False))

# Mehrere Bedingungen: & statt and, jede Bedingung in Klammern
print(df[(df["umsatz"] > 2) & (df["kategorie"] == "Getraenk")])`,
      erklaerung: [
        'Bei mehreren Bedingungen nimmt pandas <code>&amp;</code> und <code>|</code> statt <code>and</code>/<code>or</code> — und jede Bedingung braucht eigene Klammern.',
        '<code>groupby()</code> liefert das Ergebnis nach Gruppe sortiert zurück.',
        'Alle drei geben eine <em>neue</em> Tabelle zurück; das Original bleibt unverändert.',
      ],
      hinweis: 'Damit deckst du ab, was in echten Auswertungen 80 % der Arbeit ausmacht.',
    },
    spickzettel: { was: 'pandas filtern & gruppieren', wie: 'df[df["a"] > 2] · df.groupby("k")["a"].sum()' },
    uebung: {
      typ: 'python',
      aufgabe: 'Gib den <strong>Gesamtumsatz der Kategorie „Getraenk“</strong> aus. Erwartet: <code>15.9</code>',
      start: `import pandas as pd

df = pd.DataFrame([
    {"artikel": "Kaffee", "kategorie": "Getraenk", "umsatz": 13.5},
    {"artikel": "Milch",  "kategorie": "Getraenk", "umsatz": 2.4},
    {"artikel": "Brot",   "kategorie": "Backware", "umsatz": 2.8},
])

`,
      pakete: ['pandas'],
      pruefStdout: '15.9',
      tipps: [
        'Zwei Wege führen zum Ziel: erst filtern und dann summieren — oder gruppieren.',
        'Beim Filtern: <code>df[df["kategorie"] == "Getraenk"]</code>.',
        '<code>print(df[df["kategorie"] == "Getraenk"]["umsatz"].sum())</code>',
      ],
      loesung: `import pandas as pd

df = pd.DataFrame([
    {"artikel": "Kaffee", "kategorie": "Getraenk", "umsatz": 13.5},
    {"artikel": "Milch",  "kategorie": "Getraenk", "umsatz": 2.4},
    {"artikel": "Brot",   "kategorie": "Backware", "umsatz": 2.8},
])

print(df[df["kategorie"] == "Getraenk"]["umsatz"].sum())`,
    },
  },
];
