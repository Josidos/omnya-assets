# 39 · Tour Auralis

Swisseroo · Joss Schürmann · Technische Übergabe vom 27.12.2026

## 01 · Von der Fassade ins Penthouse

Die Fassade ist ein Foto mit 30 anklickbaren SVG-Flächen. Ein gestaffelter Übergang verbindet die gewählte Etage mit der räumlichen Grundrissansicht und den Zimmern. Alle 18 stummen Videodateien liegen im Hauptarchiv.

**Lieferumfang** · 41 Quelldateien, davon 11 Rasterbilder und 18 Videos. Der Projektordner umfasst 54,9 MB vor der Verpackung. Die Originalansicht verwendet HTML, CSS, JavaScript, SVG und einen HTML5-Videoplayer.

## 02 · Installieren und öffnen

1. Das Hauptarchiv `Swisseroo-28-39.zip` entpacken. Den Ordner `Swisseroo` und die zum Projekt gehörenden Medienarchive im selben Verzeichnis behalten. Die Medienarchive bleiben geschlossen.
2. Node.js 22 oder 24 bereithalten. Unter Windows `Start-Windows.cmd` öffnen, auf dem Mac `Start-Mac.command`. Alternativ im entpackten Ordner den folgenden Befehl ausführen.
3. In der Übersicht **Tour Auralis** wählen. Die Adresse beginnt mit `http://127.0.0.1`. Der Port wird beim Start vergeben. Der Projektpfad lautet `/tour/tour-auralis?lang=de`.

```sh
node preview.mjs --offline --open
```

Alle Medien sind im Hauptarchiv enthalten.

Wenn die Leiste «Kompakt» anzeigt, nennt ein Klick die fehlenden Archive. Die reduzierte Vorschau zeigt vorhandene Einzelbilder derselben Sequenz. Nach dem Kopieren der Pakete den Server mit Strg+C beenden und neu starten.

## 03 · Rundgang und Abnahme

1. Auf dem Desktop Etage 22 anklicken. Auf einem Touchscreen eine Etage antippen und über die Schaltfläche öffnen.
2. Im Grundriss der Wohnung A einen der drei Raumpunkte wählen. Im Raum die Sprache wechseln und zum Grundriss zurückkehren.
3. Zurück zum Turm wechseln und Etage 33 öffnen. Das Penthouse bietet vier Räume. Den Rückweg über die Schaltflächen oder Escape ausprobieren.

Für die Abnahme am Desktop und am Telefon jeweils eine Ansicht öffnen, auf Französisch, Italienisch und Englisch wechseln und mit Deutsch abschliessen. Der aktuelle Bildzustand bleibt beim Umschalten bestehen. Mit dem Pfeil links oben zurück zur Projektauswahl wechseln.

## 04 · Aufbau und Mediendaten

Die Etagen 4 bis 29 verwenden Wohnung A, 30 bis 33 das Penthouse. Die oberste Etage hat einen eigenen Titel. Die Koordinaten beziehen sich auf eine Fläche von 5’504 × 3’072. Die Fassadenbänder reichen von x = 2’218 bis x = 3’282. In `app.js` definieren `LINES` die Höhen und `UNITS` die Positionen der Raumpunkte in Prozent. Die 30 Etagen greifen auf zwei Grundrisse und sieben Raumansichten zurück.

| Ansicht | Etagen | Räume | Videopaare |
|---|---|---|---|
| Wohnung A | 4–29 | Wohnen und Küche, Schlafzimmer, Bad | 4 |
| Penthouse | 30–33 | Wohnsalon, Profiküche, Hauptsuite, Wellnessbad | 5 |

Die Zahl der Videopaare umfasst auch den Übergang zwischen Fassade und Grundriss. In `assets/` liegen zusätzlich elf JPEG-Dateien für Fassade, Grundrisse und Zimmer.

## 05 · Dateien und Anpassungen

| Aufgabe | Ort im Ordner Swisseroo |
|---|---|
| Titel, Kurztexte, Adresse und Bildfolgen | `projects.json` · Eintrag 39 |
| Sichtbare Übersetzungen | `locales/39.json` |
| Lokale Ansicht | `source/39/index.html` |
| Programmteil der Vorlage | `source/39/app.js` |
| Titelbild | `source/39/assets/tower.jpg` |
| Sprachwechsel und Kontaktaktionen | `localize.js` und `guard.js` |
| Dateizugriff und lokale Adressen | `storage.mjs` und `preview.mjs` |

