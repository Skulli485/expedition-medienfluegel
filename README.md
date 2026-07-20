# Expedition Medienflügel

Prototyp aus dem W3-Wochenstart-Paket „OPERATION FLÜGELBAU" (Vue.js Deep Dive, Morphos GmbH).
Ein Archiv bekommt einen neuen Medienflügel mit drei Sälen — von Hand gebaut, ohne Router
oder Store, um bewusst an die Grenzen dieses Ansatzes zu stoßen.

## Was gebaut wurde

- **Drei Säle von Hand:** `SaalSerien`, `SaalDokumentation`, `SaalArchivkeller` zeigen je ihren
  Teil des Bestands als Karten. Der Bestand liegt zentral in `src/bestand.js` (32 Datensätze aus
  dem TVMaze-Katalog) und wird ausschließlich als Prop `karten` an die Säle gereicht.
- **Erweiterter Seriensaal:** Zusätzlich zum ursprünglichen Expeditionsbestand enthält der Saal
  Wednesday, Lucifer, Supernatural, Young Sheldon, Bones, Dr. House, Grey's Anatomy,
  Criminal Minds, The Big Bang Theory, The Mentalist, Person of Interest, The Blacklist,
  The Vampire Diaries, The Originals, NCIS, The King of Queens, S.W.A.T., Brooklyn Nine-Nine,
  One Piece, Dragon Ball und Fuller House. Unsere lebende Erde und Unsere wunderbaren
  Nationalparks ergänzen den Dokumentationssaal.
- **Saalwechsel:** eine `currentSaal`-Ref in `App.vue`, gesteuert über eine kleine Navigation mit
  drei Pill-Buttons (grüner Akzent, `aria-pressed` für den aktiven Saal).
- **Design:** eigene Anpassung der Saal-Navigation (abgerundete Pill-Buttons statt Standard-Buttons,
  Akzentfarbe `#42b883`) über `src/style.css`, sonst schlankes, unverändertes Vite-Scaffold.
- **Drei dokumentierte Risse** (`befunde.md`): Reload wirft `currentSaal` auf den Startwert zurück,
  der Zurück-Knopf des Browsers kennt keinen Saalwechsel, ein geteilter Link trägt den aktiven Saal
  nicht. Alle drei mit demselben Befund: der Zustand lebt nur im Speicher des Tabs, die Adresse
  trägt nichts davon.

## Bewusste Einschränkungen

Laut Aufgabenstellung heute ohne Bau-Bibliotheken: kein `vue-router`, kein Pinia, kein
`provide/inject` statt Props. Genau diese Lücke erzeugt die drei Risse — sie sind der Aufhänger für
die kommenden Tage der Woche (`vue-router` am Dienstag, Pinia am Mittwoch).

## Projektstruktur

```text
src/
├── App.vue                       Bestand, currentSaal-Ref, Saalwechsel
├── bestand.js                    32 Katalogkarten, aufgeteilt über das Feld saal
├── style.css                     Saal-Navigation, Karten-Grid
└── components/
    ├── SaalSerien.vue
    ├── SaalDokumentation.vue
    └── SaalArchivkeller.vue
befunde.md                        drei Befund-Zettel zu den drei Rissen
```

## Setup

```sh
bun install
bun dev
```

Build:

```sh
bun run build
```

## Entwicklung

Vue 3 `<script setup>` SFCs mit Vite. Mehr zur IDE-Unterstützung im
[Vue-Docs Scaling-up-Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).
