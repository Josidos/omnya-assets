# 18 · Villa Rochebrune

**Gebäudeplan und separater 360°-Rundgang**  
Swisseroo · Joss Schürmann · Technische Übergabe · 27. Dezember 2026

Die lokale Objektseite vereint eine Scrollgeschichte, ein drehbares 3D-Modell, eine Galerie und eine Beispielrechnung. Eine zweite Ansicht öffnet vier 360°-Panoramen.

## 1 · Start und Bestand

| Punkt | Übergabestand |
| --- | --- |
| Lokale Adresse bei festem Port | `http://127.0.0.1:4400/tour/villa-rochebrune` |
| Ordner und Katalog | `source/the-canyon-house/` und `manifests/the-canyon-house.json` |
| Bestand | 31 Dateien · 22’945’013 Byte ohne gemeinsame Startdateien |
| Sprachen | Deutsch (Schweiz) als Standard, Französisch, Italienisch, Englisch |
| Paket | `Swisseroo-14-19.zip`, vollständig entpacken |
| Voraussetzungen | Node.js ab Version 22, aktueller Chrome oder Edge. Für 3D die Grafikbeschleunigung einschalten. |

Unter Windows `Start-Windows.cmd`, auf dem Mac `Start-Mac.command` öffnen. Das Terminal geöffnet lassen. Die automatisch vergebene Adresse steht im Terminal. Dort im Portfolio **Villa Rochebrune** anklicken. Die HTML-Dateien in `source` nicht mit Doppelklick starten. Bei einer Kombination mit älteren Versionen zuerst eine separate Kopie anlegen. Die vorhandenen `source`-Unterordner der alten Projekte in den neuen Startordner übernehmen. Alte Steuerdateien nicht über die neue Version schreiben.

Für einen festen Port PowerShell im entpackten Ordner `Swisseroo` öffnen. Die folgenden Befehle prüfen die Dateien und starten die lokale Anwendung.

```powershell
node install.mjs --verify the-canyon-house
node verify-collection.mjs the-canyon-house
$env:PORT = "4400"
node preview.mjs --offline --open
```

Auf macOS oder Linux lautet der Startbefehl `PORT=4400 node preview.mjs --offline --open`. Mit Ctrl+C beenden. Ist der Port belegt, die Portvorgabe weglassen. Der Server bindet sich an die lokale Loopback-Adresse. Interne Seiten unter `/the-canyon-house/` und `/the-canyon-house/tour`. Für den Direkteinstieg `?tour&lang=de` verwenden.

## 2 · Zwei Einstiege

Die Objektseite beginnt mit einer bildschirmfüllenden Bildfolge. Weiter unten liegen Beschreibung, ausklappbarer Grundriss, Vorher-Nachher-Regler für die Tageszeit, Galerie, Lage, Beispielkalkulation und Kontaktformular. Der zweite Einstieg ist eine separate Tour. **360°-Tour** in der oberen Leiste sowie beide Schaltflächen der Objektseite führen dorthin. **3D-Plan** führt aus der Tour wieder zum Modell.

| Direktziel ab Projektadresse | Funktion |
| --- | --- |
| `?plan&lang=de` | Zum drehbaren Grundriss |
| `?tour&lang=fr` | Französischer 360°-Rundgang |
| `?tour&lang=it` | Italienischer Rundgang |
| `?tour&lang=en` | Englischer Rundgang |

Bei der Auswahl im Luftbild führt der Wohnbereich zunächst auf die Terrasse. Über den Einstieg gelangt man in den Wohnpavillon. Andere Flächen führen unmittelbar zum entsprechenden Panorama. Die Leiste verbindet Wohnen, Schlafzimmer, Baden und Poolterrasse. Die Panoramen lassen sich drehen und zwischen Tag und Nacht mischen.

## 3 · Technische Architektur

