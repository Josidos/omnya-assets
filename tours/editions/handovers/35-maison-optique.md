# 35 · Maison Optique

Swisseroo · Joss Schürmann · Technische Übergabe vom 27.12.2026

## 01 · Ein Rundgang aus der Kameraperspektive

Die Oberfläche einer Kamera führt durch zehn Stationen einer Immobilie. Dazu gehören eine Fotogalerie mit 211 Motiven, eine Tarifübersicht und eine sechsstufige Anfrage.

**Lieferumfang** · 1’879 Quelldateien, davon 1’854 Rasterbilder und 0 Videos. Der Projektordner umfasst 148,5 MB vor der Verpackung. Die Originalansicht verwendet eine ausgelieferte Next.js-/React-Anwendung mit Canvas-Bildfolge.

## 02 · Installieren und öffnen

1. Das Hauptarchiv `Swisseroo-28-39.zip` entpacken. Den Ordner `Swisseroo` und die zum Projekt gehörenden Medienarchive im selben Verzeichnis behalten. Die Medienarchive bleiben geschlossen.
2. Node.js 22 oder 24 bereithalten. Unter Windows `Start-Windows.cmd` öffnen, auf dem Mac `Start-Mac.command`. Alternativ im entpackten Ordner den folgenden Befehl ausführen.
3. In der Übersicht **Maison Optique** wählen. Die Adresse beginnt mit `http://127.0.0.1`. Der Port wird beim Start vergeben. Der Projektpfad lautet `/tour/maison-optique?lang=de`.

```sh
node preview.mjs --offline --open
```

- `Swisseroo-Medien-35-1.zip` · 211 Dateien · 63.4 MB
- `Swisseroo-Medien-35-2.zip` · 1’410 Dateien · 66.5 MB

Wenn die Leiste «Kompakt» anzeigt, nennt ein Klick die fehlenden Archive. Die reduzierte Vorschau zeigt vorhandene Einzelbilder derselben Sequenz. Nach dem Kopieren der Pakete den Server mit Strg+C beenden und neu starten.

## 03 · Rundgang und Abnahme

1. Den Rundgang starten, bis zur Küche scrollen und den Wechsel der Kameraangaben verfolgen.
2. Im Portfolio einen Raumfilter wählen, eine Grossansicht öffnen, weiterblättern und mit Escape schliessen.
3. Preise öffnen, die Buchungsansicht aufrufen und Paket, Extras, Objekt, Termin, Kontakt und Übersicht ausschliesslich mit erfundenen Angaben testen.

Für die Abnahme am Desktop und am Telefon jeweils eine Ansicht öffnen, auf Französisch, Italienisch und Englisch wechseln und mit Deutsch abschliessen. Der aktuelle Bildzustand bleibt beim Umschalten bestehen. Mit dem Pfeil links oben zurück zur Projektauswahl wechseln.

## 04 · Aufbau und Mediendaten

Die Bilder für die Fahrt liegen in `tour/lg` und `tour/sm`. Die zehn Kamerastationen sind Aussenansicht, Entrée, Esszimmer, Küche, Untergeschoss, Wohnsalon, Büro, Hauptsuite, Bad und Garten. Die Galerie verbindet jede Datei in `portfolio/thumb` mit derselben Kennung in `portfolio/full`. Die elf Filme sind mit Standbildern vertreten. Für die Wiedergabe führt das Quellenverzeichnis zum Originalportfolio.

| Ordner | Anzahl | Format in px | Stopps ab 0 |
|---|---:|---|---|
| `tour/lg` | 707 | 1600 × 900 | 0, 78, 157, 236, 314, 392, 471, 550, 628, 706 |
| `tour/sm` | 707 | 720 × 1280 | 0, 78, 157, 236, 314, 392, 471, 550, 628, 706 |

Der erste Stopp mit Index 0 verweist auf die Bildnummer 0001. Alle Dateien einer Spur verwenden vier Stellen. Die Versionsangabe nach dem Fragezeichen gehört zur ursprünglichen URL.

## 05 · Dateien und Anpassungen

