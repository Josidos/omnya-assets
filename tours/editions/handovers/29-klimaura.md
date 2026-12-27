# 29 · Klimaura

Swisseroo · Joss Schürmann · Technische Übergabe vom 27.12.2026

## 01 · Der Weg der Luft durch die Anlage

Die Hauptfahrt folgt dem Luftstrom durch das Haus. Ein regelbarer Thermostat und eine Schnittansicht erklären, wie Solltemperatur, Filter und Heizsystem zusammenwirken.

**Lieferumfang** · 954 Quelldateien, davon 929 Rasterbilder und 0 Videos. Der Projektordner umfasst 57,1 MB vor der Verpackung. Die Originalansicht verwendet eine ausgelieferte Next.js-/React-Anwendung mit Canvas-Bildfolge.

## 02 · Installieren und öffnen

1. Das Hauptarchiv `Swisseroo-28-39.zip` entpacken. Den Ordner `Swisseroo` und die zum Projekt gehörenden Medienarchive im selben Verzeichnis behalten. Die Medienarchive bleiben geschlossen.
2. Node.js 22 oder 24 bereithalten. Unter Windows `Start-Windows.cmd` öffnen, auf dem Mac `Start-Mac.command`. Alternativ im entpackten Ordner den folgenden Befehl ausführen.
3. In der Übersicht **Klimaura** wählen. Die Adresse beginnt mit `http://127.0.0.1`. Der Port wird beim Start vergeben. Der Projektpfad lautet `/tour/klimaura?lang=de`.

```sh
node preview.mjs --offline --open
```

- `Swisseroo-Medien-29-1.zip` · 914 Dateien · 54.4 MB

Wenn die Leiste «Kompakt» anzeigt, nennt ein Klick die fehlenden Archive. Die reduzierte Vorschau zeigt vorhandene Einzelbilder derselben Sequenz. Nach dem Kopieren der Pakete den Server mit Strg+C beenden und neu starten.

## 03 · Rundgang und Abnahme

1. Mit **Luftstrom verfolgen** die Hauptfahrt starten und die Richtung durch Scrollen umkehren.
2. Am Thermostat erst wärmer, dann kälter stellen. Den Filtervergleich verschieben und zwischen den drei Systemtypen wechseln.
3. Alter der Anlage und Reparaturpreis ändern. Beim Terminwähler einen anderen Wochentag und ein Zeitfenster auswählen.

Für die Abnahme am Desktop und am Telefon jeweils eine Ansicht öffnen, auf Französisch, Italienisch und Englisch wechseln und mit Deutsch abschliessen. Der aktuelle Bildzustand bleibt beim Umschalten bestehen. Mit dem Pfeil links oben zurück zur Projektauswahl wechseln.

## 04 · Aufbau und Mediendaten

Die Drehskala nutzt 62 Einzelbilder in `dial`. Die Fahrt durch das Gebäude und die Schnittansicht liegen jeweils für Hoch- und Querformat vor. Die Bilder `Fclean.jpg` und `Fdirty.jpg` ergeben den Filtervergleich.

| Ordner | Anzahl | Format in px | Stopps ab 0 |
|---|---:|---|---|
| `build/dial` | 62 | 1280 × 720 | stufenlos |
| `build/hero/lg` | 308 | 1440 × 810 | 0, 62, 123, 184, 246, 307 |
| `build/hero/sm` | 308 | 720 × 1280 | 0, 62, 123, 184, 246, 307 |
| `build/xray/lg` | 123 | 1440 × 810 | 0, 62, 122 |
| `build/xray/sm` | 123 | 720 × 1280 | 0, 62, 122 |

Der erste Stopp mit Index 0 verweist auf die Bildnummer 0001. Alle Dateien einer Spur verwenden vier Stellen. Die Versionsangabe nach dem Fragezeichen gehört zur ursprünglichen URL.

## 05 · Dateien und Anpassungen

