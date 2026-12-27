# 15 · Atelier Encre

**Mehrsprachiger Einstieg zur externen 3D-Anprobe**  
Swisseroo · Joss Schürmann · Technische Übergabe · 27. Dezember 2026

Der Einstieg, das Titelbild und die Hilfe zu neun Körperzonen laufen lokal. Der öffentliche 3D-Editor läuft beim Anbieter auf Englisch. Für die vollständige Bearbeitung fehlt das Kaufprojekt.

## 1 · Start und Bestand

| Punkt | Übergabestand |
| --- | --- |
| Lokale Adresse bei festem Port | `http://127.0.0.1:4400/tour/atelier-encre` |
| Ordner und Katalog | `source/ink/` und `manifests/ink.json` |
| Bestand | 1 Dateien · 164’926 Byte ohne gemeinsame Startdateien |
| Sprachen | Deutsch (Schweiz) als Standard, Französisch, Italienisch, Englisch |
| Paket | `Swisseroo-14-19.zip`, vollständig entpacken |
| Voraussetzungen | Node.js ab Version 22, aktueller Chrome oder Edge. Für 3D die Grafikbeschleunigung einschalten. |

Unter Windows `Start-Windows.cmd`, auf dem Mac `Start-Mac.command` öffnen. Das Terminal geöffnet lassen. Die automatisch vergebene Adresse steht im Terminal. Dort im Portfolio **Atelier Encre** anklicken. Die HTML-Dateien in `source` nicht mit Doppelklick starten. Bei einer Kombination mit älteren Versionen zuerst eine separate Kopie anlegen. Die vorhandenen `source`-Unterordner der alten Projekte in den neuen Startordner übernehmen. Alte Steuerdateien nicht über die neue Version schreiben.

Für einen festen Port PowerShell im entpackten Ordner `Swisseroo` öffnen. Die folgenden Befehle prüfen die Dateien und starten die lokale Anwendung.

```powershell
node install.mjs --verify ink
node verify-collection.mjs ink
$env:PORT = "4400"
node preview.mjs --offline --open
```

Auf macOS oder Linux lautet der Startbefehl `PORT=4400 node preview.mjs --offline --open`. Mit Ctrl+C beenden. Ist der Port belegt, die Portvorgabe weglassen. Der Server bindet sich an die lokale Loopback-Adresse. `collection.mjs` rendert den lokalen Einstieg direkt. Das externe Ziel öffnet sich ausdrücklich erst beim Anklicken.

## 2 · Was übergeben wird

Die lokale Seite zeigt das Titelbild, eine kurze Anleitung und die neun verfügbaren Körperzonen. **3D-Vorschau öffnen** führt direkt zum Abschnitt `#preview` der offiziellen Vorschau. Dort wählt man ein Motiv und die Körperstelle und passt die Lage an. Die externe Seite hat eine eigene Oberfläche. Ihre Verfügbarkeit, Sprache und ihr Branding steuert der Betreiber.

| Bestandteil | Stand der Übergabe |
| --- | --- |
| Lokaler Einstieg | Vier Sprachen, responsive Ansicht, offline verfügbar |
| Bild | `source/ink/cover.jpg`, 1’920 × 1’080 px |
| Interaktion | Originalvorschau des Anbieters in einem neuen Tab, Englisch und Internet nötig |
| Bearbeitbares Kaufprojekt | Nicht enthalten. Keine Bestellung, kein Remix und kein Zugriff auf ein Kundenkonto |
| Buchung und personenbezogene Daten | Keine Übertragung durch den lokalen Einstieg. Keine Formulare in der externen Demo für den Test abgesendet |

## 3 · Technischer Befund

Die Produktseite verlinkt ein veröffentlichtes Lovable-Projekt. Das öffentlich ausgelieferte Routenmodul führt die Titelanimation über die Wiedergabeposition von `hero-scroll-hd2.mp4`. Ein Aktualisierungszyklus über `requestAnimationFrame` korrigiert die Zeit erst bei einer Abweichung über etwa 15 ms. Die 3D-Anprobe lädt ein eigenes Modul. Im veröffentlichten Client sind React-Komponenten, Three.js, Kamerasteuerung, Trefferprüfung und ein Verweis auf `human-body.glb` erkennbar. Das Modell ist laut veröffentlichten Metadaten 6’806’984 Byte gross. Diese Analyse beschreibt den veröffentlichten Browsercode, keine wiederhergestellten Projektdateien.

