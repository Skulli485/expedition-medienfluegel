# Phase 1 · Auftragsanalyse OPERATION FLÜGELBAU (Notizdatei, keine Aufgaben-Datei)

Diese Datei ist eine reine Arbeitsnotiz aus der Analyse der fünf Aufgaben-Dateien.
Sie ersetzt keine der Original-Dateien und ist nicht Teil der Abgabe.

## Die vier Stationen

| # | Datei | Ziel | Done-Kriterium |
|---|---|---|---|
| 1 | `auftrag_briefing.html` | Auftrag verstehen: Brief lesen, vier technische Forderungen erkennen, Gutachten zur aktuellen Bau-Grenze annehmen | Gutachten in einem Satz wiedergeben können |
| 2 | `expedition_medienfluegel.html` | Prototyp mit drei Sälen von Hand bauen, seine Grenzen (3 Risse) selbst im Browser beobachten und dokumentieren | Vue DevTools zeigt den Komponentenbaum; drei Befund-Zettel liegen im Projekt |
| 3 | `selbstcheck_inventur.html` | 15-Karten-Selbstcheck zu ref/computed/watch, Props/Emits, Composables, Datengrenze, heutiger Expedition; Sortierübung Koffer/Weiche | Inventurbericht kopiert |
| 4 | `wochenkarte_fluegelbau.html` | Die vier Räume der Woche kennenlernen (Di–Fr) | Alle vier Räume „beleuchtet", drei Abschluss-Haken gesetzt |

## Dateien, die in Station 2 entstehen/geändert werden

- `expedition-medienfluegel/` — neues Vite-Vue-Projekt, per Bun (`bun create vite . --template vue`)
- `src/App.vue` — aufgeräumt (Demo-Inhalt raus, nur Überschrift „Expedition Medienflügel"), danach mit `currentSaal`-Ref und Bestand-Import
- `src/bestand.js` — neu, Daten exakt aus `expedition_medienfluegel.html` (Abschnitt D) übernommen, 9 Datensätze
- `src/components/SaalSerien.vue`, `SaalDokumentation.vue`, `SaalArchivkeller.vue` — neu, je < 40 Zeilen, Karten nur als Props
- `befunde.md` — neu, drei Befund-Zettel zu den drei Rissen
- lokaler Git-Commit am Ende (kein Push)

## Manuelle Schritte (User im Browser/Terminal)

- Vue DevTools Browser-Erweiterung installieren (keine Projektpakete dafür)
- Dev-Server im Browser öffnen, Komponentenbaum in DevTools ansehen
- Drei Risse selbst im Archivkeller ausprobieren (F5-Reload, Browser-Zurück, Link teilen/neuer Tab) und das beobachtete Verhalten mitteilen — „Beobachtet" in `befunde.md` wird nur nach Bestätigung eingetragen
- Station 3 (15-Karten-Selbstcheck) und Station 4 (Wochenkarte, vier Räume + drei Haken) bedient/beantwortet der User selbst

## Verpflichtend vs. freiwillig

- **Verpflichtend:** Abschnitte A–G in Station 2 (Regeln, Werkzeugwand, Basislager, Bestand, drei Säle, drei Risse, Bericht+Commit); Stationen 1, 3, 4 komplett
- **Freiwillig (Kür, je ~10 Min):** Kür 1 „Live-Bestand" (TVMaze-API live ansehen, nichts bauen); Kür 2 „Störung" (Agent baut bewusst einen Fehler ein, User diagnostiziert mit DevTools)

## Gutachten aus Station 1 — in einem Satz

Alle vier Symptome (Adresse ohne Information, ein Vorhang statt mehrerer Ansichten, von Hand durchgereichter Bestand, zerrissene Ladeanzeige) haben denselben Ursprung: verstreuter Zustand ohne festen Ort — die eigentliche Baustelle ist also nicht die Oberfläche, sondern die Frage, wo der Zustand wohnt und wem er gehört.

## Die vier technischen Forderungen des Auftraggebers

1. **Eigene Adresse für jeden Saal und jede Karte** — Besucher sollen eine Ansicht notieren und weitergeben können (heute: eine einzige URL für alles).
2. **Mehrere unabhängig begehbare Säle** — statt einer Ansicht mit Zeigen/Verstecken (Vorhangsystem).
3. **Ein gemeinsamer Bestand** für alle Säle — statt von Hand durch jede Tür gereichter Props.
4. **Ein gemeinsamer Besitzer des Lade- und Fehlerstatus** — statt dass jeder Saal seinen eigenen `isLoading`/`isError` führt und dadurch widersprüchliche Zustände zeigen kann.

Der heutige Prototyp löst bewusst nur Teile von Punkt 2 und 3 (drei echte Komponenten, gemeinsamer Bestand über Props). Punkt 1 (Adressen) und Punkt 4 (gemeinsamer Lade-/Fehlerstatus) bleiben offen — daraus entstehen die drei Risse in Abschnitt F. Laut Wochenkarte kommen dafür morgen `vue-router` (Di) und `Pinia` (Mi) — heute *nicht* installieren.

## Harte Regeln (Reminder für mich selbst)

- Keine Router-/Store-/UI-Bibliotheken installieren, insbesondere kein `vue-router`, kein `pinia`
- Kein `provide/inject` statt Props
- Bestand zentral in `App.vue` (Import aus `src/bestand.js`)
- Saal-Komponenten bekommen Daten ausschließlich als Props, keine eigene Bestand-Kopie
- `currentSaal` ausschließlich als Ref in `App.vue`
- Jede Saal-Komponente < 40 Zeilen
- Keine Änderung an `vite.config` ohne zwingenden Grund
- Kein Push, Commit bleibt lokal
- Aufgaben-Dateien (`missionskarte.md`, `auftrag_briefing.html`, `expedition_medienfluegel.html`, `selbstcheck_inventur.html`, `wochenkarte_fluegelbau.html`) nicht verändern
