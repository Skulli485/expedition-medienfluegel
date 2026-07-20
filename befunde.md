# Befunde · Expedition Medienflügel · Station 2

Drei dokumentierte Risse im heutigen Prototyp. „Beobachtet" wird erst final eingetragen,
nachdem der jeweilige Versuch im laufenden Browser bestätigt wurde.

## Riss 1: Reload

BEFUND #1 · Station 2
Was:        Archivkeller geöffnet, Seite mit F5 neu geladen, currentSaal in den DevTools kontrolliert.
Erwartet:   Der Arbeitsspeicher wird neu aufgebaut, currentSaal fällt auf den Startwert zurück, die Anwendung zeigt wieder den Startsaal.
Beobachtet: Die Seite lädt neu und landet wieder im Saal Serien, dem Startsaal.

## Riss 2: Browser-Zurück

BEFUND #2 · Station 2
Was:        Mehrfach zwischen den Sälen gewechselt, danach den Zurück-Knopf des Browsers gedrückt.
Erwartet:   Die Saalwechsel wurden nicht in der Browser-Historie gespeichert; der Browser wechselt nicht zum vorherigen Saal, sondern verlässt gegebenenfalls die Anwendung.
Beobachtet: Der Zurück-Knopf verlässt die Anwendung und landet auf der Startseite des Browsers, kein Saalwechsel wird zurückgenommen.

## Riss 3: Link teilen

BEFUND #3 · Station 2
Was:        Archivkeller geöffnet, aktuelle URL kopiert, URL in einem neuen privaten Fenster/Tab geöffnet.
Erwartet:   Die URL enthält den aktiven Saal nicht; die neue Sitzung öffnet den Startsaal statt des Archivkellers.
Beobachtet: Die neue Sitzung startet im Saal Serien, nicht im Archivkeller.
