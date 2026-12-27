# 14 · Maison Riveclaire

**3D-Wohnung mit freiem Gang**  
Swisseroo · Joss Schürmann · Technische Übergabe · 27. Dezember 2026

Eintritt über die Wohnungstür. Die vier Szenen, Türblätter, Spiegel und Kollisionsdaten liegen lokal vor. Zum Test ist kein Upload nötig.

## 1 · Start und Bestand

| Punkt | Übergabestand |
| --- | --- |
| Lokale Adresse bei festem Port | `http://127.0.0.1:4400/tour/maison-riveclaire` |
| Ordner und Katalog | `source/apartment/` und `manifests/apartment.json` |
| Bestand | 56 Dateien · 124’210’430 Byte ohne gemeinsame Startdateien |
| Sprachen | Deutsch (Schweiz) als Standard, Französisch, Italienisch, Englisch |
| Paket | `Swisseroo-14-19.zip`, vollständig entpacken |
| Voraussetzungen | Node.js ab Version 22, aktueller Chrome oder Edge. Für 3D die Grafikbeschleunigung einschalten. |

Unter Windows `Start-Windows.cmd`, auf dem Mac `Start-Mac.command` öffnen. Das Terminal geöffnet lassen. Die automatisch vergebene Adresse steht im Terminal. Dort im Portfolio **Maison Riveclaire** anklicken. Die HTML-Dateien in `source` nicht mit Doppelklick starten. Bei einer Kombination mit älteren Versionen zuerst eine separate Kopie anlegen. Die vorhandenen `source`-Unterordner der alten Projekte in den neuen Startordner übernehmen. Alte Steuerdateien nicht über die neue Version schreiben.

Für einen festen Port PowerShell im entpackten Ordner `Swisseroo` öffnen. Die folgenden Befehle prüfen die Dateien und starten die lokale Anwendung.

```powershell
node install.mjs --verify apartment
node verify-collection.mjs apartment
$env:PORT = "4400"
node preview.mjs --offline --open
```

Auf macOS oder Linux lautet der Startbefehl `PORT=4400 node preview.mjs --offline --open`. Mit Ctrl+C beenden. Ist der Port belegt, die Portvorgabe weglassen. Der Server bindet sich an die lokale Loopback-Adresse. Einstieg über `/apartment/?lang=en` im inneren Viewer. Der Sprachschalter der oberen Leiste steuert die Anzeigesprache unabhängig vom englischen Ausgangstext.

## 2 · Rundgang bedienen

Der Start im Entrée entspricht Szene A. Ziehen dreht den Blick. Per Klick auf den Boden oder mit den Bewegungstasten geht man durch die Wohnung. Das Mausrad ändert den Bildausschnitt. Die Schaltfläche **Rundgang** übernimmt die Kamera, **Stopp** gibt sie wieder frei. **Details** blendet die Materialpunkte ein oder aus. Bei schmalen Bildschirmen bleiben Symbole sichtbar, die Beschriftungen können eingeklappt sein.

Das Zimmer-Menü in der oberen Leiste lädt einen anderen Startpunkt direkt. Für einen durchgehenden Weg die Tür im Raum benutzen. **Teilen** erzeugt eine Adresse auf dem laufenden Rechner. Sie kann Blickrichtung und Raum enthalten. Eine Adresse mit `127.0.0.1` kann niemand auf einem anderen Gerät öffnen.

## 3 · Aufbau und Kameradaten

Die Ausgangsseite zeigt einen Dienst für verpackte 3ds-Max-Szenen. Der eigentliche Rundgang läuft unter einer eigenen Adresse. Die ausgelieferte Anwendung wählt die Variante `mirror`. Ihre Laufzeit meldet SuperSplat Viewer 1.37.0 und PlayCanvas 2.23.0. Die Szene ist eine Sammlung von 3D-Gaussian-Splats. Freie Bewegung erzeugt Parallaxe. Separate Volumen bestimmen die begehbaren Flächen. Die englische Kundenansicht liefert die Textvorlagen für die vier Sprachen.