| Aufgabe | Ort im Ordner Swisseroo |
|---|---|
| Titel, Kurztexte, Adresse und Bildfolgen | `projects.json` · Eintrag 35 |
| Sichtbare Übersetzungen | `locales/35.json` |
| Lokale Ansicht | `source/35/index.html` |
| Programmteil der Vorlage | `source/35/_next/static/immutable/chunks/2-tz98_z6jud1.js` |
| Titelbild | `source/35/hero/living.jpg` |
| Sprachwechsel und Kontaktaktionen | `localize.js` und `guard.js` |
| Dateizugriff und lokale Adressen | `storage.mjs` und `preview.mjs` |

Für ein weiteres Bild beide WebP-Varianten sowie die Motivkennung und Raumkategorie im Datensatz der Galerie pflegen. Bei Buchungen beantwortet eine lokale Simulation die drei Schritte Verfügbarkeit, Anfahrt und Abschluss. Das ursprüngliche Speichern des Formulars im Browser ist ausgeschaltet.

Für einen Textwechsel `node wort.mjs 35 "Book"` im Programmordner aufrufen. Als Argument den englischen Ausgangstext verwenden. Die Kopfzeile der Sammlung und einzelne zusammengesetzte Texte werden direkt in `localize.js` verwaltet. Das Werkzeug gibt den Schlüssel und die Sprachwerte aus. Die Reihenfolge ist Deutsch, Französisch, Italienisch und optional Englisch. Bei drei Werten wird der Originaltext für Englisch verwendet. Kopien vor der Bearbeitung sichern und den Server neu starten.

## 06 · Prüfung und Fehlerbehebung

Bei einer unscharfen Grossansicht das Paket mit `portfolio/full` prüfen. Öffnet ein Link den falschen Bereich, die lokalen Ziele `/portfolio`, `/pricing` und `/book` kontrollieren. Für die elf Filmkarten wird kein Videostream geladen.

Der folgende Befehl vergleicht die Dateien des Projekts mit den ausgelieferten SHA-256-Werten. Nach einer bewussten Änderung meldet er die bearbeitete Datei als Abweichung. Fehlende Pakete erscheinen als offene Einträge.

```sh
node preview.mjs --verify 35
```

Wenn ein Paket fehlerhaft ist, dieselbe ZIP-Datei aus der privaten Ablage erneut kopieren. Für die Wiederherstellung den letzten funktionierenden Programmordner zusammen mit den zugehörigen Medienpaketen starten. Keine Prüfsummen der Originalausgabe überschreiben.

## 07 · Betrieb und Grenzen

Die lokale Ausgabe dient zum Vorführen. Anfragen, Termine und Zahlungen erreichen keinen Dienstleister. Nur fiktive Daten eingeben. Die Darstellung behält die ursprünglichen Masse, Preise und Ortsangaben als Beispieldaten. Deutsch ist voreingestellt. Die weiteren Sprachen lassen sich mit `?lang=fr`, `?lang=it` und `?lang=en` direkt öffnen.

Der Schweizer Projektname und die Kontaktdaten gehören zur Vorführfassung. Ursprüngliche Kennungen bleiben in technischen Pfaden und Belegen erhalten. Die ausgelieferten Browserdateien enthalten keine geprüften Entwicklungsquellen, Serverlogik, Rohszenen oder Generierungsparameter. Texte wurden teilweise maschinell übersetzt. Inhalte, Kontaktwege, Nutzungsrechte und Preise vor einer Veröffentlichung separat prüfen.

## 08 · Quellen und Programmstand

- [Projektansicht](https://realestate.lynamupmedia.com/)
- [Geladener Programmteil](https://realestate.lynamupmedia.com/_next/static/immutable/chunks/2-tz98_z6jud1.js)
- [Portfolio und elf Originalfilme](https://realestate.lynamupmedia.com/portfolio)
- [Preisansicht](https://realestate.lynamupmedia.com/pricing)
- [Anfrageansicht](https://realestate.lynamupmedia.com/book)
- [Erstes Bild einer Beispielspur](https://kgei2uwo2mrsxd22.public.blob.vercel-storage.com/tour/lg/0001.webp?v=1790650494)
- [Lokaler Adapter und Anleitungen](https://github.com/Josidos/omnya-assets/tree/property-originals/tours/editions)

Die externe Projektansicht kann sich ändern. Für den Vergleich mit der Ausgabe vom 27.12.2026 dienen die Dateiliste `checks.json` im Hauptarchiv und die Archivwerte in `packages.json`.
