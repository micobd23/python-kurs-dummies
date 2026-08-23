/* ============================================================
   Kapitel 4 — AI Engineer für Entwicklung
   Gearbeitet wird gegen "kurs_ai": eine simulierte LLM-API mit
   exakt dem Aufbau der echten. Kein Schlüssel, keine Kosten,
   vorhersagbare Antworten — und derselbe Code drumherum.
   ============================================================ */

export const AI = [
  {
    id: 'ai-1',
    titel: 'Was ein LLM eigentlich tut',
    minuten: 5,
    einleitung: `
      <p>Ein <strong>LLM</strong> (Large Language Model) macht im Kern genau eine Sache: Es sagt vorher, welcher Textbaustein als Nächstes am wahrscheinlichsten kommt. Immer wieder, Stück für Stück. Alles andere — Antworten, Übersetzen, Programmieren — entsteht daraus.</p>
      <p>Drei Begriffe brauchst du als Entwickler:</p>
      <ul>
        <li><strong>Token</strong> — die Häppchen, in die Text zerlegt wird. Etwa 4 Zeichen pro Token. Du bezahlst pro Token, rein und raus.</li>
        <li><strong>Kontextfenster</strong> — wie viele Token das Modell auf einmal überblicken kann. Alles darüber hinaus wird abgeschnitten.</li>
        <li><strong>Temperatur</strong> — wie „kreativ“ gewürfelt wird. <code>0</code> heißt möglichst gleichbleibend, höhere Werte heißen abwechslungsreicher.</li>
      </ul>
      <p>Und die wichtigste Eigenschaft für deinen Code: Ein Modell ist <strong>zustandslos</strong>. Es erinnert sich an nichts. Jeder Aufruf startet bei null — den Gesprächsverlauf musst <em>du</em> mitschicken.</p>`,
    beispiel: {
      titel: 'Tokens zählen',
      code: `from kurs_ai import zaehle_tokens

kurz = "Hallo"
lang = "Erklaere mir bitte ausfuehrlich, wie Schleifen in Python funktionieren."

print(zaehle_tokens(kurz))
print(zaehle_tokens(lang))

# Kosten grob abschaetzen (Beispielpreis pro 1000 Token)
preis_pro_1000 = 0.003
print(round(zaehle_tokens(lang) / 1000 * preis_pro_1000, 6))`,
      erklaerung: [
        'Ein kurzes Wort ist ein Token, ein langer Satz sind schnell 20.',
        'Bei jedem Aufruf zahlst du für Eingabe <em>und</em> Ausgabe — deshalb lohnen kurze, präzise Prompts.',
        'Schickst du bei jeder Nachricht den ganzen Verlauf mit, wachsen die Kosten mit jeder Runde.',
      ],
    },
    spickzettel: { was: 'Faustregel Tokens', wie: '~4 Zeichen = 1 Token' },
    uebung: {
      typ: 'single',
      aufgabe: 'Du baust einen Chatbot. Nach fünf Nachrichten hin und her „vergisst“ er den Namen, den der Nutzer am Anfang genannt hat. Woran liegt das am wahrscheinlichsten?',
      optionen: [
        'Das Modell ist zustandslos — der bisherige Verlauf wurde beim Aufruf nicht mitgeschickt',
        'Das Modell hat zu wenig Arbeitsspeicher',
        'Die Temperatur ist zu hoch eingestellt',
        'Namen kann ein LLM grundsätzlich nicht verarbeiten',
      ],
      richtig: 0,
      tipps: [
        'Denk an die wichtigste Eigenschaft aus der Erklärung.',
        'Ein Modell erinnert sich zwischen zwei Aufrufen an gar nichts.',
        'Es ist zustandslos: Der Verlauf muss bei jedem Aufruf mitgeschickt werden.',
      ],
      loesung: 'Das Modell ist zustandslos — der Verlauf muss mitgeschickt werden.',
    },
  },

  {
    id: 'ai-2',
    titel: 'Der API-Aufruf: Anfrage rein, Antwort raus',
    minuten: 6,
    einleitung: `
      <p>Eine KI ansprechen ist technisch nichts Besonderes: Du schickst ein Dictionary weg und bekommst ein Objekt zurück. Genau das, was du in den letzten Kapiteln geübt hast.</p>
      <p>Ab hier arbeitest du mit <code>kurs_ai</code> — einer simulierten API mit exakt dem Aufbau der echten von Anthropic. Tauschst du später <code>from kurs_ai import Client</code> gegen <code>from anthropic import Anthropic</code>, bleibt dein Code gleich.</p>
      <p>Drei Dinge musst du kennen: <code>messages</code> (was du schickst), <code>max_tokens</code> (wie lang die Antwort höchstens wird) und den Weg zur Antwort: <code>antwort.content[0].text</code>.</p>`,
    beispiel: {
      titel: 'Aufruf und Antwort auspacken',
      code: `from kurs_ai import Client

client = Client(api_key="demo-schluessel")

antwort = client.messages.create(
    model="claude-demo-1",
    max_tokens=200,
    messages=[
        {"role": "user", "content": "Was ist die Hauptstadt von Frankreich?"}
    ],
)

print(antwort.content[0].text)
print(antwort.stop_reason)
print(antwort.usage.input_tokens, antwort.usage.output_tokens)`,
      erklaerung: [
        '<code>messages</code> ist eine Liste von Dictionaries — jede Nachricht hat <code>role</code> und <code>content</code>.',
        '<code>content[0].text</code> wirkt umständlich, weil eine Antwort aus mehreren Blöcken bestehen kann (Text, Werkzeug-Aufruf, Bild).',
        '<code>stop_reason</code> sagt dir, <em>warum</em> das Modell aufgehört hat: <code>end_turn</code> ist normal, <code>max_tokens</code> heißt abgeschnitten.',
      ],
      hinweis: 'Der echte Code sähe identisch aus — nur Client und Modellname wären andere.',
    },
    spickzettel: { was: 'API aufrufen', wie: 'client.messages.create(messages=[...]).content[0].text' },
    uebung: {
      typ: 'python',
      aufgabe: 'Frag das Modell nach der <strong>Hauptstadt von Italien</strong> und gib nur den Antworttext aus. Erwartet: <code>Rom</code>',
      start: `from kurs_ai import Client

client = Client(api_key="demo-schluessel")

`,
      pruefStdout: 'Rom',
      tipps: [
        'Übernimm den Aufbau aus dem Beispiel und ändere die Frage.',
        'Das Wort „Hauptstadt“ und das Land müssen in der Nachricht vorkommen.',
        '<code>antwort = client.messages.create(max_tokens=100, messages=[{"role": "user", "content": "Was ist die Hauptstadt von Italien?"}])</code>, dann <code>print(antwort.content[0].text)</code>',
      ],
      loesung: `from kurs_ai import Client

client = Client(api_key="demo-schluessel")

antwort = client.messages.create(
    max_tokens=100,
    messages=[{"role": "user", "content": "Was ist die Hauptstadt von Italien?"}],
)
print(antwort.content[0].text)`,
    },
  },

  {
    id: 'ai-3',
    titel: 'Prompting: System- und User-Prompt',
    minuten: 5,
    einleitung: `
      <p>Es gibt zwei Sorten Anweisung, und der Unterschied ist wichtig:</p>
      <ul>
        <li><strong>System-Prompt</strong> — die Rolle und die Regeln. Gilt für das ganze Gespräch: „Du bist ein knapper Assistent. Antworte auf Deutsch.“</li>
        <li><strong>User-Prompt</strong> — die konkrete Aufgabe: „Fasse diesen Text zusammen.“</li>
      </ul>
      <p>Faustregel für gute Prompts: <strong>sag, was du willst, nicht was du nicht willst</strong>, nenn das gewünschte Format, und gib ein Beispiel, wenn die Form wichtig ist. „Antworte in höchstens einem Satz“ wirkt zuverlässiger als „fass dich kurz“.</p>
      <p>Unser simuliertes Modell reagiert auf den System-Prompt: Steht dort das Wort „JSON“, antwortet es in JSON. Genau darum geht es in der nächsten Lektion.</p>`,
    beispiel: {
      titel: 'System-Prompt setzen',
      code: `from kurs_ai import Client

client = Client()

antwort = client.messages.create(
    max_tokens=200,
    system="Du bist ein knapper Assistent. Antworte auf Deutsch.",
    messages=[{"role": "user", "content": "Fasse zusammen: Python ist eine Programmiersprache. Sie ist leicht zu lernen."}],
)
print(antwort.content[0].text)

# Prompt aus Variablen bauen - so machst du es in echten Programmen
thema = "Schleifen"
frage = f"Erklaere mir {thema} in einem Satz."
print(frage)`,
      erklaerung: [
        '<code>system</code> ist ein eigener Parameter, keine Nachricht in der Liste.',
        'Prompts baut man in der Praxis mit f-Strings aus Variablen zusammen.',
        'Der System-Prompt wird bei jedem Aufruf mitgeschickt und kostet dadurch jedes Mal Tokens.',
      ],
    },
    spickzettel: { was: 'Rolle festlegen', wie: 'system="Du bist ... Antworte ..."' },
    uebung: {
      typ: 'sortieren',
      aufgabe: 'Bring die Zeilen in die richtige Reihenfolge, sodass ein gültiger API-Aufruf mit System-Prompt entsteht.',
      zeilen: [
        'from kurs_ai import Client',
        'client = Client()',
        'antwort = client.messages.create(',
        '    system="Antworte in einem Satz.",',
        '    messages=[{"role": "user", "content": "Was ist Python?"}],',
        ')',
        'print(antwort.content[0].text)',
      ],
      tipps: [
        'Ein Programm liest sich von oben nach unten: erst importieren, dann benutzen.',
        'Der Client muss existieren, bevor du ihn aufrufst — und die Antwort, bevor du sie ausgibst.',
        'Reihenfolge: import → Client anlegen → create( → system → messages → ) → print',
      ],
      loesung: 'import → Client anlegen → create-Aufruf mit system und messages → schließende Klammer → print',
    },
  },

  {
    id: 'ai-4',
    titel: 'Strukturierte Ausgaben: JSON zurückbekommen',
    minuten: 6,
    einleitung: `
      <p>Für Menschen ist Fließtext prima. Für dein Programm ist er unbrauchbar — du kannst nicht zuverlässig <code>if "positiv" in antwort</code> schreiben.</p>
      <p>Deshalb der wichtigste Trick beim Bauen von KI-Funktionen: <strong>Lass dir JSON zurückgeben.</strong> Im System-Prompt das Format vorgeben, die Antwort mit <code>json.loads()</code> einlesen — ab da sind es ganz normale Dictionaries.</p>
      <p>Und weil ein Modell sich auch mal nicht daran hält: Das <code>json.loads()</code> gehört in ein <code>try/except</code>. Mehr dazu in der nächsten Lektion.</p>`,
    beispiel: {
      titel: 'Antwort als Daten statt als Text',
      code: `import json
from kurs_ai import Client

client = Client()

antwort = client.messages.create(
    max_tokens=200,
    system='Antworte ausschliesslich mit JSON: {"stimmung": "...", "zeichen": 0}',
    messages=[{"role": "user", "content": "Das Produkt ist wirklich super!"}],
)

roh = antwort.content[0].text
print(roh)

daten = json.loads(roh)
print(daten["stimmung"])

# Jetzt kann dein Programm damit arbeiten
if daten["stimmung"] == "positiv":
    print("Danke fuer das Lob!")`,
      erklaerung: [
        'Erst nach <code>json.loads()</code> hast du ein Dictionary, mit dem sich rechnen und vergleichen lässt.',
        'Das Wunschformat gehört so konkret wie möglich in den System-Prompt — am besten als Beispiel.',
        'Genau so funktionieren auch die „structured outputs“ der echten Anbieter, nur mit strengerer Prüfung.',
      ],
    },
    spickzettel: { was: 'Antwort als Daten', wie: 'daten = json.loads(antwort.content[0].text)' },
    uebung: {
      typ: 'python',
      aufgabe: 'Lass dir eine JSON-Antwort geben, lies sie mit <code>json.loads()</code> ein und gib <strong>nur den Wert von <code>stimmung</code></strong> aus. Erwartet: <code>negativ</code>',
      start: `import json
from kurs_ai import Client

client = Client()

antwort = client.messages.create(
    max_tokens=200,
    system='Antworte ausschliesslich mit JSON.',
    messages=[{"role": "user", "content": "Die Lieferung war schlecht und kam viel zu spaet."}],
)

`,
      pruefStdout: 'negativ',
      pruefTest: `_p = _quelltext
assert 'json.loads' in _p, "Lies die Antwort mit json.loads() ein."`,
      tipps: [
        'Der Antworttext steht wie immer in <code>antwort.content[0].text</code>.',
        'Daraus machst du mit <code>json.loads()</code> ein Dictionary.',
        '<code>daten = json.loads(antwort.content[0].text)</code>, dann <code>print(daten["stimmung"])</code>',
      ],
      loesung: `import json
from kurs_ai import Client

client = Client()

antwort = client.messages.create(
    max_tokens=200,
    system='Antworte ausschliesslich mit JSON.',
    messages=[{"role": "user", "content": "Die Lieferung war schlecht und kam viel zu spaet."}],
)

daten = json.loads(antwort.content[0].text)
print(daten["stimmung"])`,
    },
  },

  {
    id: 'ai-5',
    titel: 'Wenn es schiefgeht: try/except und Retries',
    minuten: 6,
    einleitung: `
      <p>Sobald dein Code mit dem Netz spricht, geht früher oder später etwas schief: Zeitüberschreitung, Rate Limit, ungültiger Schlüssel. Ein Programm, das dabei einfach abstürzt, ist keins.</p>
      <p><code>try/except</code> ist die Antwort: Im <code>try</code> steht, was schiefgehen kann, im <code>except</code>, was dann passieren soll.</p>
      <p>Bei Rate Limits gilt: <strong>nicht aufgeben, sondern kurz warten und erneut versuchen.</strong> Meist mit wachsender Wartezeit — 1 Sekunde, 2, 4. Das nennt man „exponential backoff“ und ist der Standard bei allen API-Anbietern.</p>`,
    beispiel: {
      titel: 'Abfangen und wiederholen',
      code: `from kurs_ai import Client, RateLimitError

client = Client()

# simuliere_fehler=True laesst die ersten zwei Versuche scheitern
for versuch in range(1, 4):
    try:
        antwort = client.messages.create(
            max_tokens=100,
            messages=[{"role": "user", "content": "Hallo"}],
            simuliere_fehler=True,
        )
        print(f"Versuch {versuch}: geklappt")
        print(antwort.content[0].text)
        break
    except RateLimitError as fehler:
        print(f"Versuch {versuch} fehlgeschlagen: {fehler}")
        # hier wuerde in echt time.sleep(2 ** versuch) stehen`,
      erklaerung: [
        '<code>except RateLimitError</code> fängt gezielt <em>diesen</em> Fehler ab — nicht pauschal alle.',
        '<code>as fehler</code> gibt dir die Meldung, damit du sie ausgeben oder protokollieren kannst.',
        '<code>break</code> beendet die Schleife, sobald es geklappt hat — sonst würde weiter versucht.',
      ],
      hinweis: 'Niemals nur "except:" ohne Fehlertyp schreiben — das verschluckt auch deine eigenen Tippfehler.',
    },
    spickzettel: { was: 'Fehler abfangen', wie: 'try:\\n    ...\\nexcept RateLimitError as f:\\n    ...' },
    uebung: {
      typ: 'python',
      aufgabe: 'Fang den <code>RateLimitError</code> ab und gib im Fehlerfall <code>Fehlgeschlagen</code> aus. Der Aufruf schlägt hier garantiert fehl.',
      start: `from kurs_ai import Client, RateLimitError

client = Client()

antwort = client.messages.create(
    max_tokens=100,
    messages=[{"role": "user", "content": "Hallo"}],
    simuliere_fehler=True,
)
print("Geklappt")
`,
      pruefStdout: 'Fehlgeschlagen',
      pruefTest: `_p = _quelltext
assert 'try' in _p and 'except' in _p, "Nutze try und except."`,
      tipps: [
        'Der Aufruf muss in den <code>try</code>-Block — eingerückt.',
        'Darunter kommt <code>except RateLimitError:</code> mit der Ausgabe.',
        '<code>try:</code> → Aufruf und <code>print("Geklappt")</code> eingerückt → <code>except RateLimitError:</code> → <code>print("Fehlgeschlagen")</code>',
      ],
      loesung: `from kurs_ai import Client, RateLimitError

client = Client()

try:
    antwort = client.messages.create(
        max_tokens=100,
        messages=[{"role": "user", "content": "Hallo"}],
        simuliere_fehler=True,
    )
    print("Geklappt")
except RateLimitError:
    print("Fehlgeschlagen")`,
    },
  },

  {
    id: 'ai-6',
    titel: 'Gesprächsverlauf: der Chat entsteht in deinem Code',
    minuten: 6,
    einleitung: `
      <p>Erinnerst du dich? Das Modell ist zustandslos. Ein „Chat“ ist deshalb nichts weiter als eine <strong>Liste, die du selbst pflegst</strong> — und bei jedem Aufruf komplett mitschickst.</p>
      <p>Der Ablauf pro Runde:</p>
      <ol>
        <li>Nachricht des Nutzers hinten anhängen (<code>role: "user"</code>)</li>
        <li>Die ganze Liste an die API schicken</li>
        <li>Antwort ebenfalls anhängen (<code>role: "assistant"</code>)</li>
      </ol>
      <p>Weil die Liste dabei wächst, wachsen auch Tokens und Kosten. Deshalb kürzt man in echten Anwendungen alte Nachrichten weg oder fasst sie zusammen.</p>`,
    beispiel: {
      titel: 'Verlauf aufbauen',
      code: `from kurs_ai import Client

client = Client()
verlauf = []

def frage(text):
    verlauf.append({"role": "user", "content": text})
    antwort = client.messages.create(max_tokens=200, messages=verlauf)
    text_antwort = antwort.content[0].text
    verlauf.append({"role": "assistant", "content": text_antwort})
    return text_antwort

print(frage("Was ist die Hauptstadt von Spanien?"))
print(frage("Und die von Polen?"))

print(f"Nachrichten im Verlauf: {len(verlauf)}")

# Nur die letzten 4 behalten - so haelt man Kosten im Griff
verlauf = verlauf[-4:]
print(len(verlauf))`,
      erklaerung: [
        'Die Funktion <code>frage()</code> kapselt die drei Schritte — so bleibt der restliche Code sauber.',
        'Nach zwei Runden stehen vier Nachrichten in der Liste: zwei von dir, zwei vom Modell.',
        '<code>verlauf[-4:]</code> behält die letzten vier Einträge — ein einfacher, wirksamer Kostenbremse.',
      ],
    },
    spickzettel: { was: 'Verlauf mitschicken', wie: 'verlauf.append({"role": "user", "content": text})' },
    uebung: {
      typ: 'python',
      aufgabe: 'Vervollständige <code>frage()</code>: Nutzernachricht anhängen, Modell aufrufen, Antwort anhängen und zurückgeben. Am Ende müssen <code>4</code> Nachrichten im Verlauf stehen.',
      start: `from kurs_ai import Client

client = Client()
verlauf = []

def frage(text):
    # 1. Nachricht anhaengen
    # 2. client.messages.create(max_tokens=200, messages=verlauf)
    # 3. Antwort anhaengen und zurueckgeben
    ...

frage("Was ist die Hauptstadt von Spanien?")
frage("Was ist die Hauptstadt von Polen?")
print(len(verlauf))
`,
      pruefStdout: '4',
      pruefTest: `assert len(verlauf) == 4, "Nach zwei Runden sollten 4 Nachrichten im Verlauf stehen."
assert verlauf[0]["role"] == "user", "Die erste Nachricht sollte vom Nutzer sein."
assert verlauf[1]["role"] == "assistant", "Die zweite Nachricht sollte die Antwort sein."
assert verlauf[1]["content"] == "Madrid", "Die Antwort des Modells sollte im Verlauf landen."`,
      tipps: [
        'Pro Aufruf kommen <strong>zwei</strong> Einträge dazu — deine Nachricht und die Antwort.',
        'Der Antworttext steht in <code>antwort.content[0].text</code>.',
        'Im Funktionskörper: <code>verlauf.append({"role": "user", "content": text})</code> → <code>antwort = client.messages.create(max_tokens=200, messages=verlauf)</code> → <code>verlauf.append({"role": "assistant", "content": antwort.content[0].text})</code>',
      ],
      loesung: `from kurs_ai import Client

client = Client()
verlauf = []

def frage(text):
    verlauf.append({"role": "user", "content": text})
    antwort = client.messages.create(max_tokens=200, messages=verlauf)
    text_antwort = antwort.content[0].text
    verlauf.append({"role": "assistant", "content": text_antwort})
    return text_antwort

frage("Was ist die Hauptstadt von Spanien?")
frage("Was ist die Hauptstadt von Polen?")
print(len(verlauf))`,
    },
  },

  {
    id: 'ai-7',
    titel: 'Embeddings: Text als Zahlen',
    minuten: 6,
    einleitung: `
      <p>Wie findet ein Programm heraus, ob zwei Texte <em>inhaltlich</em> zusammenpassen? Wortvergleich reicht nicht — „Auto“ und „Fahrzeug“ haben keinen Buchstaben gemeinsam.</p>
      <p>Die Lösung sind <strong>Embeddings</strong>: Ein Modell wandelt Text in eine lange Zahlenliste um, einen <strong>Vektor</strong>. Texte mit ähnlicher Bedeutung bekommen ähnliche Zahlen.</p>
      <p>Wie ähnlich zwei Vektoren sind, misst die <strong>Kosinus-Ähnlichkeit</strong>: <code>1.0</code> heißt praktisch identisch, <code>0.0</code> heißt nichts miteinander zu tun.</p>
      <p>Unser <code>embedde()</code> zählt der Einfachheit halber bekannte Wörter. Echte Modelle erfassen tatsächlich Bedeutung — das Prinzip „ähnlicher Text, ähnliche Zahlen“ ist aber genau dasselbe.</p>`,
    beispiel: {
      titel: 'Ähnlichkeit messen',
      code: `from kurs_ai import embedde, aehnlichkeit

a = embedde("Python Code mit einem Fehler")
b = embedde("Fehler im Python Programm")
c = embedde("Der Hund frisst sein Futter")

print(len(a))                  # Laenge des Vektors
print(aehnlichkeit(a, b))      # hoch - beides geht um Python-Fehler
print(aehnlichkeit(a, c))      # niedrig - voellig anderes Thema

# Aus einer Liste das Passendste finden
texte = [
    "Wie backe ich Brot?",
    "Warum stuerzt mein Python Programm ab?",
    "Das Wetter im Garten",
]
frage = embedde("Mein Python Code hat einen Fehler")
treffer = max(texte, key=lambda t: aehnlichkeit(frage, embedde(t)))
print(treffer)`,
      erklaerung: [
        'Der Vektor ist einfach eine Liste aus Zahlen — nichts Magisches.',
        '<code>max(..., key=...)</code> kennst du aus dem Daten-Kapitel: hier suchst du den Text mit der höchsten Ähnlichkeit.',
        'Echte Embedding-Modelle liefern Vektoren mit 1000+ Zahlen und erfassen auch Synonyme.',
      ],
    },
    spickzettel: { was: 'Ähnlichkeit zweier Texte', wie: 'aehnlichkeit(embedde(a), embedde(b))' },
    uebung: {
      typ: 'python',
      aufgabe: 'Finde den Text aus <code>texte</code>, der am besten zur <code>frage</code> passt, und gib ihn aus. Erwartet: <code>Warum stuerzt mein Python Programm ab?</code>',
      start: `from kurs_ai import embedde, aehnlichkeit

texte = [
    "Wie backe ich Brot?",
    "Warum stuerzt mein Python Programm ab?",
    "Das Wetter im Garten",
]
frage = "Mein Python Code hat einen Fehler"

`,
      pruefStdout: 'Warum stuerzt mein Python Programm ab?',
      tipps: [
        'Wandle die Frage einmal in einen Vektor um, bevor du vergleichst.',
        '<code>max()</code> mit <code>key=</code> sucht dir den besten Treffer — wie beim Sortieren im Daten-Kapitel.',
        '<code>f = embedde(frage)</code>, dann <code>print(max(texte, key=lambda t: aehnlichkeit(f, embedde(t))))</code>',
      ],
      loesung: `from kurs_ai import embedde, aehnlichkeit

texte = [
    "Wie backe ich Brot?",
    "Warum stuerzt mein Python Programm ab?",
    "Das Wetter im Garten",
]
frage = "Mein Python Code hat einen Fehler"

f = embedde(frage)
print(max(texte, key=lambda t: aehnlichkeit(f, embedde(t))))`,
    },
  },

  {
    id: 'ai-8',
    titel: 'RAG: dem Modell dein Wissen mitgeben',
    minuten: 6,
    einleitung: `
      <p>Ein Modell kennt deine Firmendokumente nicht. Die naheliegende Idee — einfach alles mitschicken — scheitert am Kontextfenster und an den Kosten.</p>
      <p><strong>RAG</strong> (Retrieval Augmented Generation) löst das in drei Schritten, und alle drei kannst du schon:</p>
      <ol>
        <li><strong>Suchen</strong> — mit Embeddings die passendsten Textstücke finden <em>(letzte Lektion)</em></li>
        <li><strong>Anreichern</strong> — nur diese Stücke in den Prompt schreiben <em>(f-Strings)</em></li>
        <li><strong>Antworten</strong> — das Modell antwortet auf Basis dieses Ausschnitts <em>(API-Aufruf)</em></li>
      </ol>
      <p>Mehr ist RAG nicht. Suchen, einsetzen, fragen — der ganze Rest ist Feinschliff.</p>`,
    beispiel: {
      titel: 'Ein RAG-Durchlauf',
      code: `from kurs_ai import Client, embedde, aehnlichkeit

wissen = [
    "Unsere Oeffnungszeiten sind Montag bis Freitag von 9 bis 18 Uhr.",
    "Der Kaffee im Cafe kostet 4.50 Euro.",
    "Das Brot wird jeden Morgen frisch gebacken.",
]

frage = "Was kostet der Kaffee?"

# 1. Suchen
f = embedde(frage)
bestes = max(wissen, key=lambda t: aehnlichkeit(f, embedde(t)))
print("Gefunden:", bestes)

# 2. Anreichern
prompt = f"Kontext: {bestes}\\n\\nFrage: {frage}"
print(prompt)

# 3. Antworten
client = Client()
antwort = client.messages.create(
    max_tokens=200,
    system="Antworte nur mit Informationen aus dem Kontext.",
    messages=[{"role": "user", "content": prompt}],
)
print(antwort.content[0].text)`,
      erklaerung: [
        'Nur das <em>eine</em> passende Textstück landet im Prompt — nicht die ganze Wissensbasis.',
        'Der System-Prompt „nur aus dem Kontext“ reduziert erfundene Antworten deutlich.',
        'In echten Systemen übernimmt Schritt 1 eine Vektordatenbank, aber die Logik bleibt exakt diese.',
      ],
      hinweis: 'In der Praxis nimmt man die besten 3–5 Treffer statt nur einen.',
    },
    spickzettel: { was: 'RAG in drei Schritten', wie: 'suchen → in Prompt einsetzen → fragen' },
    uebung: {
      typ: 'python',
      aufgabe: 'Finde den passendsten Eintrag aus <code>wissen</code> zur <code>frage</code> und gib ihn aus. Erwartet: <code>Der Kaffee im Cafe kostet 4.50 Euro.</code>',
      start: `from kurs_ai import embedde, aehnlichkeit

wissen = [
    "Unsere Oeffnungszeiten sind Montag bis Freitag von 9 bis 18 Uhr.",
    "Der Kaffee im Cafe kostet 4.50 Euro.",
    "Das Brot wird jeden Morgen frisch gebacken.",
]
frage = "Was kostet der Kaffee?"

`,
      pruefStdout: 'Der Kaffee im Cafe kostet 4.50 Euro.',
      tipps: [
        'Das ist exakt Schritt 1 aus dem Beispiel.',
        'Frage einmal einbetten, dann mit <code>max()</code> und <code>key=</code> den besten Eintrag suchen.',
        '<code>f = embedde(frage)</code>, dann <code>print(max(wissen, key=lambda t: aehnlichkeit(f, embedde(t))))</code>',
      ],
      loesung: `from kurs_ai import embedde, aehnlichkeit

wissen = [
    "Unsere Oeffnungszeiten sind Montag bis Freitag von 9 bis 18 Uhr.",
    "Der Kaffee im Cafe kostet 4.50 Euro.",
    "Das Brot wird jeden Morgen frisch gebacken.",
]
frage = "Was kostet der Kaffee?"

f = embedde(frage)
print(max(wissen, key=lambda t: aehnlichkeit(f, embedde(t))))`,
    },
  },

  {
    id: 'ai-9',
    titel: 'Tool Calling: das Modell ruft deinen Code auf',
    minuten: 7,
    einleitung: `
      <p>Modelle rechnen schlecht und kennen das heutige Datum nicht. Statt das zu erzwingen, gibt man ihnen <strong>Werkzeuge</strong> — deine eigenen Python-Funktionen.</p>
      <p>Wichtig zu verstehen: Das Modell führt <strong>nichts</strong> selbst aus. Es sagt nur: „Bitte ruf <code>addiere</code> mit diesen Werten auf.“ <strong>Dein Code</strong> führt aus und schickt das Ergebnis zurück.</p>
      <p>Der Ablauf:</p>
      <ol>
        <li>Du beschreibst deine Werkzeuge im Aufruf (<code>tools=[...]</code>)</li>
        <li>Das Modell antwortet mit <code>stop_reason == "tool_use"</code></li>
        <li>Du liest <code>name</code> und <code>input</code> aus und rufst deine Funktion auf</li>
        <li>Du schickst das Ergebnis zurück — das Modell formuliert die Antwort</li>
      </ol>
      <p>Genau diese Schleife macht aus einem Chatbot einen <strong>Agenten</strong>. Und <strong>MCP</strong> (Model Context Protocol) ist nichts anderes als ein einheitlicher Standard dafür, solche Werkzeuge bereitzustellen.</p>`,
    beispiel: {
      titel: 'Werkzeug anbieten und ausführen',
      code: `from kurs_ai import Client

client = Client()

def addiere(a, b):
    return a + b

werkzeuge = [{
    "name": "addiere",
    "description": "Addiert zwei Zahlen",
    "input_schema": {
        "type": "object",
        "properties": {"a": {"type": "number"}, "b": {"type": "number"}},
    },
}]

antwort = client.messages.create(
    max_tokens=300,
    messages=[{"role": "user", "content": "Was ergibt 12 plus 30?"}],
    tools=werkzeuge,
)

print(antwort.stop_reason)

if antwort.stop_reason == "tool_use":
    block = antwort.content[0]
    print(block.name, block.input)

    # DEIN Code fuehrt aus - nicht das Modell
    ergebnis = addiere(block.input["a"], block.input["b"])
    print(ergebnis)`,
      erklaerung: [
        'Das <code>input_schema</code> beschreibt dem Modell, welche Werte deine Funktion erwartet.',
        '<code>block.input</code> ist ein ganz normales Dictionary mit den Werten, die das Modell vorschlägt.',
        'Prüf die Werte, bevor du sie benutzt — ein Modell kann auch Unsinn vorschlagen.',
      ],
      hinweis: 'Sicherheitsregel: Gib einem Modell nie ein Werkzeug, dessen Fehlbedienung Schaden anrichtet (Dateien löschen, Geld überweisen).',
    },
    spickzettel: { was: 'Werkzeug-Aufruf erkennen', wie: 'if antwort.stop_reason == "tool_use":' },
    uebung: {
      typ: 'python',
      aufgabe: 'Das Modell hat bereits einen Werkzeug-Aufruf zurückgegeben. Lies <code>input</code> aus, ruf <code>multipliziere</code> auf und gib das Ergebnis aus. Erwartet: <code>84.0</code>',
      start: `from kurs_ai import Client

client = Client()

def multipliziere(a, b):
    return a * b

antwort = client.messages.create(
    max_tokens=300,
    messages=[{"role": "user", "content": "Was ergibt 4 mal 21?"}],
    tools=[{"name": "multipliziere", "description": "Multipliziert zwei Zahlen"}],
)

block = antwort.content[0]

`,
      pruefStdout: '84.0',
      tipps: [
        '<code>block.input</code> ist ein Dictionary mit den Schlüsseln <code>"a"</code> und <code>"b"</code>.',
        'Übergib beide Werte an deine Funktion.',
        '<code>print(multipliziere(block.input["a"], block.input["b"]))</code>',
      ],
      loesung: `from kurs_ai import Client

client = Client()

def multipliziere(a, b):
    return a * b

antwort = client.messages.create(
    max_tokens=300,
    messages=[{"role": "user", "content": "Was ergibt 4 mal 21?"}],
    tools=[{"name": "multipliziere", "description": "Multipliziert zwei Zahlen"}],
)

block = antwort.content[0]

print(multipliziere(block.input["a"], block.input["b"]))`,
    },
  },

  {
    id: 'ai-10',
    titel: 'API-Schlüssel, Sicherheit — und wie es weitergeht',
    minuten: 5,
    einleitung: `
      <p>Ein API-Schlüssel ist wie eine Kreditkarte: Wer ihn hat, verursacht Kosten auf deine Rechnung. Deshalb zum Schluss die Regeln, die wirklich zählen:</p>
      <ul>
        <li><strong>Niemals</strong> den Schlüssel in den Code schreiben. Er landet sonst über Git im Internet — Bots durchsuchen GitHub gezielt danach.</li>
        <li>Schlüssel gehören in eine <code>.env</code>-Datei, und die gehört in <code>.gitignore</code>.</li>
        <li>Gelesen wird er mit <code>os.environ</code> bzw. <code>python-dotenv</code>.</li>
        <li>Ist ein Schlüssel doch mal veröffentlicht: sofort im Anbieter-Konto zurückziehen und neu erzeugen. Löschen aus dem Code reicht <em>nicht</em> — die Git-Historie bleibt.</li>
        <li>Ein Schlüssel gehört nie in Frontend-Code. Der Browser zeigt jedem alles.</li>
      </ul>`,
    beispiel: {
      titel: 'Schlüssel richtig laden',
      code: `import os

# .env-Datei (kommt in .gitignore!):
# ANTHROPIC_API_KEY=sk-ant-...

schluessel = os.environ.get("ANTHROPIC_API_KEY")

if not schluessel:
    print("Kein Schluessel gesetzt - bitte .env pruefen.")
else:
    print("Schluessel geladen.")

# So saehe der echte Code aus:
# from anthropic import Anthropic
# client = Anthropic(api_key=schluessel)`,
      erklaerung: [
        '<code>os.environ.get()</code> gibt <code>None</code> statt eines Fehlers zurück, wenn nichts gesetzt ist — deshalb die Prüfung.',
        'Im Kurs ist absichtlich kein Schlüssel gesetzt, die Ausgabe ist also der Hinweistext.',
        'Auf Vercel & Co. trägst du denselben Wert als „Environment Variable“ ein — der Code bleibt gleich.',
      ],
      hinweis: 'Faustregel: Wenn ein Schlüssel im Editor sichtbar ist, ist er an der falschen Stelle.',
    },
    spickzettel: { was: 'Schlüssel sicher laden', wie: 'os.environ.get("ANTHROPIC_API_KEY")' },
    uebung: {
      typ: 'multi',
      aufgabe: 'Welche dieser Vorgehensweisen sind sicher? <em>(mehrere richtig)</em>',
      optionen: [
        'Den Schlüssel in einer <code>.env</code>-Datei ablegen und <code>.env</code> in <code>.gitignore</code> eintragen',
        'Den Schlüssel mit <code>os.environ.get()</code> aus den Umgebungsvariablen lesen',
        'Den Schlüssel oben in die Python-Datei schreiben, weil das Repo ja privat ist',
        'Den Schlüssel ins JavaScript der Website legen, damit der Browser direkt anfragen kann',
      ],
      richtig: [0, 1],
      tipps: [
        'Zwei Antworten beschreiben denselben sicheren Weg von zwei Seiten.',
        'Ein privates Repo kann öffentlich werden — und Frontend-Code sieht jeder Besucher.',
        'Sicher sind die <code>.env</code>-Datei mit <code>.gitignore</code> und das Auslesen über <code>os.environ</code>.',
      ],
      loesung: '<code>.env</code> + <code>.gitignore</code> und <code>os.environ.get()</code>',
    },
    abschluss: `
      <p><strong>Das war's — du hast alle vier Kapitel durch.</strong> 🎉</p>
      <p>Du hast VS Code eingerichtet, Python von <code>print()</code> bis zu eigenen Funktionen gelernt, Daten gefiltert, gruppiert und mit pandas ausgewertet, und eine KI-Integration mit Prompting, JSON-Ausgaben, Fehlerbehandlung, Embeddings, RAG und Tool Calling selbst geschrieben.</p>
      <p><strong>Womit es sich jetzt lohnt weiterzumachen:</strong></p>
      <ul>
        <li>Ein eigenes kleines Projekt bauen — das ist mit Abstand der größte Lernsprung.</li>
        <li>Einen echten API-Schlüssel holen und <code>kurs_ai</code> gegen <code>anthropic</code> tauschen. Dein Code aus Kapitel 4 läuft dann weiter.</li>
        <li>Git und GitHub lernen, um deinen Code zu versionieren.</li>
        <li><code>requests</code> anschauen, um echte Web-APIs abzufragen.</li>
      </ul>
      <p>Der Spickzettel im Menü bleibt dir als Nachschlagewerk erhalten.</p>`,
  },
];
