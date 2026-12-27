# 17 · Tour Belrive

**Etagenwahl und Wohnungsrundgang**  
Swisseroo · Joss Schürmann · Technische Übergabe · 27. Dezember 2026

Die lokale Fassade bietet 29 auswählbare Geschosse. Die Etagen nutzen dieselben drei Panoramen. Der gezeigte Grundriss ist eine Musterwohnung.

## 1 · Start und Bestand

| Punkt | Übergabestand |
| --- | --- |
| Lokale Adresse bei festem Port | `http://127.0.0.1:4400/tour/tour-belrive` |
| Ordner und Katalog | `source/the-helix/` und `manifests/the-helix.json` |
| Bestand | 34 Dateien · 20’605’570 Byte ohne gemeinsame Startdateien |
| Sprachen | Deutsch (Schweiz) als Standard, Französisch, Italienisch, Englisch |
| Paket | `Swisseroo-14-19.zip`, vollständig entpacken |
| Voraussetzungen | Node.js ab Version 22, aktueller Chrome oder Edge. Für 3D die Grafikbeschleunigung einschalten. |

Unter Windows `Start-Windows.cmd`, auf dem Mac `Start-Mac.command` öffnen. Das Terminal geöffnet lassen. Die automatisch vergebene Adresse steht im Terminal. Dort im Portfolio **Tour Belrive** anklicken. Die HTML-Dateien in `source` nicht mit Doppelklick starten. Bei einer Kombination mit älteren Versionen zuerst eine separate Kopie anlegen. Die vorhandenen `source`-Unterordner der alten Projekte in den neuen Startordner übernehmen. Alte Steuerdateien nicht über die neue Version schreiben.

Für einen festen Port PowerShell im entpackten Ordner `Swisseroo` öffnen. Die folgenden Befehle prüfen die Dateien und starten die lokale Anwendung.

```powershell
node install.mjs --verify the-helix
node verify-collection.mjs the-helix
$env:PORT = "4400"
node preview.mjs --offline --open
```

Auf macOS oder Linux lautet der Startbefehl `PORT=4400 node preview.mjs --offline --open`. Mit Ctrl+C beenden. Ist der Port belegt, die Portvorgabe weglassen. Der Server bindet sich an die lokale Loopback-Adresse. Interne Anwendung unter `/the-helix/`. Interne Namen für Masken und Etagen beibehalten.

## 2 · Bedienung

Mit dem Tageszeitregler zwischen Abendsonne und Nacht wechseln. Die Etage beim Überfahren oder per Touch auswählen. Der erste Klick fährt auf die Fassade zu, der nächste führt durch die Tür in den Wohnbereich. Zimmer über die Punkte im Bild oder die Leiste wechseln. Ziehen dreht den Blick. Das Mausrad verändert den Bildwinkel. **Zum Turm** kehrt zur Auswahl zurück.

Die Nummern reichen von 2 bis 30, einschliesslich Attikawohnung auf Etage 30. Die 30 Fassadenbänder sind nicht gleichbedeutend mit 30 anklickbaren Objekten. Es gibt im erfassten Stand keine anwählbare Lobby und keine eigene Sky-Pool-Etage. Die Auswahl speichert die gewählte Nummer. Alle Etagen öffnen die gleiche Musterwohnung mit Wohnbereich, Schlafzimmer und Bad.

## 3 · Darstellung und Übergänge

| Element | Technischer Befund |
| --- | --- |
| Fassade | Zwei aufeinander registrierte Bilder plus hochaufgelöste Turmausschnitte. SVG-Pfade aus `media/floors.json` liefern Trefferzonen und Leuchtmasken. |
| Etagen | `levels[].pts` enthält normierte Eckpunkte. `lit` und `litN` bilden Fensterflächen bei Tag und Nacht ab. |
| Anflug | Im Standardmodus 3’200 ms, Faktor 4,2 am Desktop und 3,6 auf einem schmalen Hochformatbildschirm. Die Beschleunigung folgt `cubic-bezier(.42,0,.22,1)`. |
| Balkon | Die Nahaufnahme beginnt nach 1’900 ms. Eine zweite Bewegung öffnet die Innenansicht. |
| Panorama | Three.js r128, eigener Shader mit inverser Pannini-Projektion. Horizontaler Startwinkel 140°, Grenzen 60–150°, Projektionswert 1,5. |
| Tag und Nacht | Je ein Paar pro Zimmer sowie eigene Nachtbilder für Fassade und Balkon. Die Lichtmischung bewahrt die Blickrichtung. |

