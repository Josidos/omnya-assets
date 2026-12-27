# Swisseroo

**Joss Schürmann** · 27 Portfolioeinträge · 26 lokal bereitgestellte Ansichten und eine externe 3D-Anprobe

## Erweiterung 28–39

Die [zwölf weiteren Projekte](editions/README.md) haben einen eigenen Starter, vier Sprachen und je eine technische Übergabe. Die Daten der Vorführfassung liegen separat in der privaten Ablage. Die bestehende Sammlung öffnet weiterhin die Projekte 01–27.

## Erweiterung 20–27

Acht Architekturprojekte aus der vorhandenen Astro-Website mit 77 Bildmotiven und sieben Filmen. Die Projektseiten sind in Deutsch, Französisch, Italienisch und Englisch verfügbar. Deutsch öffnet sich zuerst. Die lokalen Filme verwenden die unveränderten H.264-Bildspuren ohne Ton. Die vier Präsentationen mit alten Titeln erhalten im lokalen Player eigene Titelkarten. Casa Vineluce enthält zusätzlich 19 zeitlich abgestimmte Untertitel. Der Bestand von Villa Lärchenrain bleibt unverändert.

- **Nur diese acht Projekte aus GitHub** im Ordner `tours` zunächst `node install.mjs folios`, dann `node verify-folios.mjs` und anschliessend `node preview.mjs --offline --open` ausführen.
- **Offline-Paket** enthält den lokalen Starter und die 186 Ressourcen unter `source/folios`. Das Paket separat entpacken. Die Schaltflächen für den Windows- und Mac-Start prüfen vorhandene Dateien. Bei unvollständiger Installation versucht der Installer, die fehlenden Dateien nachzuladen.
- **Bearbeitung** unter [folios](folios/README.md). Titel, Karten, Sprachtexte und Untertitel sind separat konfigurierbar. Die deutschen Einzelübergaben stehen in [handovers](handovers). Die Projektlinks in der Tabelle öffnen die jeweilige Anleitung.

## Erweiterung 14–19

**Deutsch ist die Startsprache dieser sechs Ansichten.** Oben lässt sich die Sprache während des Rundgangs auf Französisch, Italienisch oder Englisch umstellen. Über die Links in der Tabelle öffnet sich die jeweilige Übergabedokumentation. Die ersten 13 Projekte behalten ihre Sprache. Die sieben früheren Einzelprojekte sind von der Erweiterung ausgenommen.

- **Swisseroo-14-19.zip** enthält 1’183 lokale Dateien und alle sechs Übergaben. Atelier Encre öffnet die englische 3D-Anprobe extern.
- **Swisseroo-19.zip** enthält den Starter und die Prüfkataloge für 19 Einträge. Er kann die Grunddaten der gesamten Sammlung laden. Alternativ nur die gewünschten Gruppen über das Terminal installieren.
- **Zusammenführen** zuerst die neue Version in einen eigenen Ordner entpacken. Vorhandene Medien aus den alten Paketen in dessen Unterordner `source` kopieren. Die neuen Startdateien beibehalten. Zum Öffnen ohne weitere Downloads `node preview.mjs --offline --open` ausführen. Die frühere Installation kann parallel bestehen bleiben.

## Schnellstart

