# 🐍 Python-Kurs-Dummies

**Live: https://python-for-dummies.vercel.app**

Ein interaktiver Python-Kurs zum Selbstlernen — von der ersten VS-Code-Einrichtung bis zur eigenen KI-Integration. **43 Lektionen** in vier Kapiteln, jede mit Erklärung, Beispiel und einer Übung, die geprüft wird.

Der Aufbau orientiert sich an den drei DataCamp-Tracks *Python Programming Fundamentals*, *Python Data Fundamentals* und *Associate AI Engineer for Developers* — die Inhalte sind vollständig eigenständig geschrieben.

## Was drin ist

| Kapitel | Lektionen | Inhalt |
|---|---|---|
| 🧰 VS Code Grundlagen | 5 | Oberfläche, Projektordner, Terminal, Extensions, Shortcuts |
| 🐍 Python Programmieren | 15 | `print()` bis eigene Funktionen, Fehler lesen, Module |
| 📊 Python Daten | 13 | Dictionaries, Comprehensions, Dateien, CSV, JSON, pandas |
| 🤖 AI Engineering | 10 | LLM-APIs, Prompting, JSON-Ausgaben, Retries, Embeddings, RAG, Tool Calling |

## Wie es funktioniert

- **Echter Python-Code:** Die 35 Code-Übungen laufen in [Pyodide](https://pyodide.org) — einem echten Python-Interpreter im Browser (WebAssembly). Kein Server, keine Installation. `pandas` wird nur in den zwei Lektionen nachgeladen, die es brauchen.
- **Quiz-Übungen** (Auswahl, Lückentext, Zeilen sortieren) für die Lektionen, in denen es nichts zu programmieren gibt.
- **Korrektur statt Durchwinken:** Bei einer falschen Antwort bleibt „Weiter" gesperrt und es erscheint ein Tipp — gestuft, drei Stufen. Nach drei Versuchen darf man sich die Lösung ansehen (weniger Punkte, aber niemand bleibt stecken).
- **Fehlermeldungen zweisprachig:** links das Original von Python, rechts die Erklärung auf Deutsch. Fehler lesen zu lernen ist Teil des Kurses.
- **Navigation:** Kapitel frei wählbar, innerhalb eines Kapitels der Reihe nach.
- **Fortschritt** (Punkte, Streak, Abzeichen, Theme) liegt im `localStorage` — kein Login, aber auch keine Synchronisierung zwischen Geräten.

## Lokal starten

Es gibt keinen Build-Schritt. Ein beliebiger statischer Server genügt:

```bash
python3 -m http.server 4321
```

Dann http://localhost:4321 öffnen.

## Aufbau

```
index.html
styles/     theme.css (Farben) · layout.css (Gerüst) · components.css (Bausteine)
js/
  app.js              Einstiegspunkt
  router.js           Hash-Routing
  store.js            Fortschritt im localStorage
  fortschritt.js      Freischalt-Regeln
  python-runtime.js   Pyodide laden und Code ausführen
  ui/                 sidebar · lesson · pages · feedback
  exercises/          python · quiz
content/
  chapters.js         Kapitel-Reihenfolge
  01-vscode.js … 04-ai.js   die Lektionen
  kurs_ai.py          simulierte LLM-API (siehe unten)
```

### Eine Lektion ändern oder hinzufügen

Alle Inhalte stehen in `content/`. Eine Lektion ist ein Objekt:

```js
{
  id: 'prog-8', titel: '…', minuten: 5,
  einleitung: `<p>…</p>`,
  beispiel: { titel: '…', code: '…', erklaerung: ['…'], hinweis: '…' },
  spickzettel: { was: 'Entscheidung', wie: 'if x > 5:' },
  uebung: {
    typ: 'python',        // oder: single · multi · luecke · sortieren
    aufgabe: '…',
    start: '…',           // Startcode im Editor
    pruefStdout: '…',     // erwartete Ausgabe
    pruefTest: 'assert …',// versteckte Prüfung; _quelltext enthält den Nutzercode
    tipps: ['…', '…', '…'],
    loesung: '…',
  },
}
```

Neue Lektion = Objekt in die passende Datei einfügen. Reihenfolge und Freischaltung ergeben sich automatisch aus der Position im Array.

### Die simulierte KI (`content/kurs_ai.py`)

Kapitel 4 arbeitet gegen `kurs_ai` statt gegen eine echte API — kein Schlüssel, keine Kosten, und vor allem: vorhersagbare Antworten, sonst ließen sich die Übungen nicht prüfen. Der Aufbau ist identisch zur echten Anthropic-API:

```python
from kurs_ai import Client
client = Client(api_key="demo-schluessel")
antwort = client.messages.create(max_tokens=200, messages=[{"role": "user", "content": "…"}])
print(antwort.content[0].text)
```

Tauscht man `kurs_ai` gegen `anthropic` und setzt einen echten Schlüssel, läuft derselbe Code weiter. Die „Denkregeln" des simulierten Modells stehen oben in der Datei.

## Deployment

Statische Seite, kein Build. Läuft auf Vercel als Projekt **`python-for-dummies`** (Framework „Other", kein Build-Command) — bei jedem Push auf `main` wird automatisch neu deployt.