| Szene | Inhalt und Datei relativ zu `rooms/` | Splats in der Hauptdatei | Kamera zum Start |
| --- | --- | ---: | --- |
| A | Entrée, Wohnen und Küche · `mirror/room.m60k.sog` | 1’500’000 | −9,60 / 1,95 / −2,15 |
| B | Jugendzimmer · `B/room.sog` | 1’487’553 | 21,90 / 2,03 / −2,07 |
| C | Schlafzimmer · `C/room.v2.sog` | 1’484’348 | 25,49 / 1,71 / 0,29 |
| D | Bad und Reduit · `D/room.sog` | 2’371’493 | 26,00 / 1,60 / 2,30 |

Die vier Hauptdateien enthalten zusammen 6’843’394 Splats. Die Zahl stammt aus `meta.json` in den SOG-Archiven. Türblätter sind separat. Die Marketingangabe zu Polygonen der Entwurfsszene bezeichnet eine andere Messgrösse. Alle Startkameras haben 85° Sichtfeld. In A zielt die Kamera auf `[-9.85, 1.8, 1.0]`. Jede Szene hat ein eigenes Koordinatensystem. Ein direktes Interpolieren zwischen A und B würde die Kamera aus der Szene führen.

1. `index.html` übergibt die Startparameter an `startTour` in `index.js`. `planTour` löst Raum, Blick, Zone und SOG auf. `?webgl=1` wählt WebGL. Sonst versucht der Viewer zuerst WebGPU.
2. `rooms/*/collision*.voxel.json` enthält Grenzen und Rasterweite. Die zugehörige BIN enthält die Belegung. Die fünf Raster haben 0,05 m Zellweite. D verwendet zwei Teilbereiche. Die Metadaten nennen splat-transform 3.10.1 bis 3.10.3.
3. Je Raum beschreibt ein Türpaar die Verbindung. Die Einträge `A-B` und `B-A` verweisen aufeinander. Weitere Paare verbinden A mit C sowie A mit D-1 und D-2. Die Türdateien liefern Drehachse, Maske, Türblatt und Position auf der anderen Seite. `rooms/mirror/mirror*.json` und sieben lokale JPG-Panoramen liefern die Reflexionen. Die Küchenmetadaten beschreiben die Achsabbildung aus Max als `(x, −z, y)`.
4. Die Türanimation schwenkt bei Bedarf 0,30 s ein, öffnet 0,90 s und hält ab 0,60 s ein Bild für den Übergang fest. Der Zoom läuft 0,55 s bei Faktor 0,14 zusätzlich und 5 px Unschärfe. Aus- und Einblendung dauern 0,40 und 0,70 s. Unter der Blende wartet die Anwendung auf die Sortierung der neuen Szene.
5. `HOTSPOTS` beschreibt 21 Punkte. `GUIDED_START` enthält Position und Blickziel, `GUIDED` die Kamerabewegungen, Pausen und Türen. Die Route verbindet A → B → A → C → A → D → A. Das Reduit gehört zum freien Rundgang. Die Logik benötigt für diese Kamerafahrten kein MP4.

## 4 · Pflege und Austausch

Für einen neuen Infopunkt Raumkennung, Position, Titel und Beschreibung in einer eigenen Arbeitskopie des `HOTSPOTS`-Blocks ergänzen. Den Sprachschlüssel für jedes neue Textfeld erfassen. Bei D den richtigen Kollisionsbereich mitgeben. In der lokalen Rohansicht `/apartment/?lang=en&webgl&tourdebug` kann man im Entwicklungsbrowser `tour.currentRoom` und `tour.pose()` lesen. Das ist die eingebaute Diagnose des ausgelieferten Viewers. Bei neuen Kamerafahrten die Werte desselben Raums verwenden und die Szene erst über den Türschritt wechseln.