1. [Node.js LTS](https://nodejs.org/) ab Version 22 installieren. Weitere Pakete und ein Hosting-Konto sind für die lokale Vorschau nicht nötig.
2. Die ZIP-Datei vollständig entpacken. Bei GitHub im Ordner `tours` starten.
3. Unter Windows `Start-Windows.cmd` doppelklicken. Auf dem Mac `Start-Mac.command` öffnen oder im Terminal `node preview.mjs --install --open` ausführen.
4. Das Terminal offen lassen. Wenn der Browser nicht automatisch startet, die angezeigte Adresse mit `127.0.0.1` öffnen. Mit Ctrl+C beenden.

Der Installer prüft vorhandene Dateien und lädt fehlende Grunddaten. Die vollständige Fassung für alle 27 Projekte holt beim ersten Start rund 2,33 GB von den jeweiligen Originalservern. Die einzelnen Projektpakete enthalten die Grunddaten bereits. Alle können separat laufen. Wer mehrere kombiniert, führt ihre Ordner `Swisseroo` zusammen. Beim Zusammenführen nur die Medienordner unter `source` übernehmen und immer die neuesten Steuerdateien beibehalten. Eine direkt geöffnete HTML-Datei kann die lokale Vorschau nicht ersetzen.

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
| 14 | [Maison Riveclaire](handovers/14-maison-riveclaire.md) | 3D-Wohnung mit freiem Gang | Swisseroo-14-19.zip |
| 15 | [Atelier Encre](handovers/15-atelier-encre.md) | Mehrsprachiger Einstieg zur externen 3D-Anprobe | Swisseroo-14-19.zip |
| 16 | [Lacora 12](handovers/16-lacora-12.md) | Yacht-Konfigurator und 360°-Kabine | Swisseroo-14-19.zip |
| 17 | [Tour Belrive](handovers/17-tour-belrive.md) | Etagenwahl und Wohnungsrundgang | Swisseroo-14-19.zip |
| 18 | [Villa Rochebrune](handovers/18-villa-rochebrune.md) | Gebäudeplan und separater 360°-Rundgang | Swisseroo-14-19.zip |
| 19 | [Chalet Arvenlicht](handovers/19-chalet-arvenlicht.md) | Bauablauf und Raumfolge beim Scrollen | Swisseroo-14-19.zip |
| 20 | [Villa Nériva](handovers/20-villa-neriva.md) | Inselvilla, 13 Motive | Swisseroo-20-27.zip |
| 21 | [Passage Auriol](handovers/21-passage-auriol.md) | Empfang und Lounge, 5 Motive, 1 Film | Swisseroo-20-27.zip |
| 22 | [Tour Miralac](handovers/22-tour-miralac.md) | Wohnturm am Hafen, 23 Motive, 1 Film | Swisseroo-20-27.zip |
| 23 | [Rives de Solane](handovers/23-rives-de-solane.md) | Wohnen an der Lagune, 5 Motive | Swisseroo-20-27.zip |
| 24 | [Villa Serralba](handovers/24-villa-serralba.md) | Villa am Meer, 8 Motive, 3 Filme | Swisseroo-20-27.zip |
| 25 | [Casa Vineluce](handovers/25-casa-vineluce.md) | Landhaus im Weinberg, 8 Motive, 1 Film | Swisseroo-20-27.zip |
| 26 | [Haus Tannenruh](handovers/26-haus-tannenruh.md) | Waldhaus, 8 Motive | Swisseroo-20-27.zip |
| 27 | [Haus Steinbucht](handovers/27-haus-steinbucht.md) | Haus am Ufer, 7 Motive, 1 Film | Swisseroo-20-27.zip |

Die Kennungen der Sitzplätze sind interne Schlüssel. Nach dem Einlass bis zur Gesamtansicht scrollen, einen Bereich wählen und die goldenen Plätze anklicken. Chrome oder Edge mit WebGL und WebCodecs verwenden. Die 4K-Sequenz von Lumera kann ohne Hardwarebeschleunigung länger dauern.

## Was sich anpassen lässt

Für die Projekte 20–27 ist [entries.json](folios/entries.json) massgebend. Die bisherige Projektliste im Modul [identity.mjs](identity.mjs) steuert die Namen und die automatisch gebildeten Adressen wie `/tour/maison-aureve`. [branding.mjs](branding.mjs) passt Seitentitel, sichtbare Texte, Kontaktfelder, Logos und Tickets beim Ausliefern an. Der originale Player arbeitet weiterhin mit den bisherigen Asset-Pfaden. Die lokale Vorschau trennt die Präsentation von der technischen Herkunft. Die Namen sind fiktiv und die Projekte wurden geografisch nicht verlegt. Ortsdaten, Währungen und reale Architektur in den Medien bleiben erhalten.

In Bilder, 360°-Panoramen und Filmframes gerenderte Beschriftungen sind Teil des Bildes. Für die Arenaeingänge legt [signs.mjs](signs.mjs) neue Anzeigen perspektivisch über die grossen Tafeln. Insbesondere auf LED-Banden, bei bewegter Kamera und in Panoramen können ursprüngliche Schriftzüge sichtbar bleiben. Die bisherigen Dateien unter `source` sowie Quellen- und Lizenzhinweise bleiben unverändert. Bei 20–27 enthalten die MP4-Dateien nur die Bildspur. Die Mehrsprachigkeit betrifft 14–27. Die sieben früheren Projekte sind ausgenommen.

## Lokale Funktionen

- **01–02** enthalten die veröffentlichten Medien für Desktop und Mobilgeräte. Mehrere Ebenen teilen Räume oder Pläne.
- **03** startet beim Aussenbild 85. Die Vorschau verwendet gespeicherte Antworten für zwölf Immobilien und die SVG-Klickflächen. Die beiden Innenbesichtigungen sind zusätzlich unten im Portfolio direkt verlinkt. Werbefilm, optionaler Video-Loop, externe Verkaufsberatung und Kontaktübermittlung fehlen.
- **04–07** öffnen die eingebetteten Wohnungsviewer mit Beispieldaten. Die Umgebungskarten und Satellitenbilder brauchen Internet. Die Verfügbarkeiten sind keine Live-Daten.
- **08–10** verwenden die Browserdateien des veröffentlichten Standes vom 21. Dezember 2026. Die lokale Vorschau lässt das optionale zentrale Logo und das Vertriebswidget weg. Eine dort referenzierte optionale Audiodatei liegt in der Veröffentlichung nicht vor.
- **11–13** enthalten Einstieg, Hoch- und Querformat, Abschnittskarten und je eine geprüfte Sitzplatzroute. Weitere Sitzplatzflüge und Panoramakacheln werden bei der ersten Auswahl vom jeweiligen Originalserver abgerufen und lokal gespeichert. Die zusätzliche Liste enthält 2’128 Medienpfade. Deren fortdauernde Verfügbarkeit ist nicht garantiert. Die ältere Einzelbildvariante ohne WebCodecs ist nicht enthalten.

- **14** bietet eine frei begehbare 3D-Wohnung, eine Kameraführung und 21 Infopunkte.
- **15** enthält eine lokale Anleitung. Der Anbieter stellt die eigentliche Anprobe auf Englisch bereit. Die kostenpflichtige Vorlage ist nicht enthalten.
- **16** enthält die Yacht mit fünf Ansichten, Innenraumpanorama, PNG und PDF. Die drei weiteren Portfoliotouren sind als externe Quellen dokumentiert.
- **17** bietet 29 anwählbare Ebenen mit derselben Musterwohnung.
- **18** öffnet die Objektseite mit 3D-Plan und die separate 360°-Tour.
- **19** zeigt den Bau in 246 Desktopbildern sowie zwei leichteren Serien.

Die lokale Vorschau versendet keine Anfragen an ein Verkaufsbüro und nimmt keine verbindlichen Buchungen an. Kontakte zeigen die lokale Identität. Der Ordner enthält keine privaten Bearbeitungsdateien, 3D-Modellszenen oder Kontozugänge. Nutzungsrechte für eine öffentliche oder kommerzielle Weiterverwendung sind nicht bestätigt.

## Terminal

```sh
# Nur die gewünschte Gruppe installieren
node install.mjs residences
node install.mjs fisher watsi omnya
node install.mjs caldera ashdown halden
node install.mjs apartment ink yacht the-helix the-canyon-house snowline-house

# Die acht neuen Projektseiten prüfen
node install.mjs folios
node verify-folios.mjs

# Die Ausgabe 14–19 prüfen
node install.mjs --verify apartment ink yacht the-helix the-canyon-house snowline-house
node verify-collection.mjs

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

Die vierzehn eigenständigen Übergaben für 14–27 liegen in [handovers](handovers). Jede nennt Dateibestand, Einstieg, Architektur, Änderungsstellen, Sprachen, Abnahmetests, Wiederherstellung und Referenzen. Die folgende Erstanalyse bezieht sich auf Einträge 01–13.

[Untersuchung](TECHNICAL-RESEARCH.md) · [Quellen zum Kopieren](SOURCES.txt) · [Videodaten](video-analysis.csv) · [Bildmasse](image-analysis.csv) · [Vergleich der Rückflüge](reversal.csv)

Diese Dokumente nennen die ursprünglichen Projekte, damit sich Befunde prüfen lassen. Die Zusatzdateien werden nicht in der Oberfläche angezeigt.

