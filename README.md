# Ticket-Liste

Kandidaten-Aufgabe. Das Scaffolding steht, die Daten liegen in `src/data/tickets.ts`.

## Aufgabe

Baue eine Ticket-Liste mit Textfilter, Sortierung und Seitenumbruch (Pagination).

Entscheidend: Der aktuelle Zustand der Ansicht muss teilbar und deep-linkbar sein.

- Kopiere ich die URL und öffne sie in einem anderen Tab, sehe ich exakt dieselbe
  gefilterte, sortierte, paginierte Seite.
- Ein Reload behält die Ansicht.
- Vor und Zurück im Browser funktionieren.

Wie du das schneidest, ist deine Entscheidung. Wenn Zeit bleibt, schreib einen Test
fuer den Teil, den du fuer am fehleranfaelligsten haeltst.

## Rahmen

Du darfst den Agenten (Claude Code) frei nutzen. Wichtig ist nicht, dass du selbst
tippst, sondern dass du am Ende jede Architekturentscheidung im Code als deine
vertreten kannst. Was der Agent entscheidet und dir nicht passt, aenderst du.

## Befehle

```
npm install
npm run dev      # http://localhost:5173
npm run test     # Vitest
npm run e2e      # Playwright (vorher: npx playwright install)
npm run lint
```
