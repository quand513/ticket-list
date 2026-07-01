# Moderator — nur für dich

Dieses Dokument liegt bewusst nur auf dem `solution`-Branch. Es darf nicht in den
Baum, in dem der Kandidat mit dem Agenten arbeitet, sonst liest sein Claude Code die
Lösung mit.

## Die eine Architekturfrage

Wo lebt die Wahrheit? Die saubere Antwort: die URL ist die einzige Quelle, die Liste
ist eine reine Funktion von `route.query`. Ein Schreibpfad (`router.push`), kein
zweiter Watcher, nichts zu synchronisieren. Der Gegenspieler ist lokaler State
(`ref`s oder Pinia) plus bidirektionale Sync zwischen State und URL — das führt zu
Ping-Pong-Loops, Guards als Symptomkur und Desync bei Back-Button oder extern
reingepasteter URL.

Siehe `src/composables/useTicketQuery.ts`:
- `deriveTicketView` ist die reine Ableitung (kein Vue, kein Router) — das ist der
  testbare Kern.
- `parseQuery` behandelt die URL als nicht vertrauenswürdige Eingabe.
- `useTicketQuery` ist nur reaktiver Glue: `computed` aus `route.query`, Schreiben via
  `router.push`. Kein eigener View-State.

## 30-Minuten-Ablauf

1. ~3 min Plan, bevor der Agent tippt. Benennt er die Quelle der Wahrheit von selbst?
2. ~15 min erste lauffähige Version. Baut er zuerst einen Harness (fehlschlagender
   Test / Lint-Regeln), liest er das Diff, steuert er präzise nach?
3. ~Min 20 die Kurve (unten).
4. Rest: Gespräch. Zeig auf zwei, drei Stellen im generierten Code und frag: deine
   Entscheidung oder die des Agenten, und warum so?

## Die Kurve (ca. Minute 20)

"Es kommt ein zweites Bedienelement dazu — eine Status-Schnellauswahl in der Kopfzeile,
außerhalb der Liste, die denselben Filter setzt. Beide müssen konsistent bleiben."

Bei URL-als-Wahrheit ist das geschenkt: das neue Element liest denselben Query und
pusht dorthin. Skizze:

```vue
<!-- StatusHeader.vue -->
<script setup lang="ts">
import { useTicketQuery } from '@/composables/useTicketQuery'
const { params, setQuery } = useTicketQuery()
// liest dieselbe Wahrheit, schreibt in denselben Pfad — keine Sync noetig
</script>
```

Wer lokalen State hält, muss jetzt zwei Stellen synchron halten und spürt den Schmerz
live. Beides ist ein Signal. Bei der sauberen Lösung nachfragen, *warum* es so billig
war.

## Worauf du achtest

Agenten-Führung (gilt für jede Aufgabe):
- Spezifiziert er die harten Anforderungen als Constraints, oder promptet er vage und
  nimmt, was kommt?
- Baut er zuerst den Harness und nutzt den Test als Spezifikation?
- Liest er das Diff wirklich und lehnt ab, was seinem Standard nicht genügt? (Das ist
  Dark-Factory-Kompetenz in klein.)
- Wie präzise korrigiert er? "Zieh das in ein Composable mit reiner Ableitung" vs.
  "mach das mal besser".
- Verifiziert er selbst (Tests laufen lassen, Back-Button klicken) statt dem Agenten
  zu glauben?

Aufgabenspezifisch:
- Benennt er die Quelle der Wahrheit im Plan?
- Erkennt er bidirektionalen Sync im Diff, falls der Agent ihn baut?
- Bleibt die Ansicht eine reine Funktion von `route.query`?
- Behandelt er die URL als nicht vertrauenswürdig (page=999, sort=quatsch)?
- Testet er die reine Ableitung als Unit-Test, Deep-Link/Reload/Back per E2E?

Rote Flaggen: bidirektionaler Sync bleibt drin und unbemerkt; State parallel in Pinia
UND URL ohne klare Wahrheit; kann nicht sagen, warum eine einzige Quelle wichtig ist;
akzeptiert Code, den er nicht gelesen hat; testet Reload/Back nie.

Grüne Flaggen: behandelt den Agenten wie einen schnellen Junior — spezifiziert klar,
reviewt hart, korrigiert präzise, verifiziert selbst, verteidigt am Ende jede
Entscheidung als seine, obwohl der Agent getippt hat.

## Verifikation der Referenz

```
npm install
npm run test    # Unit-Tests auf der Ableitung, grün
npm run dev     # manuell: URL mit ?q=&sort=&page= teilen, Reload, Back
```
