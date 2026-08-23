"""
kurs_ai — eine simulierte LLM-API fuer den Python-Kurs-Dummies.

Warum simuliert? Ein echter API-Aufruf braucht einen Schluessel, kostet Geld
und antwortet jedes Mal anders — dann liessen sich Uebungen nicht pruefen.

Der Aufbau ist bewusst identisch zur echten Anthropic-API:
Wenn du spaeter "anthropic" statt "kurs_ai" importierst, funktioniert
dein Code unveraendert weiter.

Das Modell hier ist kein Modell, sondern ein Satz fester Regeln:

  1. Enthaelt der System-Prompt das Wort "JSON", kommt JSON zurueck.
  2. Steht "Hauptstadt" in der Nachricht, kommt die passende Stadt.
  3. Steht "fasse" oder "zusammen" darin, kommt der erste Satz zurueck.
  4. Sonst: eine kurze Bestaetigung mit der Zeichenzahl.

Damit sind die Antworten vorhersagbar — und du kannst dich auf das
konzentrieren, worum es wirklich geht: den Code drumherum.
"""

import json
import re


# ----------------------------------------------------------------------
# Fehlerklassen — heissen genauso wie bei echten Anbietern
# ----------------------------------------------------------------------

class APIError(Exception):
    """Oberklasse fuer alle Fehler dieser API."""


class RateLimitError(APIError):
    """Zu viele Anfragen in zu kurzer Zeit."""


class AuthenticationError(APIError):
    """API-Schluessel fehlt oder ist ungueltig."""


# ----------------------------------------------------------------------
# Antwort-Objekte — gleiche Struktur wie bei der echten API
# ----------------------------------------------------------------------

class TextBlock:
    def __init__(self, text):
        self.type = "text"
        self.text = text

    def __repr__(self):
        return f"TextBlock(text={self.text!r})"


class ToolUseBlock:
    def __init__(self, name, eingabe):
        self.type = "tool_use"
        self.id = "toolu_demo_1"
        self.name = name
        self.input = eingabe

    def __repr__(self):
        return f"ToolUseBlock(name={self.name!r}, input={self.input!r})"


class Usage:
    def __init__(self, eingabe_tokens, ausgabe_tokens):
        self.input_tokens = eingabe_tokens
        self.output_tokens = ausgabe_tokens

    def __repr__(self):
        return f"Usage(input_tokens={self.input_tokens}, output_tokens={self.output_tokens})"


class Message:
    def __init__(self, content, stop_reason="end_turn", usage=None, model="claude-demo-1"):
        self.id = "msg_demo"
        self.role = "assistant"
        self.content = content
        self.stop_reason = stop_reason
        self.model = model
        self.usage = usage or Usage(0, 0)

    def __repr__(self):
        return f"Message(stop_reason={self.stop_reason!r}, content={self.content!r})"


# ----------------------------------------------------------------------
# Tokens
# ----------------------------------------------------------------------

def zaehle_tokens(text):
    """Grobe Schaetzung: ~4 Zeichen sind ein Token. Echte Modelle rechnen
    feiner, aber die Groessenordnung stimmt."""
    return max(1, round(len(text) / 4))


# ----------------------------------------------------------------------
# Die "Denkregeln" des simulierten Modells
# ----------------------------------------------------------------------

HAUPTSTAEDTE = {
    "frankreich": "Paris",
    "deutschland": "Berlin",
    "italien": "Rom",
    "spanien": "Madrid",
    "polen": "Warschau",
}

POSITIV = ["gut", "super", "toll", "klasse", "prima", "liebe", "danke", "perfekt"]
NEGATIV = ["schlecht", "mies", "kaputt", "aerger", "problem", "nie", "schrecklich"]


def _antwort_text(nachricht, system):
    text = nachricht.lower()
    sys_text = (system or "").lower()

    # Regel 1: JSON gewuenscht
    if "json" in sys_text:
        stimmung = "neutral"
        if any(w in text for w in POSITIV):
            stimmung = "positiv"
        elif any(w in text for w in NEGATIV):
            stimmung = "negativ"
        return json.dumps({
            "stimmung": stimmung,
            "zeichen": len(nachricht),
            "sprache": "de",
        }, ensure_ascii=False)

    # Regel 2: Hauptstadt
    if "hauptstadt" in text:
        for land, stadt in HAUPTSTAEDTE.items():
            if land in text:
                return stadt
        return "Das Land kenne ich nicht."

    # Regel 3: Zusammenfassen
    if "fasse" in text or "zusammen" in text:
        saetze = re.split(r"(?<=[.!?])\s+", nachricht.strip())
        inhalt = [s for s in saetze if not ("fasse" in s.lower() or "zusammen" in s.lower())]
        return inhalt[0] if inhalt else nachricht.strip()

    # Regel 4: Standard
    return f"Verstanden. Deine Nachricht hat {len(nachricht)} Zeichen."