1. `source/the-canyon-house/index.html` enthält die Objektdaten, die Zuordnung der Bilder zu neun Erzählabschnitten und die Modelllogik. `story-engine.js` verteilt den Scrollweg nach den Gewichten der Abschnitte. `story-embed.css` formatiert diese Darstellung. Ein höheres Gewicht verlängert einen Abschnitt relativ zu den anderen.
2. Der Grundriss erzeugt Geometrie direkt in Three.js r128. Die Perspektivkamera startet bei 24° vertikalem Sichtfeld. Raumkörper, Glas und Dachgruppen werden getrennt aufgebaut. Scrollen hebt die Dachgruppen an. Eine Strahlabfrage mit `THREE.Raycaster` ermittelt die Auswahl aus den Zeigerkoordinaten. Die Beschriftungen werden auf den Bildschirm projiziert.
3. `tour.html` wird lokal unter `/the-canyon-house/tour` bereitgestellt. Der Pfad ohne abschliessenden Schrägstrich ist wichtig für die relativen Medienpfade. Die 360°-Anwendung nutzt vier normierte Polygone aus `media/wings.json`. Die Faktoren betragen 2,6 für den Wohntrakt, 2,4 für Schlafzimmer und Bad sowie 2,2 für den Pool.
4. `media/pano360_*_hd.jpg` und die zugehörigen Nachtansichten liefern acht Bildstreifen. Ein Shader erzeugt daraus Rundblicke mit einer Pannini-Projektion. Der Standardanflug läuft 3,2 s. Die Balkonansicht beginnt bei 1,9 s. Die Bildsequenz ist vom echten 3D-Modell des Grundrisses getrennt.
5. Die Galerie, der Schieber zwischen den beiden Fassadenbildern und die Beispielrechnung laufen im Browser. Der lokale Formularpfad sendet keine Nachrichten an ein Verkaufssystem.

## 4 · Pflege und Abhängigkeiten

- **Adresse und Fakten.** Das fiktive Schweizer Branding ändert die ursprüngliche Wüstenlandschaft, die geografische Bezugslage und die Beispielwährung nicht. Die Objektseite enthält frei erfundene Angebotsangaben. Für einen Schweizer Einsatz Flächen, Preise, Steuersätze, Finanzierungsannahmen, Ortskarte und Formulare anhand freigegebener Daten gemeinsam umstellen.
- **Grundriss.** Bei einer baulichen Änderung die Geometrie im Modell, `P3LABELS`, Flächen im Informationsteil und die anklickbaren Polygone getrennt aktualisieren. Weder `wings.json` noch ein Bildaustausch verschiebt die Modellwände.
- **Rundgang.** Für einen neuen Raum Tag- und Nachtbild mit gleichem Horizont erzeugen, den Raum in `ROOMS` verknüpfen, Hin- und Rückweg prüfen und die Zuordnung in `wings.json` ergänzen. Die Quelle enthält im Tour-Datenblatt unbestätigte Werte. Ein Gedankenstrich bedeutet keine Nullfläche.
- **Darstellung.** Beim neuen Bildsatz den Vergleichsregler an senkrechten Fensterkanten prüfen. Die Galerie und der Rundgang können dieselben Dateien wiederverwenden. Die Nachtansichten in zweifacher Auflösung sind in dieser Ausgabe vorhanden.

## 5 · Abnahme und Grenzen

Geprüft wurden die Objektseite, der Modell-Canvas und der Wechsel über die verlinkte zweite Seite, alle vier Trefferbereiche und vier Panoramen. Die französische Oberfläche wurde in der Innenansicht mit Nachtstellung geprüft. Der Rückweg zur Luftansicht funktioniert. Die grafische Darstellung hängt von WebGL ab.

Wenn der Grundriss leer bleibt, zuerst `three.min.js` und die Browserkonsole kontrollieren. Bei fehlenden Bildern in der Tour den HTML-Pfad ohne Schrägstrich und `media/wings.json` prüfen. Ein neuer Hostingpfad benötigt die entsprechende Regel für die zweite Seite. Die Finanzierungsangaben wurden als Demo-Inhalte übernommen, ihre wirtschaftliche oder steuerliche Richtigkeit wurde nicht geprüft. Für Formular-Eingaben keine echten Kundendaten verwenden.

## 6 · Sprachen und Anzeige

Die Leiste bietet **DE**, **FR**, **IT** und **EN**. Ein Sprachparameter wie `/tour/villa-rochebrune?lang=fr` hat beim Öffnen Vorrang. Ohne Parameter greift die am selben lokalen Server gespeicherte Wahl, beim ersten Start Deutsch. Ein anderer Port hat einen eigenen Browserspeicher. Ein Sprachwechsel in derselben Ansicht lädt die Seite nicht neu. Der Wechsel einer Szene oder der Aufruf der externen Vorschau ist davon unabhängig.