Die 3D-Kamera startet mit 35° Sichtfeld. Der Renderer begrenzt die Pixeldichte auf 1 bis 1,75. Das Zonenmodul liefert folgende Zielansichten. Die Zahlen sind Modellkoordinaten und keine Körpermasse.

| Zone | Position x / y / z | Ziel x / y / z |
| --- | --- | --- |
| Brust | 0 / 1,18 / 1,05 | 0 / 1,16 / 0 |
| Rippen | 0,95 / 1,12 / 0,55 | 0,10 / 1,10 / 0 |
| Oberer Rücken | 0 / 1,32 / −1,05 | 0 / 1,30 / 0 |
| Unterer Rücken | 0 / 1,00 / −1,05 | 0 / 1,00 / 0 |
| Nacken | 0 / 1,50 / −0,80 | 0 / 1,48 / 0 |
| Oberarm | 1,05 / 1,28 / 0,45 | 0,24 / 1,25 / 0 |
| Unterarm | 1 / 1,10 / 0,55 | 0,27 / 1,08 / 0 |
| Oberschenkel | 0,35 / 0,72 / 1,05 | 0,10 / 0,70 / 0 |
| Wade | 0,40 / 0,32 / −1 | 0,10 / 0,32 / 0 |

## 4 · Pflege und vollständige Übernahme

`collection.mjs` enthält die Konstante `inkDemo`, den lokalen Einstieg und die Zonenliste. `toolbar.css` steuert Bild, Kontrast und die Darstellung auf schmalen Displays. Das lokale Bild kann durch ein freigegebenes eigenes Motiv ersetzt werden. Die Änderung wie unten dokumentiert versionieren. Verändert sich die Zieladresse, nur eine überprüfte HTTPS-Adresse eintragen. Die Seite verlinkt direkt und benötigt keinen iframe-Zugriff auf eine fremde Domain.

Für einen eigenständig betriebenen Editor fehlen die freigegebene Projektkopie, die zugehörigen Rechte an Modell, Motiven und Videos sowie die Projektkonfiguration. Nach Erhalt in einer getrennten Arbeitskopie die Abhängigkeiten und Laufzeit aus dem tatsächlichen Projekt prüfen. Anschliessend dessen Texte und Bildbeschreibungen lokalisieren, die neun Ansichten mit identischer Kamera testen, die externen Datenflüsse prüfen und den Link zur eigenen freigegebenen Bereitstellung setzen. Das Browserbundle gibt keine verlässliche Installationsanleitung für das Kaufprojekt her.

## 5 · Abnahme und Fehlerbilder

Die lokale Ansicht wurde in allen vier Sprachen geöffnet. `#preview` wurde im veröffentlichten Dokument gefunden, das Ziel und die Modulreferenzen wurden geprüft. Die eigentliche Anprobe, externe Formularverarbeitung und Bezahlvorgänge sind keine lokal abgenommenen Funktionen.

Bei leerer Vorschau Internetzugang, Zieladresse und WebGL prüfen. Öffnet sich nur der Seitenanfang, hat sich möglicherweise der Abschnittsname geändert. Die externe Adresse direkt aus dem Katalog abgleichen. Eine Änderung an `locales.json` beeinflusst nur den lokalen Einstieg. Die vom Anbieter angebotenen Originalprompts und das Kaufpaket wurden nicht abgerufen.

## 6 · Sprachen und Anzeige

Die Leiste bietet **DE**, **FR**, **IT** und **EN**. Ein Sprachparameter wie `/tour/atelier-encre?lang=fr` hat beim Öffnen Vorrang. Ohne Parameter greift die am selben lokalen Server gespeicherte Wahl, beim ersten Start Deutsch. Ein anderer Port hat einen eigenen Browserspeicher. Ein Sprachwechsel in derselben Ansicht lädt die Seite nicht neu. Der Wechsel einer Szene oder der Aufruf der externen Vorschau ist davon unabhängig.

