/* ============================================================
   router.js — Adresszeile als Zustand

   #/            Startseite
   #/spick       Spickzettel
   #/l/prog-3    Lektion
   ============================================================ */

const hoerer = new Set();

export function aktuelleRoute() {
  const roh = (location.hash || '#/').replace(/^#/, '');
  const teile = roh.split('/').filter(Boolean);

  if (teile[0] === 'l' && teile[1]) return { name: 'lektion', id: teile[1] };
  if (teile[0] === 'spick') return { name: 'spick' };
  return { name: 'start' };
}

export function geheZu(pfad) {
  if (location.hash === '#' + pfad) {
    hoerer.forEach((f) => f(aktuelleRoute()));   // gleiche Route: trotzdem neu zeichnen
    return;
  }
  location.hash = pfad;
}

export function zurLektion(id) { geheZu(`/l/${id}`); }
export function zurStartseite() { geheZu('/'); }
export function zumSpickzettel() { geheZu('/spick'); }

export function beiRouteWechsel(rueckruf) {
  hoerer.add(rueckruf);
  window.addEventListener('hashchange', () => rueckruf(aktuelleRoute()));
}