Der Anflug vergrössert ein Bild und blendet auf eine passende Nahaufnahme über. Der öffentlich ausgelieferte Standardpfad setzt `USE_REVEAL_CLIP=false` und enthält ein leeres `WALKS`-Objekt. Der Kommentar erwähnt ein verworfenes Kling-Experiment mit unruhiger Bewegung sowie eine Topaz-Vergrösserung. Die Front des 360°-Streifens wird als Anteil `3168/5576` beschrieben, die Rückseite als KI-Ergänzung. Modellversion, genaue Prompts und Projektdateien sind nicht belegt.

## 4 · Änderungen und Qualitätssicherung

1. `source/the-helix/index.html` enthält die Steuerung. Im Abschnitt `ROOMS` legen `pano`, `night` und `hots` die Bildpaare und die Verbindung zu anderen Räumen fest. `P360` definiert die Projektion. Für eine neue Tür den Zielraum zuerst anlegen und dann die normierten `u/v`-Werte auf der Vorderansicht messen.
2. `media/hero_day_hd.jpg` und `media/hero_night_hd.jpg` mit identischem Ausschnitt ersetzen. Für eine neue Fassade alle Tag- und Nachtmasken sowie die Ausschnitte `hero_*_tower.jpg` neu registrieren. Die Handyserie liegt in `media/phone/`. Sie repräsentiert einen anderen Bildausschnitt. Nach einer Änderung alle Formate testen.
3. Bei einem neuen Geschoss die bestehende Datenstruktur inklusive eindeutiger Nummer und Türziel verwenden. Für tatsächlich unterschiedliche Wohnungen muss die Zuordnung von Etage zu Raumsatz erweitert werden. Das Umbenennen eines Geschosses ändert die Wohnung nicht.
4. In den Panoramen Naht, Horizont und Lichtwechsel bei gedrehtem Blick prüfen. Für den Anflug das Fernbild auf die Balkonbrüstung ausrichten und am Übergang Geländer und Fensterrahmen vergleichen. Die dosierte Bildüberblendung ist für diesen Datenstand ausreichend.

## 5 · Abnahme und Grenzen

Die Tests haben alle 29 SVG-Flächen erfasst, eine Etage ausgewählt und bis zur Innenansicht durchlaufen. Die drei Räume wurden aufgerufen. Zusätzlich erfolgten Lichtwechsel, Sprachwechsel innerhalb des Rundgangs und Rückkehr zur Fassade. Ein schmaler Bildschirm wurde simuliert. In den vier Sprachvarianten wird die Etagenzahl mit der passenden Bezeichnung ergänzt.

Wenn ein Klick danebenliegt, zuerst den Zuschnitt und die normierten Pfade prüfen. Bei unscharfer Fassade die hochaufgelösten mittleren Ausschnitte prüfen. Die im ursprünglichen HTML genannten Dateien `hero_day_2x.jpg` und `door_night_2x.jpg` lieferten HTTP 404. Die lokale Fassung verweist für diese beiden Verweise auf die vorhandenen HD-Bilder. Die separaten Turmausschnitte sind enthalten.

Die Anzeige der Wohnungen ist ein Beispiel. Es fehlen Angebotsdaten je Etage, ein Buchungsdienst und editierbare Gebäudekonstruktionen. Keine Geschäftslogik an die angezeigten Beispielwerte koppeln.

## 6 · Sprachen und Anzeige

Die Leiste bietet **DE**, **FR**, **IT** und **EN**. Ein Sprachparameter wie `/tour/tour-belrive?lang=fr` hat beim Öffnen Vorrang. Ohne Parameter greift die am selben lokalen Server gespeicherte Wahl, beim ersten Start Deutsch. Ein anderer Port hat einen eigenen Browserspeicher. Ein Sprachwechsel in derselben Ansicht lädt die Seite nicht neu. Der Wechsel einer Szene oder der Aufruf der externen Vorschau ist davon unabhängig.

