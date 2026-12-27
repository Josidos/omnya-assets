# 19 · Chalet Arvenlicht

**Bauablauf und Raumfolge beim Scrollen**  
Swisseroo · Joss Schürmann · Technische Übergabe · 27. Dezember 2026

Der lokale Viewer zeigt elf Stationen. Drei Bildfolgen decken Desktop, Touchgeräte und Hochformat ab. Die Zeitleiste bildet 24 beispielhafte Baumonate ab.

## 1 · Start und Bestand

| Punkt | Übergabestand |
| --- | --- |
| Lokale Adresse bei festem Port | `http://127.0.0.1:4400/tour/chalet-arvenlicht` |
| Ordner und Katalog | `source/snowline-house/` und `manifests/snowline-house.json` |
| Bestand | 523 Dateien · 56’394’618 Byte ohne gemeinsame Startdateien |
| Sprachen | Deutsch (Schweiz) als Standard, Französisch, Italienisch, Englisch |
| Paket | `Swisseroo-14-19.zip`, vollständig entpacken |
| Voraussetzungen | Node.js ab Version 22, aktueller Chrome oder Edge. Für 3D die Grafikbeschleunigung einschalten. |

Unter Windows `Start-Windows.cmd`, auf dem Mac `Start-Mac.command` öffnen. Das Terminal geöffnet lassen. Die automatisch vergebene Adresse steht im Terminal. Dort im Portfolio **Chalet Arvenlicht** anklicken. Die HTML-Dateien in `source` nicht mit Doppelklick starten. Bei einer Kombination mit älteren Versionen zuerst eine separate Kopie anlegen. Die vorhandenen `source`-Unterordner der alten Projekte in den neuen Startordner übernehmen. Alte Steuerdateien nicht über die neue Version schreiben.

Für einen festen Port PowerShell im entpackten Ordner `Swisseroo` öffnen. Die folgenden Befehle prüfen die Dateien und starten die lokale Anwendung.

```powershell
node install.mjs --verify snowline-house
node verify-collection.mjs snowline-house
$env:PORT = "4400"
node preview.mjs --offline --open
```

Auf macOS oder Linux lautet der Startbefehl `PORT=4400 node preview.mjs --offline --open`. Mit Ctrl+C beenden. Ist der Port belegt, die Portvorgabe weglassen. Der Server bindet sich an die lokale Loopback-Adresse. Interne Anwendung unter `/snowline-house/`. Die Bildfolge benötigt die Ordnerstruktur ab `media/clips/`.

## 2 · Bedienung und Filmlogik

Der Einstieg zeigt das fertige Chalet in der Dämmerung und blendet zum unbebauten Grundstück zurück. Scrollen oder Wischen bewegt die Baustelle vorwärts und rückwärts. Die Zeitleiste deckt die Aussenphasen ab. Danach erscheinen Wohnzimmer, Küche, Suite, Bad und Pool. **Neu starten** springt an den Anfang. **Interesse anmelden** zeigt eine lokale Rückmeldung und verschickt keine Anfrage.

| Station | Zustand | Monat im Modell |
| --- | --- | --- |
| 01 | Grundstück und Baubeginn | 0, Anzeige ab Monat 1 |
| 02 | Erdarbeiten und Fundamente | 5 |
| 03 | Betonstruktur und Stahl | 11 |
| 04 | Fassade aus Stein, Holz und Glas | 17 |
| 05 | Fertigstellung und Schnee | 23 |
| 06 | Dämmerung und Übergabe | 24 |
| 07–11 | Wohnen, Küche, Suite, Bad und Pool | Bildfolge nach der Bauzeit |

## 3 · Dateien und Zeitsteuerung

`source/snowline-house/index.html` enthält `STILLS`, `TIMELINE` und `PHASES` sowie die Scroll-, Bild- und Canvas-Logik. `media/clips/film.js` stellt `window.FILM` bereit. Die erfasste Zeitleiste endet bei 20,41 Sekunden. Die Segmentmarken sind 0, 4,875, 9,625, 13,833, 17,583 und 20,408 s. Diese Zeiten beschreiben die Steuerung der Bildfolge. Die Dauer beim Anschauen hängt von der Scrollbewegung ab.