Komplette Räume immer mit SOG, Kollision, Türen, Kamera und Spiegeln austauschen. Ein neues SOG allein verschiebt sonst die Wände relativ zu den Laufwegen. Für eigene Inhalte zuerst in einem separaten Ordner kalibrieren. Für einen visuellen Vergleich die Fronten und die Position des Türgriffs beim Öffnen sowie nach der Rückkehr prüfen.

## 5 · Prüfung und Grenzen

- **Nachgewiesen** sind vier geladene Szenen, alle 21 Beschriftungen, sechs erfolgreiche automatische Türwechsel und die Abschlusskarte. Für den gesamten Streckentest wurde nur im Testbrowser die Simulationszeit erhöht. Ein weiterer Durchgang prüfte Start auf Deutsch, Umschaltung im laufenden Rundgang und Stopp auf Französisch.
- **Bei schwarzem Bild** WebGL mit `?webgl=1` testen, GPU-Beschleunigung prüfen und Speicher durch Schliessen weiterer Touren freigeben. Die vier Hauptdateien belegen zusammen rund 104,46 MB vor der Dekodierung. D benötigt am meisten Speicher. Für eine niedrigere Zielmenge lässt der lokale Einstieg zusätzlich etwa `?webgl=1&budget=300000` zu. Die tatsächliche Wirkung hängt vom Renderer ab.
- **Bei blockierter Tür** an die Tür herantreten, sie in die Bildschirmmitte nehmen und die richtige Seite der Verbindung prüfen. Bei fehlenden Spiegeln die drei JSON-Dateien und zugehörigen Panoramen im Netzwerkprotokoll prüfen.
- **Nicht enthalten** sind der Uploaddienst, die 3ds-Max-Arbeitsdatei, Trainingsbilder und proprietäre Exportwerkzeuge. Auch die im Code optional erwähnten HQ-PLY-Dateien für B, C und D waren beim Abruf nicht verfügbar. Sie sind im normalen Mirror-Modus deaktiviert. Headset, echte Mobilgeräte und WebGPU auf dedizierter Hardware wurden nicht abgenommen.
- **Quellenlage** Die öffentlich sichtbaren Daten belegen den beschriebenen Viewer. Ein bestimmter Trainingsbefehl, Claude-Code-Prompt, Blender-MCP-Ablauf oder ein Videomodell lässt sich daraus nicht ableiten.

## 6 · Sprachen und Anzeige

Die Leiste bietet **DE**, **FR**, **IT** und **EN**. Ein Sprachparameter wie `/tour/maison-riveclaire?lang=fr` hat beim Öffnen Vorrang. Ohne Parameter greift die am selben lokalen Server gespeicherte Wahl, beim ersten Start Deutsch. Ein anderer Port hat einen eigenen Browserspeicher. Ein Sprachwechsel in derselben Ansicht lädt die Seite nicht neu. Der Wechsel einer Szene oder der Aufruf der externen Vorschau ist davon unabhängig.

- `identity.mjs` führt Projektnamen, Firma und Ansprechpartner. Eine Namensänderung kann die Adresse ändern. `projects.mjs` führt Kennung, Titelbild und Reihenfolge. Alte technische Dateinamen nur mit allen Verweisen ändern.
- `collection.mjs` passt die ausgelieferte Seite im Arbeitsspeicher an. `toolbar.css` gestaltet den Rahmen. `language.js` verarbeitet sichtbare Texte und Attribute, auch wenn der Viewer sie nachträglich einfügt. `locales.json` hat 733 gemeinsame Schlüssel. Die Liste je Schlüssel hat die Reihenfolge Deutsch, Französisch, Italienisch. Die englische Ausgangsform kommt aus der Seite.
- Im lokalen inneren Dokument in der Browserkonsole `SwLocale.key("English source label")` aufrufen. Bei Texten über 44 Zeichen wird eine Kennung mit `@` erzeugt. Vor jeder Änderung Leerzeichen und Satzzeichen des englischen Ausgangstextes abgleichen. Die drei Übersetzungen ergänzen, Server neu starten und über alle vier Tasten testen. Bei geänderten Langtexten die neue Kennung bilden. Kurze Labels lassen sich direkt im Katalog finden.
- Eingebettete Schriftzüge in Bildern, fremde Webseiten, technische IDs, Produktnamen und Diagnoseinformationen sind vom Übersetzungsumfang ausgenommen. Namen in der Oberfläche bezeichnen die Präsentation. Die Quellen bleiben für die technische Nachverfolgung erhalten.

