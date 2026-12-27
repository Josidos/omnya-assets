# Swisseroo · Projekte 28–39

**Joss Schürmann** · Lokale Vorführung · Stand 27.12.2026

## Schnellstart

1. Die Datei `Swisseroo-28-39.zip` und die 15 Dateien mit dem Präfix `Swisseroo-Medien-` in einen Ordner speichern. Falls Google Drive beim Herunterladen ein zusätzliches Sammelarchiv erstellt, dieses zuerst entpacken.
2. Nur `Swisseroo-28-39.zip` entpacken. Der daraus entstehende Ordner `Swisseroo` liegt neben den 15 geschlossenen Medienarchiven. Die Namen der ZIP-Dateien unverändert lassen. Im synchronisierten Drive alle Archive offline verfügbar machen.
3. [Node.js](https://nodejs.org/) 22 oder 24 verwenden. Windows startet über `Start-Windows.cmd`, macOS über `Start-Mac.command`. Für das Terminal im entpackten Ordner gilt der folgende Befehl.

```sh
node preview.mjs --offline --open
```

Das Fenster mit dem Server bleibt offen. Falls sich kein Browser öffnet, die dort angezeigte Adresse mit `127.0.0.1` kopieren. Mit Strg+C wird der Server beendet. Die Übersicht öffnet die Projekte in eigenen Tabs. Deutsch ist voreingestellt. Der Sprachwechsel im Projekt erhält den aktuellen Zustand.

## Projektverzeichnis

| Nr. | Projekt | Inhalt | Medienpakete |
|---|---|---|---|
| 28 | [Hagwerk Seeland](handovers/28-hagwerk-seeland.md) | Zaunbau und Reparatur | 28-1, 28-2 |
| 29 | [Klimaura](handovers/29-klimaura.md) | Heizung und Raumklima | 29-1 |
| 30 | [Folia Noir](handovers/30-folia-noir.md) | Scheibentönung und Folierung | 30-1, 30-2 |
| 31 | [Lac Brillant](handovers/31-lac-brillant.md) | Fahrzeugpflege und Versiegelung | 31-1 |
| 32 | [Firsthöhe](handovers/32-firsthohe.md) | Dachsanierung in Etappen | 32-1, 32-2 |
| 33 | [Alpenwirbel](handovers/33-alpenwirbel.md) | Freizeitpark und Fahrten | 33-1 |
| 34 | [Golfpark Lindenried](handovers/34-golfpark-lindenried.md) | Platzrundflug und Startzeiten | 34-1 |
| 35 | [Maison Optique](handovers/35-maison-optique.md) | Immobilienfotografie | 35-1, 35-2 |
| 36 | [Stromtal](handovers/36-stromtal.md) | Elektroinstallationen und E-Mobilität | 36-1 |
| 37 | [Acquaviva](handovers/37-acquaviva.md) | Poolbau und Lichtplanung | 37-1 |
| 38 | [Golfhöhe Waldrain](handovers/38-golfhohe-waldrain.md) | Drohnenflug und Clubhaus | 38-1 |
| 39 | [Tour Auralis](handovers/39-tour-auralis.md) | Etagen und Wohnungsrundgänge | Im Hauptarchiv |

Alle Pakete zusammen ergeben 14’426 Dateien des Browserstands. Die Medienarchive werden im selben Verzeichnis wie der entpackte Ordner, im Ordner selbst oder im Unterordner `Medien` erkannt. Beim Start vergleicht der Server die Prüfsummen der geschlossenen Pakete mit `packages.json`. Im Modus **Kompakt** werden für fehlende Bildfolgen die nächstgelegenen vorhandenen Einzelbilder gezeigt. Im Portfolio ersetzen Vorschaubilder fehlende Grossansichten. Die Schaltfläche **Kompakt** nennt die fehlenden Pakete. Zum Nachladen der Pakete den Server neu starten.

## Prüfen und warten

```sh
node preview.mjs --verify
node preview.mjs --verify 39
node wort.mjs 39 "Back to tower"
```

Die erste Prüfung deckt alle Projekte ab und sollte mit **14426 OK · 0 offen** enden. Die zweite prüft allein Tour Auralis. Das dritte Kommando liefert den Schlüssel für den Originaltext und die Übersetzungen. In `locales/` stehen zuerst Deutsch, Französisch und Italienisch, danach optional eine angepasste englische Fassung. Wiederkehrende Elemente und die Sprachwahl liegen in `localize.js` und `shell.html`.

Der Server nutzt getrennte Adressen auf dem lokalen Rechner. Für die Vorführung braucht es keine Paketinstallation, keine Zugangsdaten und keinen externen Dienst. Anfragen und Zahlungen bleiben simuliert. Für Formulare ausschliesslich fiktive Daten verwenden. Die ursprünglichen Währungen, Grössenangaben und geografischen Bezüge bleiben Beispielwerte. Die Übersetzungen enthalten maschinell übertragene Texte.

## Umfang und Grenzen

Elf Projekte nutzen ausgelieferte Next.js-Browserdateien und insgesamt 13’611 Einzelbilder für die Kamerafahrten. Die 211 Fotos von Maison Optique liegen zusätzlich jeweils als Vorschau und Grossansicht vor. Die elf Portfoliofilme sind als Standbilder vertreten. Die Wiedergabe ist über das [Originalportfolio](https://realestate.lynamupmedia.com/portfolio) erreichbar. Tour Auralis nutzt eine Fassade mit SVG-Flächen sowie zwei Grundrisse, sieben Räume und 18 stumme Übergangsclips. Das Hauptarchiv enthält alle Turmmedien.

Der GitHub-Ordner enthält die lokale Laufzeit, Sprachen, Projektliste und Anleitungen. Der private Programm- und Medienbestand wird über die ZIP-Dateien bereitgestellt. Für die Verwendung aus dem GitHub-Ordner zuerst `source/` und `checks.json` aus dem Hauptarchiv danebenlegen. Die ursprünglichen Entwickler-Repositories und Serverdienste sind nicht enthalten. Die neue Serie ist eigenständig. Das Startprogramm der älteren Projekte bleibt unverändert.

Die sichtbaren Projektnamen sind fiktiv. Swisseroo und Joss Schürmann bezeichnen die Vorführfassung. Belege und Dateipfade bleiben nachvollziehbar. Die technischen Unterlagen erteilen keine Freigabe für die Weiterveröffentlichung fremder Inhalte. Vor Livebetrieb Rechte, vertragliche Angaben, Übersetzungen, Preise und Verarbeitung von Kontaktdaten prüfen.

## Ablage

Die zwölf Übergaben liegen als Markdown unter `handovers/`. Das separate HTML-Handbuch hat einen Projektwähler, eine Kapitelnavigation und eine Druckansicht. In `Swisseroo-Quellen-28-39.txt` stehen zuerst die zwölf Adressen zum Kopieren und danach die Ressourcen pro Projekt.
