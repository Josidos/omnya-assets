# Swisseroo · Projekte 20 bis 27

Die acht Projektseiten stammen aus dem Astro-Stand [`74c750493991`](https://github.com/Josidos/omnya-assets/tree/74c7504939911f956fe5c6589dea05135c1a2293). Der lokale Server gibt vorab erzeugte Inhalte aus. Bilder, Videos, Schriften und die gemeinsam verwendete Gestaltung liegen im Paket unter `source/folios/`. Die zugehörigen Prüfsummen stehen in `manifests/folios.json`.

## Betrieb

Im Ordner `tours` des Forks beziehungsweise `Swisseroo` der ZIP mit Node.js ab Version 22 arbeiten.

```sh
node install.mjs folios
node verify-folios.mjs
node preview.mjs --offline --open
```

Der erste Schritt ist beim vollständig entpackten Archiv optional. Der Installer prüft jede vorhandene Datei und überschreibt keine abweichende Arbeitskopie. Für MP4-Dateien prüft er zunächst die Quelle des angegebenen GitHub-Stands. Danach übernimmt `visual.mjs` die H.264-Videopakete und korrigiert die Chunk-Offsets. Die Fassung im Paket enthält keine Tonspur. Die ursprünglichen Dateien im Fork bleiben erhalten. Der Extraktor ist für die hier erfassten Dateien mit konventionellen MP4-Tabellen ausgelegt. Er ist kein universeller Videokonverter.

## Datenpflege

| Pfad in diesem Ordner | Zweck |
|---|---|
| `entries.json` | Index, interner Schlüssel, Projektname, Quelle, Titelmotiv, Bild- und Filmzahl. Bei `titleCard` ist der erste Wert das Ende der Startkarte, der zweite der Beginn der Schlusskarte in Sekunden. Ein Nullwert als erste Zeit unterdrückt die Startkarte. |
| `alternatives.json` | Liste der englischen Bildschlüssel, beginnend mit dem Titelbild. |
| `labels.json` | Englischer Schlüssel mit den drei Übersetzungen DE, FR, IT. Neue Schlüssel auf Eindeutigkeit prüfen. |
| `captions.json` | Start in Sekunden, Ende in Sekunden, DE, FR, IT, EN. Für Projekt 25 werden die 19 redaktionell gekürzten Zeilen beim Sprachwechsel auch im pausierten Zustand ausgetauscht. |
| `routes.mjs` | Verknüpft die gerenderten Ausschnitte mit den Titeln, der Sprache, den lokalen Medien und den Bedienfunktionen. |
| `deck.css` | Gestaltung der lokalen Wiedergabeleiste, der Titelkarten und Untertitel. |
| `controls.ts` | Zusätzliche Mediensteuerung und Kontrolle der Bildposition beim schnellen Scrollen. |
| `prepare.mjs` | Erzeugt die acht Vorlagen in `pages/` sowie `player.js` aus der bestehenden Astro-Vorlage und den ursprünglichen TypeScript-Modulen. |

Bei Änderungen am Namen, Text oder den Zeitmarken genügt ein Neustart des lokalen Servers. Vor einer Anpassung eine separate Arbeitskopie anlegen. Für abweichende eigene Medien zuerst eine neue freigegebene Quelle festlegen. Anschliessend Dateigrösse, SHA-256 und die Gesamtsumme im Prüfkatalog aktualisieren. Bei MP4-Medien mit `track: picture` sind Quell- und Zielprüfsumme getrennt erfasst. Für gebrauchsfertige Dateien werden diese Felder `track` und `sourceSha256` weggelassen. Eine neue Bezugsdomain muss im Installer ausdrücklich eingetragen sein. Bereits veränderte Dateien können unabhängig vom Installer lokal mit `node preview.mjs --offline --open` betrachtet werden.

## Optionaler Neuaufbau der Seiten

Nur für eine Änderung der Vorlage oder der Playerlogik ist ein Build nötig. Die folgenden Befehle gelten ab der Wurzel des vollständigen GitHub-Forks mit den Ordnern `src`, `public` und `tours`. Dafür Node.js ab 22.12 und npm verwenden. Der Build wurde mit Node.js 24.24.0 getestet.

```sh
mkdir sw-build
cd sw-build
npm init -y
npm install --save-exact astro@7.3.5 esbuild@0.28.2 gsap@3.15.0 lenis@1.3.26
node ../tours/folios/prepare.mjs ..
cd ../tours
node verify-folios.mjs
```

Der Build erstellt ein temporäres Astro-Projekt. Es übernimmt die Bildwarteschlange aus `src/views/Project.astro`, die Originalkomponenten Frame, Clip und Arrow sowie die echten Bildmasse aus dem Medienverzeichnis. Der Seitenrahmen ist auf diese acht Projekte beschränkt. Die Komponenten der allgemeinen Studio-Website für Buchungen, Werbung und Analyse werden nicht benötigt. Bei einer Änderung der Reihenfolge die acht Schlusslinks neu testen. Das reine Offline-Paket enthält die generierten Ergebnisse. Für die erneute Kompilierung ist der vollständige Fork erforderlich.

## Grenzen und Rückkehr zum geprüften Stand

Alle Titel, Navigationsbezeichnungen und Bildbeschreibungen sind an die lokale Präsentation angepasst. In den Bilddateien enthaltene Beschriftungen und im Quellmaterial vorhandene Namenszüge können bei direkter Wiedergabe sichtbar sein. Die Präsentation enthält keine editierbaren Blender-Dateien. Keine Veröffentlichung der Projektmedien auf einem neuen öffentlichen Server wurde eingerichtet. Vor einer Veröffentlichung die Freigabe von Bildern, Videos und Schriften klären.

Für einen unveränderten Test das Archiv in einem separaten Ordner neu entpacken und die Prüfung erneut starten. Die ältere Villa Lärchenrain verwendet weiterhin ihre eigene Demo und ihren bisherigen Eintrag.
