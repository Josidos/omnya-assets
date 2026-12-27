# 24 · Villa Serralba

**Swisseroo · Joss Schürmann**  
Technische Übergabe vom 27. Dezember 2026 · Villa am Meer · 8 Bildmotive · 3 Filme

## 1 · Eine Villa in drei kurzen Sequenzen

Die Seite führt vom offenen Wohnraum über den Anflug und die Ankunft in die Schlaf- und Baderäume und weiter zum Pool. Drei kurze Filmschleifen unterbrechen die sieben Einzelbilder. Die letzte Aufnahme zeigt die Strassenseite.

| Merkmal | Übergabestand |
|---|---|
| Lokaler Einstieg | [Villa Serralba](http://127.0.0.1:4400/tour/villa-serralba) bei festem Port 4400 |
| Direkte Galerie | [Zur ersten Bildgruppe](http://127.0.0.1:4400/tour/villa-serralba?gallery) |
| Interne Ansicht | `/folio-24/` innerhalb der Bedienleiste |
| Projektmedien | `source/folios/projects/02_villa_cape_town/` |
| Umfang | 25 Dateien, 5’264’689 Byte einschliesslich aller Bildgrössen |
| Navigation | Rives de Solane → **Villa Serralba** → Casa Vineluce |
| Einsatz | Lokale Vorführung, keine Bestell- oder Kontaktübermittlung |

## 2 · Installation und Start

Das Archiv **Swisseroo-20-27.zip** vollständig in einen neuen Ordner entpacken. Für den Start genügt Node.js ab Version 22. Die Browseransicht läuft mit den mitgelieferten Dateien offline. Die Entwicklung mit Astro ist nur für Änderungen an der Seitenstruktur erforderlich.

1. Unter Windows im entpackten Ordner `Swisseroo` die Datei `Start-Windows.cmd` öffnen. Die macOS-Entsprechung heisst `Start-Mac.command`.
2. Das Terminal offen lassen. Falls sich kein Browser öffnet, die dort angezeigte lokale Adresse verwenden.
3. Im Portfolio **24 · Villa Serralba** wählen. Eine Projektseite öffnet sich in einem eigenen Tab.
4. Den Server nach der Vorführung mit **Ctrl+C** beenden.

Für die prüfbaren Links in diesem Dokument PowerShell im Ordner `Swisseroo` öffnen und den Port 4400 festlegen.

```powershell
node install.mjs --verify folios
node verify-folios.mjs
$env:PORT = "4400"
node preview.mjs --offline --open
```

Unter macOS oder Linux lautet die letzte Befehlsfolge `PORT=4400 node preview.mjs --offline --open`. Ist der Port belegt, eine freie Nummer einsetzen und die Links entsprechend anpassen. Der Doppelklick auf eine einzelne Seite im Unterordner `folios/pages` umgeht den Server und kann die Medien nicht auflösen.

## 3 · Rundgang und Bedienung

Jeder Clip hat eine eigene Startposition, Vorschau und Zeitleiste. Im Menü oben stehen Film 1, Film 2 und Film 3. Die Schleifen haben je 73 Bilder bei 24 Bildern pro Sekunde. Die Wiedergabe springt nach gut drei Sekunden zum Anfang des jeweiligen Clips.

Über das Auswahlfeld neben der Sprachwahl erreicht man die Galerie und die Filmabschnitte. Der Pfeil oben links führt zum Portfolio zurück. Die grosse Schlusskarte öffnet [Casa Vineluce](http://127.0.0.1:4400/tour/casa-vineluce). Die Kennziffern im folgenden Ablauf entsprechen dem Bildverzeichnis in Abschnitt 4.

**Randlos 01 → Rechts 02 → Film 1 → Eingerückt 03 → Links 04 → Film 2 → Randlos 05 → Rechts 06 → Film 3 → Eingerückt 07**

Die Seite zeigt vorgerenderte Perspektiven. Sie bietet keine frei bewegliche Kamera, keine wählbaren Wohnungen und keine abrufbaren 3D-Szenen. Das Layout verwendet die im Projekt hinterlegte Reihenfolge.

## 4 · Bildbestand und Reihenfolge

Die Tabelle nennt die tatsächliche Breite und Höhe der WebP-Dateien in Pixeln. Das Titelbild steht ausserhalb der nummerierten Galerie. Für Nummer 01 heisst die grosse Datei `villa_cape_town_gallery_01.webp`, die kleinere `villa_cape_town_gallery_01_mobile.webp`. Der Browser entscheidet anhand von Anzeigegrösse, Pixeldichte und Bildausschnitt über die Variante.

| Nr. | Motiv | Gross | Mobil |
|---|---|---|---|
| Titel | Offener Wohnbereich mit Meerblick im Abendlicht | 2400 × 1340 | 1200 × 670 |
| 01 | Villa und Pool von oben, Berge im Hintergrund | 2400 × 1340 | 1200 × 670 |
| 02 | Eine Frau betritt das Wohnzimmer mit Natursteinwänden | 2400 × 1340 | 1200 × 670 |
| 03 | Schlafzimmer mit Steinwänden und Meerblick | 2400 × 1340 | 1200 × 670 |
| 04 | Freistehende Wanne und Messingarmatur an einer Steinwand | 2400 × 1340 | 1200 × 670 |
| 05 | Zwei Freundinnen lachen auf der Poolterrasse | 2400 × 1340 | 1200 × 670 |
| 06 | Gäste im Überlaufpool in der Abendsonne | 2400 × 1340 | 1200 × 670 |
| 07 | Natursteinfassade an der Zufahrt | 2400 × 1340 | 1200 × 670 |

Für jeden neuen Clip beide Varianten und das zugehörige Vorschaubild getrennt exportieren. Beim Ersetzen nur eines Segments die zweistellige Nummer kontrollieren. Die Zeitsteuerung der anderen beiden Clips ist unabhängig.

## 5 · Film und Laufzeitverhalten

| Film | Gross | Mobil | Dauer | Bilder/s | Einzelbilder |
|---|---|---|---|---|---|
| [01](http://127.0.0.1:4400/tour/villa-serralba?film=1) | 1920 × 1072 | 1280 × 716 | 3,042 s | 24 | 73 |
| [02](http://127.0.0.1:4400/tour/villa-serralba?film=2) | 1920 × 1072 | 1280 × 716 | 3,042 s | 24 | 73 |
| [03](http://127.0.0.1:4400/tour/villa-serralba?film=3) | 1920 × 1072 | 1280 × 716 | 3,042 s | 24 | 73 |

Die drei Filmschleifen laufen ohne zusätzliche Titelkarten.

Alle Fassungen verwenden H.264 ohne Ton. Die Videopakete, Bildzahlen und Laufzeiten stimmen mit den jeweiligen visuellen Quellspuren überein. Bei der Erstauswahl lädt der Player bis einschliesslich 899 CSS-Pixeln die kleinere Datei, darüber die grössere. Der Browser lädt beim Drehen des Geräts keine zweite Fassung. Für einen Vergleich die Seite in der anderen Grösse neu öffnen.

Die Wiedergabeleiste bietet Start oder Pause, eine Zeitachse und bei Browserunterstützung Vollbild. Der lokale Server liefert angeforderte Bytebereiche mit HTTP 206. Beim direkten Öffnen einer MP4 ausserhalb der Anwendung entfallen Titelkarten und Übersetzungen. In das Bild eingebrannte Beschriftungen können dort sichtbar sein.

Die Vorlage baut mit Astro 7.3.5 die Abschnitte auf. Das ausgelieferte HTML liegt in `folios/pages/24.html`. GSAP 3.15.0 steuert die Textzeilen und die Freigabe der Bilder. Lenis 1.3.26 glättet das Scrollen bei normaler Bewegungseinstellung. Auf dem Desktop wandert der Titel bis zu 30 Prozent seiner Höhe nach oben. Die Bildmaske öffnet sich über 0,85 Sekunden. Bei reduzierter Bewegung entfällt die Einblendung.

Der Lader beobachtet die Bilder mit einem Vorlauf von anderthalb Fensterhöhen. Die Funktion `keepGalleryReady` prüft zusätzlich die Position, damit eine beim schnellen Springen noch geschlossene Maske das Bild nicht zurückhält. Bei einem leeren Feld das Netzwerkprotokoll und die Dateinamen aus Abschnitt 4 prüfen.

## 6 · Sprache und Bearbeitung

Deutsch ist die Startsprache bei einem frischen Aufruf. Über **DE**, **FR**, **IT** oder **EN** wechselt die Darstellung an derselben Stelle der Seite. Die Wahl wird pro lokalem Ursprung gespeichert. Bei einem automatisch neu vergebenen Port kann deshalb wieder Deutsch erscheinen.

| Sprache | Bezeichnung | Direkter Start |
|---|---|---|
| Deutsch | Villa am Meer | [DE](http://127.0.0.1:4400/tour/villa-serralba?lang=de) |
| Français | Villa en bord de mer | [FR](http://127.0.0.1:4400/tour/villa-serralba?lang=fr) |
| Italiano | Villa sul mare | [IT](http://127.0.0.1:4400/tour/villa-serralba?lang=it) |
| English | Oceanfront villa | [EN](http://127.0.0.1:4400/tour/villa-serralba?lang=en) |

- **Titel und Adresse** in `folios/entries.json` beim Eintrag 24 das Feld `title` ändern. Den internen Wert `02_villa_cape_town` und den Index beibehalten. Die Anwendung bildet aus dem Titel eine neue Adresse. Bestehende Einbettungen danach anpassen.
- **Sprachtexte** in `folios/labels.json` pflegen. Der Schlüssel enthält die englische Fassung, die drei Werte stehen für DE, FR und IT. Für Bildtexte verweist `folios/alternatives.json` unter `24` auf diese Schlüssel. Eintrag 0 ist das Titelbild.
- **Medienaustausch** nur in einer Arbeitskopie. Seitenverhältnis und beide Auflösungen beachten. Die Datei `manifests/folios.json` hält den geprüften Stand mit Byteangaben und SHA-256 fest. Bewusste Änderungen führen bis zur Aktualisierung des Katalogs zu einer Abweichung. Eine geänderte Arbeitskopie mit `node preview.mjs --offline --open` starten.
- **Layoutänderungen** im Quellprojekt vornehmen. Bei neuen Bildpositionen oder anderen Seitenverhältnissen die Astro-Ausgabe neu erzeugen. Der technische Ablauf steht in `folios/README.md`. Die Datei `player.js` ist generiert.

## 7 · Einbettung und Übergabetest

Im selben Serverkontext kann die öffentliche Projektroute relativ eingebettet werden. Die lokale Testadresse mit 127.0.0.1 ist nur auf dem jeweiligen Vorführgerät erreichbar. Für einen externen Auftritt müssen die Routen und Medien von einem freigegebenen Server mit HTTPS und Videobereichsanfragen angeboten werden.

```html
<iframe src="/tour/villa-serralba?lang=de"
  title="Villa Serralba" allow="autoplay; fullscreen" allowfullscreen
  style="display:block;width:100%;height:90svh;border:0"></iframe>
```

**Projektspezifischer Test.** Alle drei Filmpositionen in beliebiger Reihenfolge aufrufen. Clip 2 anhalten, zu Clip 3 wechseln und zurückkehren. Clip 2 soll pausiert bleiben. Unterhalb von Clip 3 muss noch das siebte Galeriebild folgen.

| Beobachtung | Prüfung und Abhilfe |
|---|---|
| Projekt fehlt in der Liste | In `source/folios/projects/02_villa_cape_town/` die Datei `villa_cape_town_cover_mobile.webp` suchen. Die entpackte Ordnerstruktur ab `source` wiederherstellen. |
| Sprache wechselt nicht | Die vollständige Adresse mit `?lang=fr` testen. Die sichtbare Leiste und den ersten Bildtext gemeinsam kontrollieren. |
| Einzelne Inhalte fehlen | `node install.mjs --verify folios` ausführen. Bei Abweichungen die betroffene Datei aus einer frischen Entpackung der gleichen Ausgabe zurückholen. |
| Navigation endet zu früh | Die Schlusskarte verweist auf Projekt 25. Die acht Galerien verwenden einen gemeinsamen Bestand und sollten zusammenbleiben. |

Für einen Rücksprung die aktuelle Arbeitskopie erhalten, die ZIP neu entpacken und die beiden Prüfkommandos aus Abschnitt 2 ausführen. Erwartet sind **186 geprüfte Ressourcen**, acht Projekte und 14 erfolgreiche Video-Bereichsabfragen. Erst nach der Sichtprüfung zum neuen Ordner wechseln. Ältere Sammlungen bleiben in ihrem eigenen Verzeichnis.

## 8 · Quellen und Grenzen

Die Bild- und Videoreihenfolge wurde an der veröffentlichten Seite und am GitHub-Stand `74c750493991` geprüft. Die lokalen Projekttitel sind fiktiv. Der Name benennt keine tatsächliche Adresse in der Schweiz. Die Quellen und die technische Herkunft bleiben für die Übergabe nachvollziehbar.

- [Veröffentlichte Projektansicht](https://www.omnyalab.com/work/villa-cape-town)
- [Originalmedien im Fork](https://github.com/Josidos/omnya-assets/tree/74c7504939911f956fe5c6589dea05135c1a2293/public/projects/02_villa_cape_town)
- [Daten und Medienreihenfolge](https://github.com/Josidos/omnya-assets/blob/74c7504939911f956fe5c6589dea05135c1a2293/src/data/projects.json)
- [Bildtexte im Ausgangsprojekt](https://github.com/Josidos/omnya-assets/blob/74c7504939911f956fe5c6589dea05135c1a2293/src/data/alts.json)
- [Seitenvorlage](https://github.com/Josidos/omnya-assets/blob/74c7504939911f956fe5c6589dea05135c1a2293/src/views/Project.astro)
- [Rahmen und Bildgrössen](https://github.com/Josidos/omnya-assets/blob/74c7504939911f956fe5c6589dea05135c1a2293/src/components/Frame.astro)
- [Videokomponente](https://github.com/Josidos/omnya-assets/blob/74c7504939911f956fe5c6589dea05135c1a2293/src/components/Clip.astro)
- [Animation und Ladeverhalten](https://github.com/Josidos/omnya-assets/blob/74c7504939911f956fe5c6589dea05135c1a2293/src/scripts/anim.ts)
- [Bildschirmgrenzen und Scrollen](https://github.com/Josidos/omnya-assets/blob/74c7504939911f956fe5c6589dea05135c1a2293/src/scripts/core.ts)
- [Position des Titels](https://github.com/Josidos/omnya-assets/blob/74c7504939911f956fe5c6589dea05135c1a2293/src/scripts/pages.ts)
- [Ursprüngliche Gestaltung](https://github.com/Josidos/omnya-assets/blob/74c7504939911f956fe5c6589dea05135c1a2293/src/styles/global.css)
- [Lokale Präsentation und Bearbeitungsdateien](https://github.com/Josidos/omnya-assets/tree/property-originals/tours/folios)

Das Kopierverzeichnis `Swisseroo-Quellen-20-27.txt` enthält die einzelnen Medienpfade. Für dieses Projekt sind weder Originaldateien der 3D-Szene noch ein verifizierter Produktionsprompt oder ein konkretes KI-Modell Teil des gelieferten Datensatzes. Eine kommerzielle Freigabe für Bilder, Filme oder Schriften ist nicht nachgewiesen.