- `identity.mjs` führt Projektnamen, Firma und Ansprechpartner. Eine Namensänderung kann die Adresse ändern. `projects.mjs` führt Kennung, Titelbild und Reihenfolge. Alte technische Dateinamen nur mit allen Verweisen ändern.
- `collection.mjs` passt die ausgelieferte Seite im Arbeitsspeicher an. `toolbar.css` gestaltet den Rahmen. `language.js` verarbeitet sichtbare Texte und Attribute, auch wenn der Viewer sie nachträglich einfügt. `locales.json` hat 733 gemeinsame Schlüssel. Die Liste je Schlüssel hat die Reihenfolge Deutsch, Französisch, Italienisch. Die englische Ausgangsform kommt aus der Seite.
- Im lokalen inneren Dokument in der Browserkonsole `SwLocale.key("English source label")` aufrufen. Bei Texten über 44 Zeichen wird eine Kennung mit `@` erzeugt. Vor jeder Änderung Leerzeichen und Satzzeichen des englischen Ausgangstextes abgleichen. Die drei Übersetzungen ergänzen, Server neu starten und über alle vier Tasten testen. Bei geänderten Langtexten die neue Kennung bilden. Kurze Labels lassen sich direkt im Katalog finden.
- Eingebettete Schriftzüge in Bildern, fremde Webseiten, technische IDs, Produktnamen und Diagnoseinformationen sind vom Übersetzungsumfang ausgenommen. Namen in der Oberfläche bezeichnen die Präsentation. Die Quellen bleiben für die technische Nachverfolgung erhalten.

## 7 · Wartung, Einbettung und Rückkehr zum geprüften Stand

`preview.mjs` bedient die Ansichten. `install.mjs` prüft vorhandene Dateien gegen SHA-256 und lädt bei einem Start ohne `--verify` fehlende Dateien aus dem projektspezifischen Katalog. Für dieses Projekt lautet der Einzelaufruf `node install.mjs the-canyon-house`. Das vollständige GitHub-Startpaket enthält die Kataloge aller 19 Einträge. Die Erweiterung enthält die lokalen Medien für die sechs neuen Einträge und benötigt für deren lokale Inhalte keinen zusätzlichen Download.

Die folgende Einbettung funktioniert auf demselben Rechner mit dem festgelegten Port. Bei einer externen Bereitstellung müssen Serverpfade, iframe-Freigaben und Medienrechte separat geprüft werden. Den lokalen Server nicht direkt ins Internet öffnen.

```html
<iframe src="http://127.0.0.1:4400/tour/villa-rochebrune?lang=de"
  title="Villa Rochebrune" allow="autoplay; fullscreen; xr-spatial-tracking"
  style="width:100%;height:88vh;border:0"></iframe>
```

**Bei einer Störung** zuerst Neuinstallation und Bearbeitungen trennen. Den Server stoppen, den defekten Ordner zur Seite verschieben und das Paket frisch entpacken. Den Prüfaufruf aus Abschnitt 1 ausführen. Erst dann lokale Änderungen einzeln übernehmen. Eine abweichende Prüfsumme bei erneutem Download kann auch eine neue Version der Ursprungsdatei bedeuten. Keine abweichende Datei automatisch überschreiben. Bei eigenen Medien eine neue Version der Datei, des Katalogeintrags mit Bytezahl und SHA-256 sowie der Freigabe dokumentieren.

**Freigabeprüfung** Desktop und Mobilformat, erste Ansicht, jede Hauptinteraktion, deutsche Startsprache, Wechsel DE → FR → IT → EN → DE, Zurück-Navigation und Fehlerkonsole prüfen. Bei Ausgabe an Kunden die Rechte für Medien, Marken, Schriften und Software separat klären. Die lokale Prüfung ist keine Bestätigung der kommerziellen Nutzungsrechte oder der Richtigkeit von Immobilienangaben.

## 8 · Quellen und Nachweis

Die folgenden Adressen dienen der Überprüfung. Die exakten Abrufadressen, Dateigrössen und Prüfsummen des lokalen Bestands stehen in `manifests/the-canyon-house.json`. Die Angaben zum technischen Verhalten beruhen auf den ausgelieferten Browserdateien und lokalen Tests. Es wurde kein separates, eindeutig bestätigtes öffentliches Ursprungsrepository für dieses konkrete Projekt identifiziert.

- <https://odeinteractive.com/the-canyon-house/>
- <https://odeinteractive.com/the-canyon-house/tour>
- <https://odeinteractive.com/the-canyon-house/story-embed.css?v=1>
- <https://odeinteractive.com/the-canyon-house/story-engine.js?v=16>
- <https://odeinteractive.com/the-canyon-house/media/wings.json>
- <https://odeinteractive.com/the-canyon-house/media/pano360_pool_night_hd.jpg>
- <https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js>