| Pfad ab `media/` | Inhalt |
| --- | --- |
| `clips/frames/` | 246 Bilder von `f0001.jpg` bis `f0246.jpg`, Basisrate 12 Bilder/s |
| `clips/lite/` | 123 Bilder für andere Touchgeräte, halbe zeitliche Dichte |
| `clips/phone/` | 123 Bilder für schmale Hochformatansicht |
| `phone/` | Elf eigene Hochformatbilder für die Stationen |
| Hauptverzeichnis | Elf Stationsbilder von `01_lot.jpg` bis `12_pool.jpg`. Die Nummer 02 ist in dieser Fassung bewusst ausgelassen. |

Die Laderoutine fordert erst grob verteilte Bilder an und füllt danach die Lücken in Schritten von 32, 8, 2 und 1. Der Browser zeichnet das zur Scrollposition passende Bild auf ein Canvas und mischt Nachbarbilder. Das vermeidet lange Suchsprünge in einem langen Video. Die zusätzlichen Innenaufnahmen sind ruhige Standbilder mit Übergängen. Ein Kommentar der Ausgangsseite begründet diese Wahl mit sichtbaren Veränderungen der Raumgeometrie in früheren KI-Fahrten.

## 4 · Pflege

1. Für eine neue Aussenfolge Kameraposition, Brennweite, Grundstück, Nachbarbauten und Horizont festhalten. Die Gebäudeteile ändern sich stufenweise. Für den Winterzustand stimmen Dachkontur und Poolposition mit der Rohbaukamera überein.
2. Neue Bilder lückenlos mit vier Ziffern nummerieren. Im Hochformat eine eigene Komposition prüfen, insbesondere bei Dachüberständen, Treppen und Poolkante. Die leichten Reihen enthalten zeitlich jedes zweite Bild.
3. `FILM.frames.count`, `first`, `fps`, `split`, `seg` und `end` im selben Versionsstand ändern. Im vorhandenen Stand entspricht `first` der gesamten Anzahl 246. Der hinterlegte zweite Bildratenwert 24 belegt keinen weiteren 24-fps-Innenfilm.
4. Für eine weitere Station das jeweilige Bild für beide Seitenverhältnisse ergänzen. Texteinträge im Schritt und im Sprachkatalog pflegen. Falls die Zahl der Aussenphasen geändert wird, auch `EXT_STEPS` und die Monatszuordnung anpassen.
5. Die ausgelieferten Kommentare nennen ein Exportwerkzeug. Sein Quellcode liegt der Tour nicht bei. Für neue Produktionen die eigene Schnitt- und Exportkonfiguration dokumentieren und gemeinsam mit den Bildern versionieren.

## 5 · Abnahme und Grenzen

Alle 492 Sequenzbilder und 22 Stationsbilder wurden im Paket geprüft. Der Browsertest erreichte beim Scrollen die Erdarbeiten, die Fertigstellung, die Küche und den Pool. Die vier Sprachen wurden ohne Wechsel des Dokuments geprüft. Im simulierten Hochformat wurden die separaten Bildpfade angesprochen.

Wenn der Aufbau auf Standbilder springt, `media/clips/film.js` sowie das erste und letzte Bild jeder gewählten Reihe prüfen. Wenn nur Mobilgeräte betroffen sind, zuerst die Pfade `phone` und `lite` vergleichen. Bei einer falschen Monatsanzeige die Längen der Arrays `PHASES` und `TIMELINE` sowie die Zuordnung der Aussenabschnitte prüfen. Ein Bild im Cache kann nach einem Austausch noch sichtbar sein. Mit deaktiviertem Browsercache neu laden und die Dateiprüfung wiederholen.

Die Anwendung bietet eine geführte Bildfolge. Eine freie Kamera, ein BIM-Modell, Rohclips und ein verbindlicher Terminplan gehören nicht zum Paket.

## 6 · Sprachen und Anzeige

Die Leiste bietet **DE**, **FR**, **IT** und **EN**. Ein Sprachparameter wie `/tour/chalet-arvenlicht?lang=fr` hat beim Öffnen Vorrang. Ohne Parameter greift die am selben lokalen Server gespeicherte Wahl, beim ersten Start Deutsch. Ein anderer Port hat einen eigenen Browserspeicher. Ein Sprachwechsel in derselben Ansicht lädt die Seite nicht neu. Der Wechsel einer Szene oder der Aufruf der externen Vorschau ist davon unabhängig.