- `identity.mjs` führt Projektnamen, Firma und Ansprechpartner. Eine Namensänderung kann die Adresse ändern. `projects.mjs` führt Kennung, Titelbild und Reihenfolge. Alte technische Dateinamen nur mit allen Verweisen ändern.
- `collection.mjs` passt die ausgelieferte Seite im Arbeitsspeicher an. `toolbar.css` gestaltet den Rahmen. `language.js` verarbeitet sichtbare Texte und Attribute, auch wenn der Viewer sie nachträglich einfügt. `locales.json` hat 733 gemeinsame Schlüssel. Die Liste je Schlüssel hat die Reihenfolge Deutsch, Französisch, Italienisch. Die englische Ausgangsform kommt aus der Seite.
- Im lokalen inneren Dokument in der Browserkonsole `SwLocale.key("English source label")` aufrufen. Bei Texten über 44 Zeichen wird eine Kennung mit `@` erzeugt. Vor jeder Änderung Leerzeichen und Satzzeichen des englischen Ausgangstextes abgleichen. Die drei Übersetzungen ergänzen, Server neu starten und über alle vier Tasten testen. Bei geänderten Langtexten die neue Kennung bilden. Kurze Labels lassen sich direkt im Katalog finden.
- Eingebettete Schriftzüge in Bildern, fremde Webseiten, technische IDs, Produktnamen und Diagnoseinformationen sind vom Übersetzungsumfang ausgenommen. Namen in der Oberfläche bezeichnen die Präsentation. Die Quellen bleiben für die technische Nachverfolgung erhalten.

## 7 · Wartung, Einbettung und Rückkehr zum geprüften Stand

`preview.mjs` bedient die Ansichten. `install.mjs` prüft vorhandene Dateien gegen SHA-256 und lädt bei einem Start ohne `--verify` fehlende Dateien aus dem projektspezifischen Katalog. Für dieses Projekt lautet der Einzelaufruf `node install.mjs ink`. Das vollständige GitHub-Startpaket enthält die Kataloge aller 19 Einträge. Die Erweiterung enthält die lokalen Medien für die sechs neuen Einträge und benötigt für deren lokale Inhalte keinen zusätzlichen Download.

Die folgende Einbettung funktioniert auf demselben Rechner mit dem festgelegten Port. Bei einer externen Bereitstellung müssen Serverpfade, iframe-Freigaben und Medienrechte separat geprüft werden. Den lokalen Server nicht direkt ins Internet öffnen.

```html
<iframe src="http://127.0.0.1:4400/tour/atelier-encre?lang=de"
  title="Atelier Encre" allow="autoplay; fullscreen; xr-spatial-tracking"
  style="width:100%;height:88vh;border:0"></iframe>
```

**Bei einer Störung** zuerst Neuinstallation und Bearbeitungen trennen. Den Server stoppen, den defekten Ordner zur Seite verschieben und das Paket frisch entpacken. Den Prüfaufruf aus Abschnitt 1 ausführen. Erst dann lokale Änderungen einzeln übernehmen. Eine abweichende Prüfsumme bei erneutem Download kann auch eine neue Version der Ursprungsdatei bedeuten. Keine abweichende Datei automatisch überschreiben. Bei eigenen Medien eine neue Version der Datei, des Katalogeintrags mit Bytezahl und SHA-256 sowie der Freigabe dokumentieren.

**Freigabeprüfung** Desktop und Mobilformat, erste Ansicht, jede Hauptinteraktion, deutsche Startsprache, Wechsel DE → FR → IT → EN → DE, Zurück-Navigation und Fehlerkonsole prüfen. Bei Ausgabe an Kunden die Rechte für Medien, Marken, Schriften und Software separat klären. Die lokale Prüfung ist keine Bestätigung der kommerziellen Nutzungsrechte oder der Richtigkeit von Immobilienangaben.

## 8 · Quellen und Nachweis

Die folgenden Adressen dienen der Überprüfung. Die exakten Abrufadressen, Dateigrössen und Prüfsummen des lokalen Bestands stehen in `manifests/ink.json`. Die Angaben zum technischen Verhalten beruhen auf den ausgelieferten Browserdateien und lokalen Tests. Es wurde kein separates, eindeutig bestätigtes öffentliches Ursprungsrepository für dieses konkrete Projekt identifiziert.

- <https://tmvdesigns.com/templates?p=ink-experience>
- <https://tmvdesigns.com/templates>
- <https://tmvdesigns.com/guides>
- <https://tmvdesigns.com/assets/index-DhGyaioK.js>
- <https://tattooshopink.lovable.app/#preview>
- <https://tattooshopink.lovable.app/assets/routes-DakYZUxJ.js>
- <https://tattooshopink.lovable.app/assets/Mannequin3D-DmQEOY1G.js>
- <https://tattooshopink.lovable.app/assets/zones-CTUo6kER.js>