## 7 · Wartung, Einbettung und Rückkehr zum geprüften Stand

`preview.mjs` bedient die Ansichten. `install.mjs` prüft vorhandene Dateien gegen SHA-256 und lädt bei einem Start ohne `--verify` fehlende Dateien aus dem projektspezifischen Katalog. Für dieses Projekt lautet der Einzelaufruf `node install.mjs apartment`. Das vollständige GitHub-Startpaket enthält die Kataloge aller 19 Einträge. Die Erweiterung enthält die lokalen Medien für die sechs neuen Einträge und benötigt für deren lokale Inhalte keinen zusätzlichen Download.

Die folgende Einbettung funktioniert auf demselben Rechner mit dem festgelegten Port. Bei einer externen Bereitstellung müssen Serverpfade, iframe-Freigaben und Medienrechte separat geprüft werden. Den lokalen Server nicht direkt ins Internet öffnen.

```html
<iframe src="http://127.0.0.1:4400/tour/maison-riveclaire?lang=de"
  title="Maison Riveclaire" allow="autoplay; fullscreen; xr-spatial-tracking"
  style="width:100%;height:88vh;border:0"></iframe>
```

**Bei einer Störung** zuerst Neuinstallation und Bearbeitungen trennen. Den Server stoppen, den defekten Ordner zur Seite verschieben und das Paket frisch entpacken. Den Prüfaufruf aus Abschnitt 1 ausführen. Erst dann lokale Änderungen einzeln übernehmen. Eine abweichende Prüfsumme bei erneutem Download kann auch eine neue Version der Ursprungsdatei bedeuten. Keine abweichende Datei automatisch überschreiben. Bei eigenen Medien eine neue Version der Datei, des Katalogeintrags mit Bytezahl und SHA-256 sowie der Freigabe dokumentieren.

**Freigabeprüfung** Desktop und Mobilformat, erste Ansicht, jede Hauptinteraktion, deutsche Startsprache, Wechsel DE → FR → IT → EN → DE, Zurück-Navigation und Fehlerkonsole prüfen. Bei Ausgabe an Kunden die Rechte für Medien, Marken, Schriften und Software separat klären. Die lokale Prüfung ist keine Bestätigung der kommerziellen Nutzungsrechte oder der Richtigkeit von Immobilienangaben.

## 8 · Quellen und Nachweis

Die folgenden Adressen dienen der Überprüfung. Die exakten Abrufadressen, Dateigrössen und Prüfsummen des lokalen Bestands stehen in `manifests/apartment.json`. Die Angaben zum technischen Verhalten beruhen auf den ausgelieferten Browserdateien und lokalen Tests. Es wurde kein separates, eindeutig bestätigtes öffentliches Ursprungsrepository für dieses konkrete Projekt identifiziert.

- <https://dtwins-upload.netlify.app/>
- <https://dtwins-upload.netlify.app/assets/home-CwR9tiYX.js>
- <https://apartment-tour.website.yandexcloud.net/mirror/?lang=en>
- <https://apartment-tour.website.yandexcloud.net/mirror/index.js>
- <https://apartment-tour.website.yandexcloud.net/mirror/rooms/mirror/mirror.json>
- <https://apartment-tour.website.yandexcloud.net/mirror/rooms/mirror/collision.voxel.json>
- <https://apartment-tour.website.yandexcloud.net/mirror/rooms/mirror/door1.m60k.json>
- <https://github.com/playcanvas/supersplat-viewer>
- <https://github.com/playcanvas/splat-transform>
- <https://developer.playcanvas.com/user-manual/gaussian-splatting/formats/sog/>
