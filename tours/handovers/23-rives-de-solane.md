# 23 · Rives de Solane

**Swisseroo · Joss Schürmann**  
Technische Übergabe vom 27. Dezember 2026 · Wohnen an der Lagune · 5 Bildmotive · reine Bildgalerie

## 1 · Von der Strasse auf die Dachterrasse

Das Titelmotiv ordnet drei gestaffelte Baukörper am Wasser ein. Die vier folgenden Aufnahmen zeigen den Eingang, den beleuchteten Pool, das Wohnzimmer und die Dachterrasse. Der Lichtwechsel entsteht durch die Wahl der Bilder.

| Merkmal | Übergabestand |
|---|---|
| Lokaler Einstieg | [Rives de Solane](http://127.0.0.1:4400/tour/rives-de-solane) bei festem Port 4400 |
| Direkte Galerie | [Zur ersten Bildgruppe](http://127.0.0.1:4400/tour/rives-de-solane?gallery) |
| Interne Ansicht | `/folio-23/` innerhalb der Bedienleiste |
| Projektmedien | `source/folios/projects/18_residence_77/` |
| Umfang | 10 Dateien, 2’883’718 Byte einschliesslich aller Bildgrössen |
| Navigation | Tour Miralac → **Rives de Solane** → Villa Serralba |
| Einsatz | Lokale Vorführung, keine Bestell- oder Kontaktübermittlung |

## 2 · Installation und Start

Das Archiv **Swisseroo-20-27.zip** vollständig in einen neuen Ordner entpacken. Für den Start genügt Node.js ab Version 22. Die Browseransicht läuft mit den mitgelieferten Dateien offline. Die Entwicklung mit Astro ist nur für Änderungen an der Seitenstruktur erforderlich.

1. Unter Windows im entpackten Ordner `Swisseroo` die Datei `Start-Windows.cmd` öffnen. Die macOS-Entsprechung heisst `Start-Mac.command`.
2. Das Terminal offen lassen. Falls sich kein Browser öffnet, die dort angezeigte lokale Adresse verwenden.
3. Im Portfolio **23 · Rives de Solane** wählen. Eine Projektseite öffnet sich in einem eigenen Tab.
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

Im Quellprojekt lautet die interne Objektkennung 18_residence_77. Der öffentliche Pfad endet dagegen auf burtville. Diese Zuordnung erklärt, weshalb eine reine Dateisuche nach dem Namen des Projekts die vollständige Galerie übersieht.

Über das Auswahlfeld neben der Sprachwahl erreicht man die Galerie. Der Pfeil oben links führt zum Portfolio zurück. Die grosse Schlusskarte öffnet [Villa Serralba](http://127.0.0.1:4400/tour/villa-serralba). Die Kennziffern im folgenden Ablauf entsprechen dem Bildverzeichnis in Abschnitt 4.

**Randlos 01 → Rechts 02 → Eingerückt 03 → Links 04**

Die Seite zeigt vorgerenderte Perspektiven. Sie bietet keine frei bewegliche Kamera, keine wählbaren Wohnungen und keine abrufbaren 3D-Szenen. Das Layout verwendet die im Projekt hinterlegte Reihenfolge.

## 4 · Bildbestand und Reihenfolge

Die Tabelle nennt die tatsächliche Breite und Höhe der WebP-Dateien in Pixeln. Das Titelbild steht ausserhalb der nummerierten Galerie. Für Nummer 01 heisst die grosse Datei `residence_77_gallery_01.webp`, die kleinere `residence_77_gallery_01_mobile.webp`. Der Browser entscheidet anhand von Anzeigegrösse, Pixeldichte und Bildausschnitt über die Variante.

| Nr. | Motiv | Gross | Mobil |
|---|---|---|---|
| Titel | Drei gestaffelte Türme an der Lagune hinter Strand und Dünengras | 2400 × 1610 | 1200 × 805 |
| 01 | Eingang an der Strasse unter palmenbestandenen Terrassen | 2400 × 1610 | 1200 × 805 |
| 02 | Poolterrasse vor der beleuchteten Stadt am anderen Ufer | 2400 × 1610 | 1200 × 805 |
| 03 | Wohnzimmer mit Kassettendecke aus Eichenholz und Meerblick | 2400 × 1610 | 1200 × 805 |
| 04 | Dachterrasse mit Feuerstelle und Palmen bei Sonnenuntergang | 2400 × 1610 | 1200 × 805 |

Die ursprüngliche Ordnerkennung und den Dateipräfix residence_77 beibehalten. Für eine neue Präsentationsbezeichnung nur den Eintrag in entries.json ändern. Bei fehlender Datei zuerst den internen Ordner prüfen.

## 5 · Film und Laufzeitverhalten

Die Originalseite enthält ausschliesslich Standbilder. Im Projektordner ist daher weder ein MP4-Clip noch ein Videoposter vorgesehen. Die Bewegung beim Scrollen entsteht durch die Freigabe des Bildausschnitts.

Die Vorlage baut mit Astro 7.3.5 die Abschnitte auf. Das ausgelieferte HTML liegt in `folios/pages/23.html`. GSAP 3.15.0 steuert die Textzeilen und die Freigabe der Bilder. Lenis 1.3.26 glättet das Scrollen bei normaler Bewegungseinstellung. Auf dem Desktop wandert der Titel bis zu 30 Prozent seiner Höhe nach oben. Die Bildmaske öffnet sich über 0,85 Sekunden. Bei reduzierter Bewegung entfällt die Einblendung.

Der Lader beobachtet die Bilder mit einem Vorlauf von anderthalb Fensterhöhen. Die Funktion `keepGalleryReady` prüft zusätzlich die Position, damit eine beim schnellen Springen noch geschlossene Maske das Bild nicht zurückhält. Bei einem leeren Feld das Netzwerkprotokoll und die Dateinamen aus Abschnitt 4 prüfen.

## 6 · Sprache und Bearbeitung

Deutsch ist die Startsprache bei einem frischen Aufruf. Über **DE**, **FR**, **IT** oder **EN** wechselt die Darstellung an derselben Stelle der Seite. Die Wahl wird pro lokalem Ursprung gespeichert. Bei einem automatisch neu vergebenen Port kann deshalb wieder Deutsch erscheinen.

| Sprache | Bezeichnung | Direkter Start |
|---|---|---|
| Deutsch | Wohnen an der Lagune | [DE](http://127.0.0.1:4400/tour/rives-de-solane?lang=de) |
| Français | Résidences sur la lagune | [FR](http://127.0.0.1:4400/tour/rives-de-solane?lang=fr) |
| Italiano | Residenze sulla laguna | [IT](http://127.0.0.1:4400/tour/rives-de-solane?lang=it) |
| English | Lagoon residences | [EN](http://127.0.0.1:4400/tour/rives-de-solane?lang=en) |

- **Titel und Adresse** in `folios/entries.json` beim Eintrag 23 das Feld `title` ändern. Den internen Wert `18_residence_77` und den Index beibehalten. Die Anwendung bildet aus dem Titel eine neue Adresse. Bestehende Einbettungen danach anpassen.
- **Sprachtexte** in `folios/labels.json` pflegen. Der Schlüssel enthält die englische Fassung, die drei Werte stehen für DE, FR und IT. Für Bildtexte verweist `folios/alternatives.json` unter `23` auf diese Schlüssel. Eintrag 0 ist das Titelbild.
- **Medienaustausch** nur in einer Arbeitskopie. Seitenverhältnis und beide Auflösungen beachten. Die Datei `manifests/folios.json` hält den geprüften Stand mit Byteangaben und SHA-256 fest. Bewusste Änderungen führen bis zur Aktualisierung des Katalogs zu einer Abweichung. Eine geänderte Arbeitskopie mit `node preview.mjs --offline --open` starten.
- **Layoutänderungen** im Quellprojekt vornehmen. Bei neuen Bildpositionen oder anderen Seitenverhältnissen die Astro-Ausgabe neu erzeugen. Der technische Ablauf steht in `folios/README.md`. Die Datei `player.js` ist generiert.

## 7 · Einbettung und Übergabetest

Im selben Serverkontext kann die öffentliche Projektroute relativ eingebettet werden. Die lokale Testadresse mit 127.0.0.1 ist nur auf dem jeweiligen Vorführgerät erreichbar. Für einen externen Auftritt müssen die Routen und Medien von einem freigegebenen Server mit HTTPS und Videobereichsanfragen angeboten werden.

```html
<iframe src="/tour/rives-de-solane?lang=de"
  title="Rives de Solane" allow="autoplay; fullscreen" allowfullscreen
  style="display:block;width:100%;height:90svh;border:0"></iframe>
```

**Projektspezifischer Test.** Das zweite Galeriebild rechts zeigt die nächtliche Poolterrasse. Das dritte ist breiter und zeigt die Kassettendecke. Im vierten liegt die Feuerstelle im Vordergrund. Das Auswahlfeld darf keinen Film anbieten.

| Beobachtung | Prüfung und Abhilfe |
|---|---|
| Projekt fehlt in der Liste | In `source/folios/projects/18_residence_77/` die Datei `residence_77_cover_mobile.webp` suchen. Die entpackte Ordnerstruktur ab `source` wiederherstellen. |
| Sprache wechselt nicht | Die vollständige Adresse mit `?lang=fr` testen. Die sichtbare Leiste und den ersten Bildtext gemeinsam kontrollieren. |
| Einzelne Inhalte fehlen | `node install.mjs --verify folios` ausführen. Bei Abweichungen die betroffene Datei aus einer frischen Entpackung der gleichen Ausgabe zurückholen. |
| Navigation endet zu früh | Die Schlusskarte verweist auf Projekt 24. Die acht Galerien verwenden einen gemeinsamen Bestand und sollten zusammenbleiben. |

Für einen Rücksprung die aktuelle Arbeitskopie erhalten, die ZIP neu entpacken und die beiden Prüfkommandos aus Abschnitt 2 ausführen. Erwartet sind **186 geprüfte Ressourcen**, acht Projekte und 14 erfolgreiche Video-Bereichsabfragen. Erst nach der Sichtprüfung zum neuen Ordner wechseln. Ältere Sammlungen bleiben in ihrem eigenen Verzeichnis.

## 8 · Quellen und Grenzen

Die Bild- und Videoreihenfolge wurde an der veröffentlichten Seite und am GitHub-Stand `74c750493991` geprüft. Die lokalen Projekttitel sind fiktiv. Der Name benennt keine tatsächliche Adresse in der Schweiz. Die Quellen und die technische Herkunft bleiben für die Übergabe nachvollziehbar.

- [Veröffentlichte Projektansicht](https://www.omnyalab.com/work/burtville)
- [Originalmedien im Fork](https://github.com/Josidos/omnya-assets/tree/74c7504939911f956fe5c6589dea05135c1a2293/public/projects/18_residence_77)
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