- `identity.mjs` führt Projektnamen, Firma und Ansprechpartner. Eine Namensänderung kann die Adresse ändern. `projects.mjs` führt Kennung, Titelbild und Reihenfolge. Alte technische Dateinamen nur mit allen Verweisen ändern.
- `collection.mjs` passt die ausgelieferte Seite im Arbeitsspeicher an. `toolbar.css` gestaltet den Rahmen. `language.js` verarbeitet sichtbare Texte und Attribute, auch wenn der Viewer sie nachträglich einfügt. `locales.json` hat 733 gemeinsame Schlüssel. Die Liste je Schlüssel hat die Reihenfolge Deutsch, Französisch, Italienisch. Die englische Ausgangsform kommt aus der Seite.
- Im lokalen inneren Dokument in der Browserkonsole `SwLocale.key("English source label")` aufrufen. Bei Texten über 44 Zeichen wird eine Kennung mit `@` erzeugt. Vor jeder Änderung Leerzeichen und Satzzeichen des englischen Ausgangstextes abgleichen. Die drei Übersetzungen ergänzen, Server neu starten und über alle vier Tasten testen. Bei geänderten Langtexten die neue Kennung bilden. Kurze Labels lassen sich direkt im Katalog finden.
- Eingebettete Schriftzüge in Bildern, fremde Webseiten, technische IDs, Produktnamen und Diagnoseinformationen sind vom Übersetzungsumfang ausgenommen. Namen in der Oberfläche bezeichnen die Präsentation. Die Quellen bleiben für die technische Nachverfolgung erhalten.

## 7 · Wartung, Einbettung und Rückkehr zum geprüften Stand

`preview.mjs` bedient die Ansichten. `install.mjs` prüft vorhandene Dateien gegen SHA-256 und lädt bei einem Start ohne `--verify` fehlende Dateien aus dem projektspezifischen Katalog. Für dieses Projekt lautet der Einzelaufruf `node install.mjs snowline-house`. Das vollständige GitHub-Startpaket enthält die Kataloge aller 19 Einträge. Die Erweiterung enthält die lokalen Medien für die sechs neuen Einträge und benötigt für deren lokale Inhalte keinen zusätzlichen Download.

Die folgende Einbettung funktioniert auf demselben Rechner mit dem festgelegten Port. Bei einer externen Bereitstellung müssen Serverpfade, iframe-Freigaben und Medienrechte separat geprüft werden. Den lokalen Server nicht direkt ins Internet öffnen.

```html
<iframe src="http://127.0.0.1:4400/tour/chalet-arvenlicht?lang=de"
  title="Chalet Arvenlicht" allow="autoplay; fullscreen; xr-spatial-tracking"
  style="width:100%;height:88vh;border:0"></iframe>
```

**Bei einer Störung** zuerst Neuinstallation und Bearbeitungen trennen. Den Server stoppen, den defekten Ordner zur Seite verschieben und das Paket frisch entpacken. Den Prüfaufruf aus Abschnitt 1 ausführen. Erst dann lokale Änderungen einzeln übernehmen. Eine abweichende Prüfsumme bei erneutem Download kann auch eine neue Version der Ursprungsdatei bedeuten. Keine abweichende Datei automatisch überschreiben. Bei eigenen Medien eine neue Version der Datei, des Katalogeintrags mit Bytezahl und SHA-256 sowie der Freigabe dokumentieren.

**Freigabeprüfung** Desktop und Mobilformat, erste Ansicht, jede Hauptinteraktion, deutsche Startsprache, Wechsel DE → FR → IT → EN → DE, Zurück-Navigation und Fehlerkonsole prüfen. Bei Ausgabe an Kunden die Rechte für Medien, Marken, Schriften und Software separat klären. Die lokale Prüfung ist keine Bestätigung der kommerziellen Nutzungsrechte oder der Richtigkeit von Immobilienangaben.

## 8 · Quellen und Nachweis

Die folgenden Adressen dienen der Überprüfung. Die exakten Abrufadressen, Dateigrössen und Prüfsummen des lokalen Bestands stehen in `manifests/snowline-house.json`. Die Angaben zum technischen Verhalten beruhen auf den ausgelieferten Browserdateien und lokalen Tests. Es wurde kein separates, eindeutig bestätigtes öffentliches Ursprungsrepository für dieses konkrete Projekt identifiziert.

- <https://odeinteractive.com/snowline-house/>
- <https://odeinteractive.com/snowline-house/media/clips/film.js>
- <https://odeinteractive.com/snowline-house/media/clips/frames/f0001.jpg>
- <https://odeinteractive.com/snowline-house/media/clips/frames/f0246.jpg>
- <https://odeinteractive.com/snowline-house/media/clips/phone/f0123.jpg>
- <https://odeinteractive.com/snowline-house/media/clips/lite/f0123.jpg>
