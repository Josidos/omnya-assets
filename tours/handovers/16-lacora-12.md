# 16 · Lacora 12

**Yacht-Konfigurator und 360°-Kabine**  
Swisseroo · Joss Schürmann · Technische Übergabe · 27. Dezember 2026

Aussenansichten, Innenraum, Farbauswahl, drehbares Panorama, PNG und Datenblatt laufen lokal. Der Fokus liegt auf dem interaktiven Konfigurator. Weitere Portfoliotouren sind externe Referenzen.

## 1 · Start und Bestand

| Punkt | Übergabestand |
| --- | --- |
| Lokale Adresse bei festem Port | `http://127.0.0.1:4400/tour/lacora-12` |
| Ordner und Katalog | `source/yacht/` und `manifests/yacht.json` |
| Bestand | 538 Dateien · 48’127’336 Byte ohne gemeinsame Startdateien |
| Sprachen | Deutsch (Schweiz) als Standard, Französisch, Italienisch, Englisch |
| Paket | `Swisseroo-14-19.zip`, vollständig entpacken |
| Voraussetzungen | Node.js ab Version 22, aktueller Chrome oder Edge. Für 3D die Grafikbeschleunigung einschalten. |

Unter Windows `Start-Windows.cmd`, auf dem Mac `Start-Mac.command` öffnen. Das Terminal geöffnet lassen. Die automatisch vergebene Adresse steht im Terminal. Dort im Portfolio **Lacora 12** anklicken. Die HTML-Dateien in `source` nicht mit Doppelklick starten. Bei einer Kombination mit älteren Versionen zuerst eine separate Kopie anlegen. Die vorhandenen `source`-Unterordner der alten Projekte in den neuen Startordner übernehmen. Alte Steuerdateien nicht über die neue Version schreiben.

Für einen festen Port PowerShell im entpackten Ordner `Swisseroo` öffnen. Die folgenden Befehle prüfen die Dateien und starten die lokale Anwendung.

```powershell
node install.mjs --verify yacht
node verify-collection.mjs yacht
$env:PORT = "4400"
node preview.mjs --offline --open
```

Auf macOS oder Linux lautet der Startbefehl `PORT=4400 node preview.mjs --offline --open`. Mit Ctrl+C beenden. Ist der Port belegt, die Portvorgabe weglassen. Der Server bindet sich an die lokale Loopback-Adresse. Interne Anwendung unter `/yacht/`. Der Link `?view=cabin-360` startet direkt in der Kabine.

## 2 · Bedienung und Ergebnisse

**360°** dreht die Aussenansicht. Ziehen oder die Pfeiltasten ändern die Richtung. **Achterdeck** zeigt zwei Stellungen der Bordwand. **Vor Anker** setzt die konfigurierte Yacht ins Wasser. **Kabine** schaltet die Beleuchtung um und **Kabine 360°** erlaubt den Rundblick. Farbpaletten, eigene Lackfarben und einzelne Materialien lassen sich kombinieren. **Halten für Vergleich** zeigt vorübergehend die Ausgangsvariante.

Über **Konfiguration** am Ende der Farbpalette öffnet sich das Datenblatt. Dort lassen sich PNG, PDF und der Konfigurationscode sichern. Der Code ist der robusteste Weg, eine Auswahl auf einen zweiten Rechner zu übertragen. Lokale Links funktionieren nur auf dem Gerät mit dem gestarteten Server. Der Codepräfix `M12` bleibt für die Kompatibilität bestehender Einstellungen erhalten.

## 3 · Rendering und Datenmodell

| Funktion | Daten unter `source/yacht/` | Was bei Änderungen zusammengehört |
| --- | --- | --- |
| Aussenrotation | `frames/` und `frames/m/` | 45 Blickwinkel zu je 8°, pro Ansicht Farb-, Daten- und Maskenbild `c_00.webp`, `d_00.webp`, `m_00.webp` bis 44 |
| Achterdeck | `views/aft/` und `views/aft_open/` | Geschlossene und geöffnete Seiten bei gleicher Kamera |
| Wasser | `views/bay/` | Bilder, Bewegungsdaten `bob.json`, stumme MP4- und WebM-Varianten mit 1’920 × 1’080 px |
| Kabine | `views/cabin/` | Lichtzustände, Grundbilder, zugeschnittene Materialebenen und Muster |
| Kabine 360° | `views/cabin360/` | Kugelpanorama 6’000 × 3’000 bzw. 4’096 × 2’048, je ein Satz von Ebenen |
| Export | `jspdf.umd.min.js` | jsPDF 2.5.1, lokale Bilder, benannte Teile und Code |