Eine neue Ansicht benötigt ein Standbild, den Hinweg und den Rückweg. Die neun Clip-Paare in `assets/clips/` verwenden das Suffix `_rev` für den Rückweg. `clips.js` enthält die Abspielraten sowie die Bewegungsdaten der ersten Bilder. Für Ersatzmaterial Bildausschnitt, Anfang und Ende mit dem Standbild abgleichen. Die Clips laufen mit 24 Bildern pro Sekunde. Zwölf haben 1’600 × 900 Pixel. Die Paare A_bed, A_living und P_suite haben jeweils 1’600 × 890 Pixel.

Für einen Textwechsel `node wort.mjs 39 "Book"` im Programmordner aufrufen. Als Argument den englischen Ausgangstext verwenden. Die Kopfzeile der Sammlung und einzelne zusammengesetzte Texte werden direkt in `localize.js` verwaltet. Das Werkzeug gibt den Schlüssel und die Sprachwerte aus. Die Reihenfolge ist Deutsch, Französisch, Italienisch und optional Englisch. Bei drei Werten wird der Originaltext für Englisch verwendet. Kopien vor der Bearbeitung sichern und den Server neu starten.

## 06 · Prüfung und Fehlerbehebung

Bei einem Sprung am Übergang die Werte `lead`, `from` und `rate` in `clips.js` mit dem jeweiligen Film vergleichen. Der Browser lädt die Clips vollständig in lokale Blob-URLs. Bei fehlendem Film greift der Übergang aus dem Anwendungscode. Preis und Status werden errechnet. Die drei oberen Rubriken sind in der Vorlage Text, nur die Besichtigung löst eine Demo-Meldung aus.

Der folgende Befehl vergleicht die Dateien des Projekts mit den ausgelieferten SHA-256-Werten. Nach einer bewussten Änderung meldet er die bearbeitete Datei als Abweichung. Fehlende Pakete erscheinen als offene Einträge.

```sh
node preview.mjs --verify 39
```

Wenn ein Paket fehlerhaft ist, dieselbe ZIP-Datei aus der privaten Ablage erneut kopieren. Für die Wiederherstellung den letzten funktionierenden Programmordner zusammen mit den zugehörigen Medienpaketen starten. Keine Prüfsummen der Originalausgabe überschreiben.

## 07 · Betrieb und Grenzen

Die lokale Ausgabe dient zum Vorführen. Anfragen, Termine und Zahlungen erreichen keinen Dienstleister. Nur fiktive Daten eingeben. Die Darstellung behält die ursprünglichen Masse, Preise und Ortsangaben als Beispieldaten. Deutsch ist voreingestellt. Die weiteren Sprachen lassen sich mit `?lang=fr`, `?lang=it` und `?lang=en` direkt öffnen.

Der Schweizer Projektname und die Kontaktdaten gehören zur Vorführfassung. Ursprüngliche Kennungen bleiben in technischen Pfaden und Belegen erhalten. Die ausgelieferten Browserdateien enthalten keine geprüften Entwicklungsquellen, Serverlogik, Rohszenen oder Generierungsparameter. Texte wurden teilweise maschinell übersetzt. Inhalte, Kontaktwege, Nutzungsrechte und Preise vor einer Veröffentlichung separat prüfen.

## 08 · Quellen und Programmstand

- [Projektansicht](https://solenne-tower-demo.vercel.app/)
- [Geladener Programmteil](https://solenne-tower-demo.vercel.app/app.js)
- [Bewegungsdaten und Clipzuordnung](https://solenne-tower-demo.vercel.app/clips.js)
- [Stile der Originalansicht](https://solenne-tower-demo.vercel.app/style.css)
- [Lokaler Adapter und Anleitungen](https://github.com/Josidos/omnya-assets/tree/property-originals/tours/editions)

Die externe Projektansicht kann sich ändern. Für den Vergleich mit der Ausgabe vom 27.12.2026 dienen die Dateiliste `checks.json` im Hauptarchiv und die Archivwerte in `packages.json`.