- `identity.mjs` führt Projektnamen, Firma und Ansprechpartner. Eine Namensänderung kann die Adresse ändern. `projects.mjs` führt Kennung, Titelbild und Reihenfolge. Alte technische Dateinamen nur mit allen Verweisen ändern.
- `collection.mjs` passt die ausgelieferte Seite im Arbeitsspeicher an. `toolbar.css` gestaltet den Rahmen. `language.js` verarbeitet sichtbare Texte und Attribute, auch wenn der Viewer sie nachträglich einfügt. `locales.json` hat 733 gemeinsame Schlüssel. Die Liste je Schlüssel hat die Reihenfolge Deutsch, Französisch, Italienisch. Die englische Ausgangsform kommt aus der Seite.
- Im lokalen inneren Dokument in der Browserkonsole `SwLocale.key("English source label")` aufrufen. Bei Texten über 44 Zeichen wird eine Kennung mit `@` erzeugt. Vor jeder Änderung Leerzeichen und Satzzeichen des englischen Ausgangstextes abgleichen. Die drei Übersetzungen ergänzen, Server neu starten und über alle vier Tasten testen. Bei geänderten Langtexten die neue Kennung bilden. Kurze Labels lassen sich direkt im Katalog finden.
- Eingebettete Schriftzüge in Bildern, fremde Webseiten, technische IDs, Produktnamen und Diagnoseinformationen sind vom Übersetzungsumfang ausgenommen. Namen in der Oberfläche bezeichnen die Präsentation. Die Quellen bleiben für die technische Nachverfolgung erhalten.

## 7 · Wartung, Einbettung und Rückkehr zum geprüften Stand

`preview.mjs` bedient die Ansichten. `install.mjs` prüft vorhandene Dateien gegen SHA-256 und lädt bei einem Start ohne `--verify` fehlende Dateien aus dem projektspezifischen Katalog. Für dieses Projekt lautet der Einzelaufruf `node install.mjs the-helix`. Das vollständige GitHub-Startpaket enthält die Kataloge aller 19 Einträge. Die Erweiterung enthält die lokalen Medien für die sechs neuen Einträge und benötigt für deren lokale Inhalte keinen zusätzlichen Download.

Die folgende Einbettung funktioniert auf demselben Rechner mit dem festgelegten Port. Bei einer externen Bereitstellung müssen Serverpfade, iframe-Freigaben und Medienrechte separat geprüft werden. Den lokalen Server nicht direkt ins Internet öffnen.

```html
<iframe src="http://127.0.0.1:4400/tour/tour-belrive?lang=de"
  title="Tour Belrive" allow="autoplay; fullscreen; xr-spatial-tracking"
  style="width:100%;height:88vh;border:0"></iframe>
```

**Bei einer Störung** zuerst Neuinstallation und Bearbeitungen trennen. Den Server stoppen, den defekten Ordner zur Seite verschieben und das Paket frisch entpacken. Den Prüfaufruf aus Abschnitt 1 ausführen. Erst dann lokale Änderungen einzeln übernehmen. Eine abweichende Prüfsumme bei erneutem Download kann auch eine neue Version der Ursprungsdatei bedeuten. Keine abweichende Datei automatisch überschreiben. Bei eigenen Medien eine neue Version der Datei, des Katalogeintrags mit Bytezahl und SHA-256 sowie der Freigabe dokumentieren.

**Freigabeprüfung** Desktop und Mobilformat, erste Ansicht, jede Hauptinteraktion, deutsche Startsprache, Wechsel DE → FR → IT → EN → DE, Zurück-Navigation und Fehlerkonsole prüfen. Bei Ausgabe an Kunden die Rechte für Medien, Marken, Schriften und Software separat klären. Die lokale Prüfung ist keine Bestätigung der kommerziellen Nutzungsrechte oder der Richtigkeit von Immobilienangaben.

## 8 · Quellen und Nachweis

Die folgenden Adressen dienen der Überprüfung. Die exakten Abrufadressen, Dateigrössen und Prüfsummen des lokalen Bestands stehen in `manifests/the-helix.json`. Die Angaben zum technischen Verhalten beruhen auf den ausgelieferten Browserdateien und lokalen Tests. Es wurde kein separates, eindeutig bestätigtes öffentliches Ursprungsrepository für dieses konkrete Projekt identifiziert.

- <https://odeinteractive.com/the-helix/>
- <https://odeinteractive.com/the-helix/media/floors.json?v=4>
- <https://odeinteractive.com/the-helix/media/hero_day_tower.jpg>
- <https://odeinteractive.com/the-helix/media/pano360_living_hd.jpg>
- <https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js>