Der Browser kombiniert vorgerenderte Ansichten in WebGL. Ein Shader färbt gezielte Bereiche um, ohne die Lichtreflexe des Studiobilds vollständig zu übermalen. Die Bewegung von 360° ist daher diskret. Die Kabinenansicht verwendet ein eigenes Panorama mit 100° horizontalem Sichtfeld und Startwinkeln `[0, -0.12]`. Ein- und Auszoomen bewegt den Blick vom festen Standort.

Die Wasseransicht enthält laut veröffentlichtem Quellkommentar einen separat erzeugten, bootsfreien Hintergrund aus Gemini. Der Client setzt die Yacht darüber, spiegelt sie an der Wasserlinie und lässt das Ergebnis von der Wellenbewegung beeinflussen. Die Kommentare nennen LightMix für mehrere Renderlagen. Eine konkrete Modellversion oder ein Produktionsprompt ist nicht dokumentiert.

## 4 · Pflege

1. In der Arbeitskopie von `index.html` den Block `CONFIG` suchen. `parts` enthält 13 Teile. Neue Einträge hinten ergänzen. Eine andere Reihenfolge verändert die Bedeutung bereits verteilter Codes.
2. Bei einer Lackfarbe die Einträge `palette` und `orig` prüfen. Bei Kabinenmaterialien muss zusätzlich der numerische Index zur richtigen Bilddatei passen. Lichtabhängige Varianten benötigen je eine Ein- und Aus-Fassung. Die Panoramaebenen haben eigene Ausschnitte für hohe und niedrige Auflösung.
3. Bei einer anderen Kamera alle drei Bildkanäle und die jeweilige `hotspots.json` gemeinsam ersetzen. Die Datentexturen nicht mit einer verlustbehafteten Bildoptimierung nachbearbeiten. Anschliessend Kanten, Spiegelungen und Schaltflächen auf hellem und dunklem Grund vergleichen.
4. Die Links `?view=cabin-360`, `?view=cabin`, `?view=at-anchor` und `?view=aft-deck` direkt am lokalen Projekteinstieg verwenden. In der internen URL kodiert der Hash Ansicht und Farbauswahl. Bei einem eigenen Export die Texte über `SwLocale.t` ausgeben.

## 5 · Abnahme und Grenzen

Geprüft wurden die Aussenansicht, ein Wechsel des Farbschemas, die ausgeklappte Bordwand, die Wasseransicht, die Kabinenbeleuchtung, das 360°-Panorama, ein Materialwechsel und die Zusammenfassung. Das lokale PDF-Modul lieferte ein deutsch beschriftetes Datenblatt. Aus der 360°-Kabine wurden PNG und PDF erfolgreich heruntergeladen. Die Zeit für den Export variiert mit der Grafikleistung. Pro Test war immer nur ein Export aktiv.

Bei fehlenden Farben den identischen Index aller drei Bilder prüfen. Bei einer leeren Kabine im Mobilmodus die Dateien mit `_lo` und die Variante `m/` kontrollieren. Für einen ausbleibenden Download die Zusammenfassung öffnen, den Aufbau der Vorschaubilder abwarten und die Browserfreigabe für Downloads prüfen. Die Schaltfläche **Teilen** kopiert einen Link und startet keinen PDF-Export.

Die kommerzielle Anfragefunktion ist deaktiviert. Die fertigen Renderlagen enthalten kein editierbares CAD-Modell. Die drei vom Studio verlinkten Kuula-Touren stehen im Quellenabschnitt als externe Zusatzreferenzen. Sie sind eigenständige Dienste und wurden nicht lokal gespiegelt.

## 6 · Sprachen und Anzeige

Die Leiste bietet **DE**, **FR**, **IT** und **EN**. Ein Sprachparameter wie `/tour/lacora-12?lang=fr` hat beim Öffnen Vorrang. Ohne Parameter greift die am selben lokalen Server gespeicherte Wahl, beim ersten Start Deutsch. Ein anderer Port hat einen eigenen Browserspeicher. Ein Sprachwechsel in derselben Ansicht lädt die Seite nicht neu. Der Wechsel einer Szene oder der Aufruf der externen Vorschau ist davon unabhängig.

