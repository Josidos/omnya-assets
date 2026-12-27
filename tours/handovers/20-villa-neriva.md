# 20 · Villa Nériva

**Swisseroo · Joss Schürmann**  
Technische Übergabe vom 27. Dezember 2026 · Inselvilla · 13 Bildmotive · reine Bildgalerie

## 1 · Von der Lagune ins Haus

Das hohe Titelbild zeigt die Villa vom Pool aus. Die sechs folgenden Bildpaare führen von der Luftaufnahme und dem Beckenrand über Treppe und Küche bis zum Bad. Beim Wechsel vom Aussenraum ins Innere bleibt das helle Gestein als Bezugspunkt erhalten.

| Merkmal | Übergabestand |
|---|---|
| Lokaler Einstieg | [Villa Nériva](http://127.0.0.1:4400/tour/villa-neriva) bei festem Port 4400 |
| Direkte Galerie | [Zur ersten Bildgruppe](http://127.0.0.1:4400/tour/villa-neriva?gallery) |
| Interne Ansicht | `/folio-20/` innerhalb der Bedienleiste |
| Projektmedien | `source/folios/projects/24_dana/` |
| Umfang | 26 Dateien, 7’224’772 Byte einschliesslich aller Bildgrössen |
| Navigation | Haus Steinbucht → **Villa Nériva** → Passage Auriol |
| Einsatz | Lokale Vorführung, keine Bestell- oder Kontaktübermittlung |

## 2 · Installation und Start

Das Archiv **Swisseroo-20-27.zip** vollständig in einen neuen Ordner entpacken. Für den Start genügt Node.js ab Version 22. Die Browseransicht läuft mit den mitgelieferten Dateien offline. Die Entwicklung mit Astro ist nur für Änderungen an der Seitenstruktur erforderlich.

1. Unter Windows im entpackten Ordner `Swisseroo` die Datei `Start-Windows.cmd` öffnen. Die macOS-Entsprechung heisst `Start-Mac.command`.
2. Das Terminal offen lassen. Falls sich kein Browser öffnet, die dort angezeigte lokale Adresse verwenden.
3. Im Portfolio **20 · Villa Nériva** wählen. Eine Projektseite öffnet sich in einem eigenen Tab.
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

Die zwölf Galeriebilder sind hochformatig. Auf grossen Bildschirmen beginnt die rechte Aufnahme jedes Paars um 18 Prozent der Fensterhöhe versetzt. Auf dem Handy folgen die beiden Motive aufeinander. Eine leicht eingerückte zweite Aufnahme ist beabsichtigt.

Über das Auswahlfeld neben der Sprachwahl erreicht man die Galerie. Der Pfeil oben links führt zum Portfolio zurück. Die grosse Schlusskarte öffnet [Passage Auriol](http://127.0.0.1:4400/tour/passage-auriol). Die Kennziffern im folgenden Ablauf entsprechen dem Bildverzeichnis in Abschnitt 4.

**Bildpaar 01–02 → Bildpaar 03–04 → Bildpaar 05–06 → Bildpaar 07–08 → Bildpaar 09–10 → Bildpaar 11–12**

Die Seite zeigt vorgerenderte Perspektiven. Sie bietet keine frei bewegliche Kamera, keine wählbaren Wohnungen und keine abrufbaren 3D-Szenen. Das Layout verwendet die im Projekt hinterlegte Reihenfolge.

## 4 · Bildbestand und Reihenfolge

Die Tabelle nennt die tatsächliche Breite und Höhe der WebP-Dateien in Pixeln. Das Titelbild steht ausserhalb der nummerierten Galerie. Für Nummer 01 heisst die grosse Datei `dana_gallery_01.webp`, die kleinere `dana_gallery_01_mobile.webp`. Der Browser entscheidet anhand von Anzeigegrösse, Pixeldichte und Bildausschnitt über die Variante.

| Nr. | Motiv | Gross | Mobil |
|---|---|---|---|
| Titel | Strandvilla mit geschwungenem Pool zwischen Palmen | 1340 × 2400 | 670 × 1200 |
| 01 | Blick von oben auf Villa, Pool und weissen Sandstrand | 1340 × 2400 | 670 × 1200 |
| 02 | Blick von der Terrasse über den Pool zum Meer | 1340 × 2400 | 670 × 1200 |
| 03 | Säule aus Korallenstein neben dem Tauchbecken | 1340 × 2400 | 670 × 1200 |
| 04 | Geschwungener Beckenrand im Sonnenlicht | 1340 × 2400 | 670 × 1200 |
| 05 | Frei schwebende Treppe unter dem Oberlicht am Eingang | 1340 × 2400 | 670 × 1200 |
| 06 | Küche mit Quarzitinsel und blauen Bodenfliesen | 1340 × 2400 | 670 × 1200 |
| 07 | Messingarmatur über der Arbeitsplatte aus Quarzit | 1340 × 2400 | 670 × 1200 |
| 08 | Esstisch an der Fensterfront mit Blick auf die Palmen | 1340 × 2400 | 670 × 1200 |
| 09 | Schlafzimmer mit Zugang zur Terrasse und Meerblick | 1340 × 2400 | 670 × 1200 |
| 10 | Ankleide unter dem Oberlicht | 1340 × 2400 | 670 × 1200 |
| 11 | Bad aus Korallenstein mit zwei Waschbecken | 1340 × 2400 | 670 × 1200 |
| 12 | Badewanne aus Stein am Fenster | 1340 × 2400 | 670 × 1200 |

Das Titelbild ist ein Hochformat. Bei einem neuen Titelmotiv die Lage von Poolkante und Fassade im querformatigen Ausschnitt prüfen. Der Hintergrund füllt die Fläche mit object-fit: cover. Ein quadratischer Ersatz verkleinert den sichtbaren Bereich auf hohen Displays.

## 5 · Film und Laufzeitverhalten

Die Originalseite enthält ausschliesslich Standbilder. Im Projektordner ist daher weder ein MP4-Clip noch ein Videoposter vorgesehen. Die Bewegung beim Scrollen entsteht durch die Freigabe des Bildausschnitts.

Die Vorlage baut mit Astro 7.3.5 die Abschnitte auf. Das ausgelieferte HTML liegt in `folios/pages/20.html`. GSAP 3.15.0 steuert die Textzeilen und die Freigabe der Bilder. Lenis 1.3.26 glättet das Scrollen bei normaler Bewegungseinstellung. Auf dem Desktop wandert der Titel bis zu 30 Prozent seiner Höhe nach oben. Die Bildmaske öffnet sich über 0,85 Sekunden. Bei reduzierter Bewegung entfällt die Einblendung.

Der Lader beobachtet die Bilder mit einem Vorlauf von anderthalb Fensterhöhen. Die Funktion `keepGalleryReady` prüft zusätzlich die Position, damit eine beim schnellen Springen noch geschlossene Maske das Bild nicht zurückhält. Bei einem leeren Feld das Netzwerkprotokoll und die Dateinamen aus Abschnitt 4 prüfen.

## 6 · Sprache und Bearbeitung

Deutsch ist die Startsprache bei einem frischen Aufruf. Über **DE**, **FR**, **IT** oder **EN** wechselt die Darstellung an derselben Stelle der Seite. Die Wahl wird pro lokalem Ursprung gespeichert. Bei einem automatisch neu vergebenen Port kann deshalb wieder Deutsch erscheinen.

| Sprache | Bezeichnung | Direkter Start |
|---|---|---|
| Deutsch | Inselvilla | [DE](http://127.0.0.1:4400/tour/villa-neriva?lang=de) |
| Français | Villa insulaire | [FR](http://127.0.0.1:4400/tour/villa-neriva?lang=fr) |
| Italiano | Villa sull’isola | [IT](http://127.0.0.1:4400/tour/villa-neriva?lang=it) |
| English | Island retreat | [EN](http://127.0.0.1:4400/tour/villa-neriva?lang=en) |

- **Titel und Adresse** in `folios/entries.json` beim Eintrag 20 das Feld `title` ändern. Den internen Wert `24_dana` und den Index beibehalten. Die Anwendung bildet aus dem Titel eine neue Adresse. Bestehende Einbettungen danach anpassen.
- **Sprachtexte** in `folios/labels.json` pflegen. Der Schlüssel enthält die englische Fassung, die drei Werte stehen für DE, FR und IT. Für Bildtexte verweist `folios/alternatives.json` unter `20` auf diese Schlüssel. Eintrag 0 ist das Titelbild.
- **Medienaustausch** nur in einer Arbeitskopie. Seitenverhältnis und beide Auflösungen beachten. Die Datei `manifests/folios.json` hält den geprüften Stand mit Byteangaben und SHA-256 fest. Bewusste Änderungen führen bis zur Aktualisierung des Katalogs zu einer Abweichung. Eine geänderte Arbeitskopie mit `node preview.mjs --offline --open` starten.
- **Layoutänderungen** im Quellprojekt vornehmen. Bei neuen Bildpositionen oder anderen Seitenverhältnissen die Astro-Ausgabe neu erzeugen. Der technische Ablauf steht in `folios/README.md`. Die Datei `player.js` ist generiert.

## 7 · Einbettung und Übergabetest

Im selben Serverkontext kann die öffentliche Projektroute relativ eingebettet werden. Die lokale Testadresse mit 127.0.0.1 ist nur auf dem jeweiligen Vorführgerät erreichbar. Für einen externen Auftritt müssen die Routen und Medien von einem freigegebenen Server mit HTTPS und Videobereichsanfragen angeboten werden.

```html
<iframe src="/tour/villa-neriva?lang=de"
  title="Villa Nériva" allow="autoplay; fullscreen" allowfullscreen
  style="display:block;width:100%;height:90svh;border:0"></iframe>
```

**Projektspezifischer Test.** Beim dritten Bildpaar müssen die Treppe links und die Küche rechts zu sehen sein. Das letzte Paar zeigt die beiden Waschbecken und die Wanne. Springt ein Bild beim schnellen Scrollen verspätet auf, zunächst die Galeriedateien 05 und 06 sowie die Funktion keepGalleryReady kontrollieren.

| Beobachtung | Prüfung und Abhilfe |
|---|---|
| Projekt fehlt in der Liste | In `source/folios/projects/24_dana/` die Datei `dana_cover_mobile.webp` suchen. Die entpackte Ordnerstruktur ab `source` wiederherstellen. |
| Sprache wechselt nicht | Die vollständige Adresse mit `?lang=fr` testen. Die sichtbare Leiste und den ersten Bildtext gemeinsam kontrollieren. |
| Einzelne Inhalte fehlen | `node install.mjs --verify folios` ausführen. Bei Abweichungen die betroffene Datei aus einer frischen Entpackung der gleichen Ausgabe zurückholen. |
| Navigation endet zu früh | Die Schlusskarte verweist auf Projekt 21. Die acht Galerien verwenden einen gemeinsamen Bestand und sollten zusammenbleiben. |

Für einen Rücksprung die aktuelle Arbeitskopie erhalten, die ZIP neu entpacken und die beiden Prüfkommandos aus Abschnitt 2 ausführen. Erwartet sind **186 geprüfte Ressourcen**, acht Projekte und 14 erfolgreiche Video-Bereichsabfragen. Erst nach der Sichtprüfung zum neuen Ordner wechseln. Ältere Sammlungen bleiben in ihrem eigenen Verzeichnis.

## 8 · Quellen und Grenzen

Die Bild- und Videoreihenfolge wurde an der veröffentlichten Seite und am GitHub-Stand `74c750493991` geprüft. Die lokalen Projekttitel sind fiktiv. Der Name benennt keine tatsächliche Adresse in der Schweiz. Die Quellen und die technische Herkunft bleiben für die Übergabe nachvollziehbar.

- [Veröffentlichte Projektansicht](https://www.omnyalab.com/work/dana)
- [Originalmedien im Fork](https://github.com/Josidos/omnya-assets/tree/74c7504939911f956fe5c6589dea05135c1a2293/public/projects/24_dana)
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