# ----------------------------------------------------------------------
# Der Client
# ----------------------------------------------------------------------

class _Messages:
    def __init__(self, client):
        self._client = client

    def create(self, model="claude-demo-1", max_tokens=1024, messages=None,
               system=None, temperature=1.0, tools=None, simuliere_fehler=False):
        """Ein Aufruf des (simulierten) Modells.

        messages: Liste von {"role": "user"|"assistant", "content": "..."}
        system:   Anweisung, WIE geantwortet werden soll
        tools:    Liste von Werkzeugen, die das Modell aufrufen darf
        simuliere_fehler: laesst die ersten zwei Aufrufe scheitern (fuer Retry-Uebungen)
        """
        if not self._client.api_key:
            raise AuthenticationError("Kein API-Schluessel gesetzt.")

        if simuliere_fehler:
            self._client._fehlversuche += 1
            if self._client._fehlversuche <= 2:
                raise RateLimitError(
                    f"Rate limit erreicht (Versuch {self._client._fehlversuche} von 3)."
                )

        messages = messages or []
        letzte = ""
        for m in messages:
            if m.get("role") == "user":
                letzte = m.get("content", "")

        eingabe_tokens = zaehle_tokens((system or "") + " ".join(
            m.get("content", "") for m in messages
        ))

        # Werkzeug-Aufruf: das Modell "entscheidet" sich fuer ein Tool,
        # wenn eins angeboten wird und die Nachricht eine Rechnung enthaelt.
        if tools:
            zahlen = re.findall(r"-?\d+(?:\.\d+)?", letzte)
            if len(zahlen) >= 2:
                werkzeug = tools[0]["name"]
                block = ToolUseBlock(werkzeug, {"a": float(zahlen[0]), "b": float(zahlen[1])})
                return Message([block], stop_reason="tool_use",
                               usage=Usage(eingabe_tokens, 15), model=model)

        text = _antwort_text(letzte, system)

        # max_tokens ernst nehmen: zu lange Antworten werden abgeschnitten
        stop = "end_turn"
        if zaehle_tokens(text) > max_tokens:
            text = text[: max_tokens * 4]
            stop = "max_tokens"

        return Message([TextBlock(text)], stop_reason=stop,
                       usage=Usage(eingabe_tokens, zaehle_tokens(text)), model=model)


class Client:
    """Ersetze das spaeter durch anthropic.Anthropic() — der Rest bleibt gleich."""

    def __init__(self, api_key="demo-schluessel"):
        self.api_key = api_key
        self._fehlversuche = 0
        self.messages = _Messages(self)

    def zuruecksetzen(self):
        self._fehlversuche = 0


# ----------------------------------------------------------------------
# Embeddings — Text als Zahlenliste
# ----------------------------------------------------------------------

WORTSCHATZ = [
    "python", "code", "programm", "funktion", "fehler", "variable",
    "daten", "tabelle", "liste", "datei", "csv", "json",
    "modell", "ki", "prompt", "token", "api", "antwort",
    "hund", "katze", "tier", "futter", "garten", "wetter",
    "kaffee", "milch", "brot", "preis", "einkauf", "rezept",
]


def embedde(text):
    """Wandelt Text in eine Zahlenliste um (einen 'Vektor').

    Echte Embedding-Modelle nutzen Tausende Dimensionen und erfassen
    Bedeutung. Hier zaehlen wir schlicht bekannte Woerter — das Prinzip
    'aehnlicher Text = aehnliche Zahlen' ist aber genau dasselbe.
    """
    worte = re.findall(r"[a-zaeoeuess]+", text.lower())
    return [float(worte.count(w)) for w in WORTSCHATZ]


def aehnlichkeit(a, b):
    """Kosinus-Aehnlichkeit: 1.0 = identisch, 0.0 = nichts gemeinsam."""
    punkt = sum(x * y for x, y in zip(a, b))
    laenge_a = sum(x * x for x in a) ** 0.5
    laenge_b = sum(y * y for y in b) ** 0.5
    if laenge_a == 0 or laenge_b == 0:
        return 0.0
    return round(punkt / (laenge_a * laenge_b), 3)