- `identity.mjs` führt Projektnamen, Firma und Ansprechpartner. Eine Namensänderung kann die Adresse ändern. `projects.mjs` führt Kennung, Titelbild und Reihenfolge. Alte technische Dateinamen nur mit allen Verweisen ändern.
- `collection.mjs` passt die ausgelieferte Seite im Arbeitsspeicher an. `toolbar.css` gestaltet den Rahmen. `language.js` verarbeitet sichtbare Texte und Attribute, auch wenn der Viewer sie nachträglich einfügt. `locales.json` hat 733 gemeinsame Schlüssel. Die Liste je Schlüssel hat die Reihenfolge Deutsch, Französisch, Italienisch. Die englische Ausgangsform kommt aus der Seite.
- Im lokalen inneren Dokument in der Browserkonsole `SwLocale.key("English source label")` aufrufen. Bei Texten über 44 Zeichen wird eine Kennung mit `@` erzeugt. Vor jeder Änderung Leerzeichen und Satzzeichen des englischen Ausgangstextes abgleichen. Die drei Übersetzungen ergänzen, Server neu starten und über alle vier Tasten testen. Bei geänderten Langtexten die neue Kennung bilden. Kurze Labels lassen sich direkt im Katalog finden.
- Eingebettete Schriftzüge in Bildern, fremde Webseiten, technische IDs, Produktnamen und Diagnoseinformationen sind vom Übersetzungsumfang ausgenommen. Namen in der Oberfläche bezeichnen die Präsentation. Die Quellen bleiben für die technische Nachverfolgung erhalten.

## 7 · Wartung, Einbettung und Rückkehr zum geprüften Stand

`preview.mjs` bedient die Ansichten. `install.mjs` prüft vorhandene Dateien gegen SHA-256 und lädt bei einem Start ohne `--verify` fehlende Dateien aus dem projektspezifischen Katalog. Für dieses Projekt lautet der Einzelaufruf `node install.mjs yacht`. Das vollständige GitHub-Startpaket enthält die Kataloge aller 19 Einträge. Die Erweiterung enthält die lokalen Medien für die sechs neuen Einträge und benötigt für deren lokale Inhalte keinen zusätzlichen Download.

Die folgende Einbettung funktioniert auf demselben Rechner mit dem festgelegten Port. Bei einer externen Bereitstellung müssen Serverpfade, iframe-Freigaben und Medienrechte separat geprüft werden. Den lokalen Server nicht direkt ins Internet öffnen.

```html
<iframe src="http://127.0.0.1:4400/tour/lacora-12?lang=de"
  title="Lacora 12" allow="autoplay; fullscreen; xr-spatial-tracking"
  style="width:100%;height:88vh;border:0"></iframe>
```

**Bei einer Störung** zuerst Neuinstallation und Bearbeitungen trennen. Den Server stoppen, den defekten Ordner zur Seite verschieben und das Paket frisch entpacken. Den Prüfaufruf aus Abschnitt 1 ausführen. Erst dann lokale Änderungen einzeln übernehmen. Eine abweichende Prüfsumme bei erneutem Download kann auch eine neue Version der Ursprungsdatei bedeuten. Keine abweichende Datei automatisch überschreiben. Bei eigenen Medien eine neue Version der Datei, des Katalogeintrags mit Bytezahl und SHA-256 sowie der Freigabe dokumentieren.

**Freigabeprüfung** Desktop und Mobilformat, erste Ansicht, jede Hauptinteraktion, deutsche Startsprache, Wechsel DE → FR → IT → EN → DE, Zurück-Navigation und Fehlerkonsole prüfen. Bei Ausgabe an Kunden die Rechte für Medien, Marken, Schriften und Software separat klären. Die lokale Prüfung ist keine Bestätigung der kommerziellen Nutzungsrechte oder der Richtigkeit von Immobilienangaben.

## 8 · Quellen und Nachweis

Die folgenden Adressen dienen der Überprüfung. Die exakten Abrufadressen, Dateigrössen und Prüfsummen des lokalen Bestands stehen in `manifests/yacht.json`. Die Angaben zum technischen Verhalten beruhen auf den ausgelieferten Browserdateien und lokalen Tests. Es wurde kein separates, eindeutig bestätigtes öffentliches Ursprungsrepository für dieses konkrete Projekt identifiziert.

- <https://www.jackkymstudio.com/>
- <https://www.jackkymstudio.com/configurator/>
- <https://www.jackkymstudio.com/configurator/frames/hotspots.json>
- <https://www.jackkymstudio.com/configurator/views/bay/bob.json>
- <https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js>
- <https://www.jackkymstudio.com/projects/index.html>
- <https://kuula.co/share/collection/7MlVy?logo=-1&info=0&fs=1&vr=1&zoom=1&thumbs=1&alpha=0.70>
- <https://kuula.co/share/collection/7MzKl?logo=-1&info=0&fs=1&vr=1&zoom=1&thumbs=1&alpha=0.70>
- <https://kuula.co/share/collection/7Tc3n?logo=0&info=1&fs=1&vr=1&sd=1&thumbs=1>
