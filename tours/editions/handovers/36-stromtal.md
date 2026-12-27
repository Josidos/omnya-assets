# 36 · Stromtal

Swisseroo · Joss Schürmann · Technische Übergabe vom 27.12.2026

## 01 · Vom Verteiler bis zur Ladestation

Die Reise folgt dem Strom durch ein Haus. Einzelne Sicherungen verändern die Beleuchtung, danach folgen Notstromversorgung und Ladestation.

**Lieferumfang** · 834 Quelldateien, davon 808 Rasterbilder und 0 Videos. Der Projektordner umfasst 42,2 MB vor der Verpackung. Die Originalansicht verwendet eine ausgelieferte Next.js-/React-Anwendung mit Canvas-Bildfolge.

## 02 · Installieren und öffnen

1. Das Hauptarchiv `Swisseroo-28-39.zip` entpacken. Den Ordner `Swisseroo` und die zum Projekt gehörenden Medienarchive im selben Verzeichnis behalten. Die Medienarchive bleiben geschlossen.
2. Node.js 22 oder 24 bereithalten. Unter Windows `Start-Windows.cmd` öffnen, auf dem Mac `Start-Mac.command`. Alternativ im entpackten Ordner den folgenden Befehl ausführen.
3. In der Übersicht **Stromtal** wählen. Die Adresse beginnt mit `http://127.0.0.1`. Der Port wird beim Start vergeben. Der Projektpfad lautet `/tour/stromtal?lang=de`.

```sh
node preview.mjs --offline --open
```

- `Swisseroo-Medien-36-1.zip` · 800 Dateien · 40.3 MB

Wenn die Leiste «Kompakt» anzeigt, nennt ein Klick die fehlenden Archive. Die reduzierte Vorschau zeigt vorhandene Einzelbilder derselben Sequenz. Nach dem Kopieren der Pakete den Server mit Strg+C beenden und neu starten.

## 03 · Rundgang und Abnahme

1. Die Fahrt am Hausanschluss starten. Im Verteiler einen Stromkreis aus- und wieder einschalten.
2. Prüfen, ob Raumbeleuchtung und simulierte Last reagieren. Anschliessend zum Stromausfall und zur Ladestation wechseln.
3. Im Anfragebereich eine Leistung, einen Tag und ein Zeitfenster wählen.

Für die Abnahme am Desktop und am Telefon jeweils eine Ansicht öffnen, auf Französisch, Italienisch und Englisch wechseln und mit Deutsch abschliessen. Der aktuelle Bildzustand bleibt beim Umschalten bestehen. Mit dem Pfeil links oben zurück zur Projektauswahl wechseln.

## 04 · Aufbau und Mediendaten

Die Sequenzen `hero`, `storm` und `ev` verwenden Querformat. Die Bilder `img/house_dark.jpg` und `img/house_lit.jpg` bilden zwei Zustände desselben Hauses. Der Verteiler verändert die angezeigten Zustände direkt im Browser.

| Ordner | Anzahl | Format in px | Stopps ab 0 |
|---|---:|---|---|
| `build/storm/lg` | 180 | 1440 × 810 | 0, 60, 120, 179 |
| `build/ev/lg` | 158 | 1440 × 810 | 0, 50, 110, 157 |
| `build/hero/lg` | 468 | 1440 × 810 | 0, 48, 108, 168, 228, 288, 348, 408, 467 |

Der erste Stopp mit Index 0 verweist auf die Bildnummer 0001. Alle Dateien einer Spur verwenden vier Stellen. Die Versionsangabe nach dem Fragezeichen gehört zur ursprünglichen URL.

## 05 · Dateien und Anpassungen

| Aufgabe | Ort im Ordner Swisseroo |
|---|---|
| Titel, Kurztexte, Adresse und Bildfolgen | `projects.json` · Eintrag 36 |
| Sichtbare Übersetzungen | `locales/36.json` |
| Lokale Ansicht | `source/36/index.html` |
| Programmteil der Vorlage | `source/36/_next/static/immutable/chunks/0p5l-949r-zle.js` |
| Titelbild | `source/36/img/house_lit.jpg` |
| Sprachwechsel und Kontaktaktionen | `localize.js` und `guard.js` |
| Dateizugriff und lokale Adressen | `storage.mjs` und `preview.mjs` |

Die Raumgrenzen müssen bei beiden Hausansichten übereinstimmen. Werte für Leistung und Absicherung dienen der Demonstration. Eine elektrotechnische Planung oder Auslegung ist damit nicht möglich.

Für einen Textwechsel `node wort.mjs 36 "Book"` im Programmordner aufrufen. Als Argument den englischen Ausgangstext verwenden. Die Kopfzeile der Sammlung und einzelne zusammengesetzte Texte werden direkt in `localize.js` verwaltet. Das Werkzeug gibt den Schlüssel und die Sprachwerte aus. Die Reihenfolge ist Deutsch, Französisch, Italienisch und optional Englisch. Bei drei Werten wird der Originaltext für Englisch verwendet. Kopien vor der Bearbeitung sichern und den Server neu starten.

## 06 · Prüfung und Fehlerbehebung

Bei unveränderter Beleuchtung den Hauptschalter und den einzelnen Stromkreis kontrollieren. Wenn beide Bilder geladen werden und die Beleuchtung versetzt ist, den Bildausschnitt prüfen.

Der folgende Befehl vergleicht die Dateien des Projekts mit den ausgelieferten SHA-256-Werten. Nach einer bewussten Änderung meldet er die bearbeitete Datei als Abweichung. Fehlende Pakete erscheinen als offene Einträge.

```sh
node preview.mjs --verify 36
```

Wenn ein Paket fehlerhaft ist, dieselbe ZIP-Datei aus der privaten Ablage erneut kopieren. Für die Wiederherstellung den letzten funktionierenden Programmordner zusammen mit den zugehörigen Medienpaketen starten. Keine Prüfsummen der Originalausgabe überschreiben.

## 07 · Betrieb und Grenzen

Die lokale Ausgabe dient zum Vorführen. Anfragen, Termine und Zahlungen erreichen keinen Dienstleister. Nur fiktive Daten eingeben. Die Darstellung behält die ursprünglichen Masse, Preise und Ortsangaben als Beispieldaten. Deutsch ist voreingestellt. Die weiteren Sprachen lassen sich mit `?lang=fr`, `?lang=it` und `?lang=en` direkt öffnen.

Der Schweizer Projektname und die Kontaktdaten gehören zur Vorführfassung. Ursprüngliche Kennungen bleiben in technischen Pfaden und Belegen erhalten. Die ausgelieferten Browserdateien enthalten keine geprüften Entwicklungsquellen, Serverlogik, Rohszenen oder Generierungsparameter. Texte wurden teilweise maschinell übersetzt. Inhalte, Kontaktwege, Nutzungsrechte und Preise vor einer Veröffentlichung separat prüfen.

## 08 · Quellen und Programmstand

- [Projektansicht](https://copperline-electric-demo.vercel.app/)
- [Geladener Programmteil](https://copperline-electric-demo.vercel.app/_next/static/immutable/chunks/0p5l-949r-zle.js)
- [Erstes Bild einer Beispielspur](https://copperline-electric-demo.vercel.app/build/storm/lg/0001.jpg?v=1792976857)
- [Lokaler Adapter und Anleitungen](https://github.com/Josidos/omnya-assets/tree/property-originals/tours/editions)

Die externe Projektansicht kann sich ändern. Für den Vergleich mit der Ausgabe vom 27.12.2026 dienen die Dateiliste `checks.json` im Hauptarchiv und die Archivwerte in `packages.json`.
