# 22 · Tour Miralac

**Swisseroo · Joss Schürmann**  
Technische Übergabe vom 27. Dezember 2026 · Wohnturm am Hafen · 23 Bildmotive · 1 Film

## 1 · Vom Boot zur Terrasse

Die Bildpaare wechseln von der Terrasse zum Boot und über den Steg in die Wohnung. Die letzten Ansichten führen auf die Terrasse zurück. Zwischen den ersten beiden Paaren und den restlichen neun Paaren liegt der hochformatige Film.

| Merkmal | Übergabestand |
|---|---|
| Lokaler Einstieg | [Tour Miralac](http://127.0.0.1:4400/tour/tour-miralac) bei festem Port 4400 |
| Direkte Galerie | [Zur ersten Bildgruppe](http://127.0.0.1:4400/tour/tour-miralac?gallery) |
| Interne Ansicht | `/folio-22/` innerhalb der Bedienleiste |
| Projektmedien | `source/folios/projects/16_samar/` |
| Umfang | 49 Dateien, 24’148’465 Byte einschliesslich aller Bildgrössen |
| Navigation | Passage Auriol → **Tour Miralac** → Rives de Solane |
| Einsatz | Lokale Vorführung, keine Bestell- oder Kontaktübermittlung |

## 2 · Installation und Start

Das Archiv **Swisseroo-20-27.zip** vollständig in einen neuen Ordner entpacken. Für den Start genügt Node.js ab Version 22. Die Browseransicht läuft mit den mitgelieferten Dateien offline. Die Entwicklung mit Astro ist nur für Änderungen an der Seitenstruktur erforderlich.

1. Unter Windows im entpackten Ordner `Swisseroo` die Datei `Start-Windows.cmd` öffnen. Die macOS-Entsprechung heisst `Start-Mac.command`.
2. Das Terminal offen lassen. Falls sich kein Browser öffnet, die dort angezeigte lokale Adresse verwenden.
3. Im Portfolio **22 · Tour Miralac** wählen. Eine Projektseite öffnet sich in einem eigenen Tab.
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

Die Videofläche ist auf 88 Prozent der verfügbaren Fensterhöhe begrenzt. Dadurch bleibt das Hochformat auf einem breiten Monitor vollständig sichtbar. Ab 35 Prozent Sichtbarkeit beginnt die automatische Vorschau. Film neu starten setzt den Zeitzeiger an den Anfang und öffnet die Bedienleiste.

Über das Auswahlfeld neben der Sprachwahl erreicht man die Galerie und den Film. Der Pfeil oben links führt zum Portfolio zurück. Die grosse Schlusskarte öffnet [Rives de Solane](http://127.0.0.1:4400/tour/rives-de-solane). Die Kennziffern im folgenden Ablauf entsprechen dem Bildverzeichnis in Abschnitt 4.

**Bildpaar 01–02 → Bildpaar 03–04 → Film 1 → Bildpaar 05–06 → Bildpaar 07–08 → Bildpaar 09–10 → Bildpaar 11–12 → Bildpaar 13–14 → Bildpaar 15–16 → Bildpaar 17–18 → Bildpaar 19–20 → Bildpaar 21–22**

Die Seite zeigt vorgerenderte Perspektiven. Sie bietet keine frei bewegliche Kamera, keine wählbaren Wohnungen und keine abrufbaren 3D-Szenen. Das Layout verwendet die im Projekt hinterlegte Reihenfolge.

## 4 · Bildbestand und Reihenfolge

Die Tabelle nennt die tatsächliche Breite und Höhe der WebP-Dateien in Pixeln. Das Titelbild steht ausserhalb der nummerierten Galerie. Für Nummer 01 heisst die grosse Datei `samar_gallery_01.webp`, die kleinere `samar_gallery_01_mobile.webp`. Der Browser entscheidet anhand von Anzeigegrösse, Pixeldichte und Bildausschnitt über die Variante.

| Nr. | Motiv | Gross | Mobil |
|---|---|---|---|
| Titel | Geschwungene Terrassen über dem Jachthafen bei Sonnenuntergang | 1340 × 2400 | 670 × 1200 |
| 01 | Ein Mann stellt zwei Gläser auf den Terrassentisch | 1340 × 2400 | 670 × 1200 |
| 02 | Champagnerglas auf der Steinplatte | 1340 × 2400 | 670 × 1200 |
| 03 | Tief stehende Sonne hinter der Glasbrüstung | 1340 × 2400 | 670 × 1200 |
| 04 | Blick von oben auf ein Boot zwischen den Jachten | 1340 × 2400 | 670 × 1200 |
| 05 | Eine Frau sitzt am Bug, dahinter der Wohnturm | 1340 × 2400 | 670 × 1200 |
| 06 | Tief gebundener Haarknoten vor dem unscharfen Turm | 1340 × 2400 | 670 × 1200 |
| 07 | Absatzschuhe auf den weissen Bootspolstern | 1340 × 2400 | 670 × 1200 |
| 08 | Mit den Schuhen in der Hand vom Boot auf den Holzsteg | 1340 × 2400 | 670 × 1200 |
| 09 | Barfuss auf dem Teakdeck neben einer Festmacherleine | 1340 × 2400 | 670 × 1200 |
| 10 | Barfuss am Wasser entlang | 1340 × 2400 | 670 × 1200 |
| 11 | Schuhe in der Hand auf der Promenade aus Travertin | 1340 × 2400 | 670 × 1200 |
| 12 | Raumhohe Fenster im Wohnzimmer über dem Hafen | 1340 × 2400 | 670 × 1200 |
| 13 | Finger an der Scheibe, davor ein Sessel aus Bouclé | 1340 × 2400 | 670 × 1200 |
| 14 | Schuhe auf dem petrolfarbenen Teppich im Wohnzimmer | 1340 × 2400 | 670 × 1200 |
| 15 | Leichter Vorhang vor der offenen Glasfront | 1340 × 2400 | 670 × 1200 |
| 16 | Silhouette hinter dem Vorhang im Gegenlicht | 1340 × 2400 | 670 × 1200 |
| 17 | Schlafzimmer mit Blick auf die Hochhäuser | 1340 × 2400 | 670 × 1200 |
| 18 | Bett und Nachttischleuchte vor der Stadtkulisse | 1340 × 2400 | 670 × 1200 |
| 19 | Anstossen auf der Terrasse in der Dämmerung | 1340 × 2400 | 670 × 1200 |
| 20 | Nahaufnahme der Gläser und einer Hand am Arm | 1340 × 2400 | 670 × 1200 |
| 21 | Zwei Gläser treffen sich vor der Skyline | 1340 × 2400 | 670 × 1200 |
| 22 | Terrassenbogen über dem Hafen in der blauen Stunde | 1340 × 2400 | 670 × 1200 |

Beim Austausch ein Video im Seitenverhältnis 9 zu 16 liefern. Eine horizontale Fassung würde innerhalb der schmalen Filmfläche beschnitten. Die zentrale Bildachse der Szene und der Horizont sollten in beiden Auflösungen identisch bleiben.

## 5 · Film und Laufzeitverhalten

| Film | Gross | Mobil | Dauer | Bilder/s | Einzelbilder |
|---|---|---|---|---|---|
| [01](http://127.0.0.1:4400/tour/tour-miralac?film=1) | 1080 × 1920 | 720 × 1280 | 45,958 s | 24 | 1’103 |

Die lokale Ansicht verwendet den Projektnamen ab 39,7 s als Titelkarte. Die Zeiten lassen sich unter `titleCard` anpassen.

Alle Fassungen verwenden H.264 ohne Ton. Die Videopakete, Bildzahlen und Laufzeiten stimmen mit den jeweiligen visuellen Quellspuren überein. Bei der Erstauswahl lädt der Player bis einschliesslich 899 CSS-Pixeln die kleinere Datei, darüber die grössere. Der Browser lädt beim Drehen des Geräts keine zweite Fassung. Für einen Vergleich die Seite in der anderen Grösse neu öffnen.

Die Wiedergabeleiste bietet Start oder Pause, eine Zeitachse und bei Browserunterstützung Vollbild. Der lokale Server liefert angeforderte Bytebereiche mit HTTP 206. Beim direkten Öffnen einer MP4 ausserhalb der Anwendung entfallen Titelkarten und Übersetzungen. In das Bild eingebrannte Beschriftungen können dort sichtbar sein.

Die Vorlage baut mit Astro 7.3.5 die Abschnitte auf. Das ausgelieferte HTML liegt in `folios/pages/22.html`. GSAP 3.15.0 steuert die Textzeilen und die Freigabe der Bilder. Lenis 1.3.26 glättet das Scrollen bei normaler Bewegungseinstellung. Auf dem Desktop wandert der Titel bis zu 30 Prozent seiner Höhe nach oben. Die Bildmaske öffnet sich über 0,85 Sekunden. Bei reduzierter Bewegung entfällt die Einblendung.

Der Lader beobachtet die Bilder mit einem Vorlauf von anderthalb Fensterhöhen. Die Funktion `keepGalleryReady` prüft zusätzlich die Position, damit eine beim schnellen Springen noch geschlossene Maske das Bild nicht zurückhält. Bei einem leeren Feld das Netzwerkprotokoll und die Dateinamen aus Abschnitt 4 prüfen.

## 6 · Sprache und Bearbeitung

Deutsch ist die Startsprache bei einem frischen Aufruf. Über **DE**, **FR**, **IT** oder **EN** wechselt die Darstellung an derselben Stelle der Seite. Die Wahl wird pro lokalem Ursprung gespeichert. Bei einem automatisch neu vergebenen Port kann deshalb wieder Deutsch erscheinen.

| Sprache | Bezeichnung | Direkter Start |
|---|---|---|
| Deutsch | Wohnturm am Hafen | [DE](http://127.0.0.1:4400/tour/tour-miralac?lang=de) |
| Français | Tour sur le port | [FR](http://127.0.0.1:4400/tour/tour-miralac?lang=fr) |
| Italiano | Torre sul porto | [IT](http://127.0.0.1:4400/tour/tour-miralac?lang=it) |
| English | Marina tower | [EN](http://127.0.0.1:4400/tour/tour-miralac?lang=en) |

- **Titel und Adresse** in `folios/entries.json` beim Eintrag 22 das Feld `title` ändern. Den internen Wert `16_samar` und den Index beibehalten. Die Anwendung bildet aus dem Titel eine neue Adresse. Bestehende Einbettungen danach anpassen.
- **Sprachtexte** in `folios/labels.json` pflegen. Der Schlüssel enthält die englische Fassung, die drei Werte stehen für DE, FR und IT. Für Bildtexte verweist `folios/alternatives.json` unter `22` auf diese Schlüssel. Eintrag 0 ist das Titelbild.
- **Medienaustausch** nur in einer Arbeitskopie. Seitenverhältnis und beide Auflösungen beachten. Die Datei `manifests/folios.json` hält den geprüften Stand mit Byteangaben und SHA-256 fest. Bewusste Änderungen führen bis zur Aktualisierung des Katalogs zu einer Abweichung. Eine geänderte Arbeitskopie mit `node preview.mjs --offline --open` starten.
- **Layoutänderungen** im Quellprojekt vornehmen. Bei neuen Bildpositionen oder anderen Seitenverhältnissen die Astro-Ausgabe neu erzeugen. Der technische Ablauf steht in `folios/README.md`. Die Datei `player.js` ist generiert.

## 7 · Einbettung und Übergabetest

Im selben Serverkontext kann die öffentliche Projektroute relativ eingebettet werden. Die lokale Testadresse mit 127.0.0.1 ist nur auf dem jeweiligen Vorführgerät erreichbar. Für einen externen Auftritt müssen die Routen und Medien von einem freigegebenen Server mit HTTPS und Videobereichsanfragen angeboten werden.

```html
<iframe src="/tour/tour-miralac?lang=de"
  title="Tour Miralac" allow="autoplay; fullscreen" allowfullscreen
  style="display:block;width:100%;height:90svh;border:0"></iframe>
```

**Projektspezifischer Test.** Zuerst vier Galeriebilder und danach den Film zählen. Bei 12 Sekunden ist das Boot vor dem Turm zu sehen, bei 21 Sekunden der Wohnraum und bei 33 Sekunden die Terrasse. Die Folge endet mit dem beleuchteten Hafen. Auf dem Smartphone besonders das letzte Bildpaar prüfen.

| Beobachtung | Prüfung und Abhilfe |
|---|---|
| Projekt fehlt in der Liste | In `source/folios/projects/16_samar/` die Datei `samar_cover_mobile.webp` suchen. Die entpackte Ordnerstruktur ab `source` wiederherstellen. |
| Sprache wechselt nicht | Die vollständige Adresse mit `?lang=fr` testen. Die sichtbare Leiste und den ersten Bildtext gemeinsam kontrollieren. |
| Einzelne Inhalte fehlen | `node install.mjs --verify folios` ausführen. Bei Abweichungen die betroffene Datei aus einer frischen Entpackung der gleichen Ausgabe zurückholen. |
| Navigation endet zu früh | Die Schlusskarte verweist auf Projekt 23. Die acht Galerien verwenden einen gemeinsamen Bestand und sollten zusammenbleiben. |

Für einen Rücksprung die aktuelle Arbeitskopie erhalten, die ZIP neu entpacken und die beiden Prüfkommandos aus Abschnitt 2 ausführen. Erwartet sind **186 geprüfte Ressourcen**, acht Projekte und 14 erfolgreiche Video-Bereichsabfragen. Erst nach der Sichtprüfung zum neuen Ordner wechseln. Ältere Sammlungen bleiben in ihrem eigenen Verzeichnis.

## 8 · Quellen und Grenzen

Die Bild- und Videoreihenfolge wurde an der veröffentlichten Seite und am GitHub-Stand `74c750493991` geprüft. Die lokalen Projekttitel sind fiktiv. Der Name benennt keine tatsächliche Adresse in der Schweiz. Die Quellen und die technische Herkunft bleiben für die Übergabe nachvollziehbar.

- [Veröffentlichte Projektansicht](https://www.omnyalab.com/work/samar)
- [Originalmedien im Fork](https://github.com/Josidos/omnya-assets/tree/74c7504939911f956fe5c6589dea05135c1a2293/public/projects/16_samar)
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
