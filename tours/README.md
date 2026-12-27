# Swisseroo

**Joss Schürmann** · 13 interaktive Projekte

## Schnellstart

1. [Node.js LTS](https://nodejs.org/) ab Version 22 installieren. Weitere Pakete und ein Hosting-Konto sind für die lokale Vorschau nicht nötig.
2. Die ZIP-Datei vollständig entpacken. Bei GitHub im Ordner `tours` starten.
3. Unter Windows `Start-Windows.cmd` doppelklicken. Auf dem Mac `Start-Mac.command` öffnen oder im Terminal `node preview.mjs --install --open` ausführen.
4. Das Terminal offen lassen. Wenn der Browser nicht automatisch startet, die angezeigte Adresse mit `127.0.0.1` öffnen. Mit Ctrl+C beenden.

Der Installer prüft vorhandene Dateien und lädt fehlende Grunddaten. Das Startpaket holt beim ersten Start rund 1,96 GB von den jeweiligen Originalservern. Die einzelnen Projektpakete enthalten die Grunddaten bereits. Alle können separat laufen. Wer mehrere kombiniert, führt ihre Ordner `Swisseroo` zusammen. Die Steuerdateien sind in jedem Paket identisch. Eine direkt geöffnete HTML-Datei kann die lokale Vorschau nicht ersetzen.

## Projekte und Pakete

| Nr. | Projekt | Inhalt | Paket mit lokalen Grunddaten |
| --- | --- | --- | --- |
| 01 | Maison Aurève | Fünf Etagen, geführte Wohnungstour | Aureve-Clevia.zip |
| 02 | Résidence Clévia | Vier Ebenen, Grundrisse und Panoramen | Aureve-Clevia.zip |
| 03 | Rives d’Aveline | Tag und Nacht, Inselrundflug, Villen 05 und 07 | Rives-Aveline.zip |
| 04 | Tour Montévia | Wohnturm und Grundrisse | Vier-Residenzen.zip |
| 05 | Sonnenried | Tageslicht und Nachtansicht | Vier-Residenzen.zip |
| 06 | Lindenquai | Wohnungsauswahl und Räume | Vier-Residenzen.zip |
| 07 | Drei Gärten | Drei Häuser, Geschosse und Einheiten | Vier-Residenzen.zip |
| 08 | Stadion Alpenbogen | Tribüne, Block, Sitzplatz und VIP | Alpenbogen-Laerchenrain-Cristal.zip |
| 09 | Villa Lärchenrain | Hausbau in 960 Einzelbildern | Alpenbogen-Laerchenrain-Cristal.zip |
| 10 | Tour de Cristal | Sieben Kamerapositionen | Alpenbogen-Laerchenrain-Cristal.zip |
| 11 | Lumera Arena | Konzert, Bereich 107, Beispielplatz-ID 213 | Lumera-Arena.zip |
| 12 | Stadion Auenfels | Fussball, Bereich 107, Beispielplatz-ID 870 | Stadion-Auenfels.zip |
| 13 | Valdorin Arena | Arena, Bereich 105, Beispielplatz-ID 592 | Valdorin-Arena.zip |

Die Kennungen der Sitzplätze sind interne Schlüssel. Nach dem Einlass bis zur Gesamtansicht scrollen, einen Bereich wählen und die goldenen Plätze anklicken. Chrome oder Edge mit WebGL und WebCodecs verwenden. Die 4K-Sequenz von Lumera kann ohne Hardwarebeschleunigung länger dauern.

## Was sich anpassen lässt

Die Projektliste im Modul [identity.mjs](identity.mjs) steuert die Namen und die automatisch gebildeten Adressen wie `/tour/maison-aureve`. [branding.mjs](branding.mjs) passt Seitentitel, sichtbare Texte, Kontaktfelder, Logos und Tickets beim Ausliefern an. Der originale Player arbeitet weiterhin mit den bisherigen Asset-Pfaden. Die lokale Vorschau trennt die Präsentation von der technischen Herkunft. Die Namen sind fiktiv und die Projekte wurden geografisch nicht verlegt. Ortsdaten, Währungen und reale Architektur in den Medien bleiben erhalten.

In Bilder, 360°-Panoramen und Filmframes gerenderte Beschriftungen sind Teil des Bildes. Für die Arenaeingänge legt [signs.mjs](signs.mjs) neue Anzeigen perspektivisch über die grossen Tafeln. Insbesondere auf LED-Banden, bei bewegter Kamera und in Panoramen können ursprüngliche Schriftzüge sichtbar bleiben. Dateien unter `source` sowie Quellen- und Lizenzhinweise sind unverändert. Nur die 13 Einträge dieser Liste werden für die Präsentation angepasst. Die sieben früheren Projekte sind ausgenommen.

## Lokale Funktionen

- **01–02** enthalten die veröffentlichten Medien für Desktop und Mobilgeräte. Mehrere Ebenen teilen Räume oder Pläne.
- **03** startet beim Aussenbild 85. Die Vorschau verwendet gespeicherte Antworten für zwölf Immobilien und die SVG-Klickflächen. Die beiden Innenbesichtigungen sind zusätzlich unten im Portfolio direkt verlinkt. Werbefilm, optionaler Video-Loop, externe Verkaufsberatung und Kontaktübermittlung fehlen.
- **04–07** öffnen die eingebetteten Wohnungsviewer mit Beispieldaten. Die Umgebungskarten und Satellitenbilder brauchen Internet. Die Verfügbarkeiten sind keine Live-Daten.
- **08–10** verwenden die Browserdateien des veröffentlichten Standes vom 21. Dezember 2026. Die lokale Vorschau lässt das optionale zentrale Logo und das Vertriebswidget weg. Eine dort referenzierte optionale Audiodatei liegt in der Veröffentlichung nicht vor.
- **11–13** enthalten Einstieg, Hoch- und Querformat, Abschnittskarten und je eine geprüfte Sitzplatzroute. Weitere Sitzplatzflüge und Panoramakacheln werden bei der ersten Auswahl vom jeweiligen Originalserver abgerufen und lokal gespeichert. Die zusätzliche Liste enthält 2’128 Medienpfade. Deren fortdauernde Verfügbarkeit ist nicht garantiert. Die ältere Einzelbildvariante ohne WebCodecs ist nicht enthalten.

Die Vorschau versendet keine Anfragen an ein Verkaufsbüro und nimmt keine verbindlichen Buchungen an. Kontakte zeigen die lokale Identität. Der Ordner enthält keine privaten Bearbeitungsdateien, 3D-Modellszenen oder Kontozugänge. Nutzungsrechte für eine öffentliche oder kommerzielle Weiterverwendung sind nicht bestätigt.

## Terminal

```sh
# Nur die gewünschte Gruppe installieren
node install.mjs residences
node install.mjs fisher watsi omnya
node install.mjs caldera ashdown halden

# Installierte Dateien im Browser anzeigen
node preview.mjs --open

# Lokale Grunddaten mit den Prüfsummen vergleichen
node install.mjs --verify

# Fehlende Zusatzdateien zählen
node seats.mjs caldera ashdown halden

# Optional alle weiteren Sitzplatzmedien abrufen. Mehrere GB einplanen.
node seats.mjs caldera ashdown halden --download

# Keine zusätzlichen Sitzplatzmedien abrufen
node preview.mjs --offline --open
```

Bei einem unterbrochenen Download den gleichen Startbefehl erneut ausführen. Geänderte Dateien werden wegen der Prüfsummen abgelehnt. Dann das entsprechende Paket mit lokalen Grunddaten verwenden. Das Offline-Argument betrifft zusätzliche Sitzplatzmedien. Für eine lokale Einbettung die Portvariable `PORT` festlegen, den Server starten und die Tour mit der gewählten Portnummer einbinden.

```html
<iframe src="http://127.0.0.1:4400/tour/maison-aureve"
  title="Maison Aurève" allow="autoplay; fullscreen" allowfullscreen
  style="display:block;width:100%;height:85vh;border:0"></iframe>
```

Die lokale Adresse funktioniert auf demselben Gerät. Die HTTP-Anfragen, Videobereiche und der Sitzplatzspeicher benötigen den mitgelieferten Server. Eine öffentliche Instanz wurde nicht eingerichtet.

## Technische Dokumentation

[Untersuchung](TECHNICAL-RESEARCH.md) · [Quellen zum Kopieren](SOURCES.txt) · [Videodaten](video-analysis.csv) · [Bildmasse](image-analysis.csv) · [Vergleich der Rückflüge](reversal.csv)

Diese Dokumente nennen die ursprünglichen Projekte, damit sich Befunde prüfen lassen. Die Zusatzdateien werden nicht in der Oberfläche angezeigt.