| Aufgabe | Ort im Ordner Swisseroo |
|---|---|
| Titel, Kurztexte, Adresse und Bildfolgen | `projects.json` · Eintrag 29 |
| Sichtbare Übersetzungen | `locales/29.json` |
| Lokale Ansicht | `source/29/index.html` |
| Programmteil der Vorlage | `source/29/_next/static/immutable/chunks/2zoon-8o_swkb.js` |
| Titelbild | `source/29/img/sysHeatpump.jpg` |
| Sprachwechsel und Kontaktaktionen | `localize.js` und `guard.js` |
| Dateizugriff und lokale Adressen | `storage.mjs` und `preview.mjs` |

Beim Austausch der Skala die Drehachse und die Endanschläge beibehalten. Die Berechnung verwendet die ursprünglichen Temperatureinheiten und Beispielpreise. Eine Umstellung auf Celsius verlangt eine neue Umrechnung der Eingabewerte und Grenzwerte.

Für einen Textwechsel `node wort.mjs 29 "Book"` im Programmordner aufrufen. Als Argument den englischen Ausgangstext verwenden. Die Kopfzeile der Sammlung und einzelne zusammengesetzte Texte werden direkt in `localize.js` verwaltet. Das Werkzeug gibt den Schlüssel und die Sprachwerte aus. Die Reihenfolge ist Deutsch, Französisch, Italienisch und optional Englisch. Bei drei Werten wird der Originaltext für Englisch verwendet. Kopien vor der Bearbeitung sichern und den Server neu starten.

## 06 · Prüfung und Fehlerbehebung

Springt beim Öffnen ein Termin zurück, die sechs Buchungstage in `guard.js` mit dem Kalender vergleichen. Der Sonntag wird in dieser Fassung übersprungen.

Der folgende Befehl vergleicht die Dateien des Projekts mit den ausgelieferten SHA-256-Werten. Nach einer bewussten Änderung meldet er die bearbeitete Datei als Abweichung. Fehlende Pakete erscheinen als offene Einträge.

```sh
node preview.mjs --verify 29
```

Wenn ein Paket fehlerhaft ist, dieselbe ZIP-Datei aus der privaten Ablage erneut kopieren. Für die Wiederherstellung den letzten funktionierenden Programmordner zusammen mit den zugehörigen Medienpaketen starten. Keine Prüfsummen der Originalausgabe überschreiben.

## 07 · Betrieb und Grenzen

Die lokale Ausgabe dient zum Vorführen. Anfragen, Termine und Zahlungen erreichen keinen Dienstleister. Nur fiktive Daten eingeben. Die Darstellung behält die ursprünglichen Masse, Preise und Ortsangaben als Beispieldaten. Deutsch ist voreingestellt. Die weiteren Sprachen lassen sich mit `?lang=fr`, `?lang=it` und `?lang=en` direkt öffnen.

Der Schweizer Projektname und die Kontaktdaten gehören zur Vorführfassung. Ursprüngliche Kennungen bleiben in technischen Pfaden und Belegen erhalten. Die ausgelieferten Browserdateien enthalten keine geprüften Entwicklungsquellen, Serverlogik, Rohszenen oder Generierungsparameter. Texte wurden teilweise maschinell übersetzt. Inhalte, Kontaktwege, Nutzungsrechte und Preise vor einer Veröffentlichung separat prüfen.

## 08 · Quellen und Programmstand

- [Projektansicht](https://emberline-hvac-demo.vercel.app/)
- [Geladener Programmteil](https://emberline-hvac-demo.vercel.app/_next/static/immutable/chunks/2zoon-8o_swkb.js)
- [Erstes Bild einer Beispielspur](https://emberline-hvac-demo.vercel.app/build/dial/0001.jpg?v=1792161368)
- [Lokaler Adapter und Anleitungen](https://github.com/Josidos/omnya-assets/tree/property-originals/tours/editions)

Die externe Projektansicht kann sich ändern. Für den Vergleich mit der Ausgabe vom 27.12.2026 dienen die Dateiliste `checks.json` im Hauptarchiv und die Archivwerte in `packages.json`.
