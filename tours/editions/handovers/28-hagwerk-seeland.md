# 28 · Hagwerk Seeland

Swisseroo · Joss Schürmann · Technische Übergabe vom 27.12.2026

## 01 · Vom ersten Pfosten bis zum Gartentor

Ein Garten dient als fester Bezugspunkt. Der Aufbau des Zauns, ein Materialvergleich und die Reparatur einer schiefen Sektion sind getrennte Bildfolgen.

**Lieferumfang** · 1’382 Quelldateien, davon 1’359 Rasterbilder und 0 Videos. Der Projektordner umfasst 159,2 MB vor der Verpackung. Die Originalansicht verwendet eine ausgelieferte Next.js-/React-Anwendung mit Canvas-Bildfolge.

## 02 · Installieren und öffnen

1. Das Hauptarchiv `Swisseroo-28-39.zip` entpacken. Den Ordner `Swisseroo` und die zum Projekt gehörenden Medienarchive im selben Verzeichnis behalten. Die Medienarchive bleiben geschlossen.
2. Node.js 22 oder 24 bereithalten. Unter Windows `Start-Windows.cmd` öffnen, auf dem Mac `Start-Mac.command`. Alternativ im entpackten Ordner den folgenden Befehl ausführen.
3. In der Übersicht **Hagwerk Seeland** wählen. Die Adresse beginnt mit `http://127.0.0.1`. Der Port wird beim Start vergeben. Der Projektpfad lautet `/tour/hagwerk-seeland?lang=de`.

```sh
node preview.mjs --offline --open
```

- `Swisseroo-Medien-28-1.zip` · 763 Dateien · 97.1 MB
- `Swisseroo-Medien-28-2.zip` · 579 Dateien · 57.5 MB

Wenn die Leiste «Kompakt» anzeigt, nennt ein Klick die fehlenden Archive. Die reduzierte Vorschau zeigt vorhandene Einzelbilder derselben Sequenz. Nach dem Kopieren der Pakete den Server mit Strg+C beenden und neu starten.

## 03 · Rundgang und Abnahme

1. Über **Montage ansehen** starten und beim Setzen der Pfosten zurückscrollen.
2. Unter **Zaunarten** zwischen den fünf Varianten wechseln. Anschliessend den Vorher-Nachher-Regler in beiden Richtungen bewegen.
3. Zaunlänge und Anzahl Gartentore ändern. Prüfen, ob sich die Kostenschätzung anpasst. Im Reparaturteil die Vorher- und Nachher-Ansicht vergleichen.

Für die Abnahme am Desktop und am Telefon jeweils eine Ansicht öffnen, auf Französisch, Italienisch und Englisch wechseln und mit Deutsch abschliessen. Der aktuelle Bildzustand bleibt beim Umschalten bestehen. Mit dem Pfeil links oben zurück zur Projektauswahl wechseln.

## 04 · Aufbau und Mediendaten

Die breite und die schmale Version jeder Sequenz sind getrennt. Die Auswahl der fünf Zaunarten ist mit den Haltepunkten der Sequenz `selector` verbunden. Die Einzelbilder unter `img/` versorgen den Vergleich für Neubau und Reparatur.

| Ordner | Anzahl | Format in px | Stopps ab 0 |
|---|---:|---|---|
| `build/build/lg` | 246 | 1440 × 810 | 0, 62, 123, 184, 245 |
| `build/build/sm` | 246 | 720 × 1280 | 0, 62, 123, 184, 245 |
| `build/selector/lg` | 246 | 1440 × 810 | 0, 62, 123, 184, 245 |
| `build/selector/sm` | 246 | 720 × 1280 | 0, 62, 123, 184, 245 |
| `build/repair/lg` | 185 | 1440 × 810 | 0, 62, 123, 184 |
| `build/repair/sm` | 185 | 720 × 1280 | 0, 62, 123, 184 |

Der erste Stopp mit Index 0 verweist auf die Bildnummer 0001. Alle Dateien einer Spur verwenden vier Stellen. Die Versionsangabe nach dem Fragezeichen gehört zur ursprünglichen URL.

## 05 · Dateien und Anpassungen

| Aufgabe | Ort im Ordner Swisseroo |
|---|---|
| Titel, Kurztexte, Adresse und Bildfolgen | `projects.json` · Eintrag 28 |
| Sichtbare Übersetzungen | `locales/28.json` |
| Lokale Ansicht | `source/28/index.html` |
| Programmteil der Vorlage | `source/28/_next/static/immutable/chunks/3ex432r1mdfum.js` |
| Titelbild | `source/28/build/build/lg/0246.jpg` |
| Sprachwechsel und Kontaktaktionen | `localize.js` und `guard.js` |
| Dateizugriff und lokale Adressen | `storage.mjs` und `preview.mjs` |

Bei einem Motivwechsel die Kamerahöhe und die Pfostenpositionen beider Vergleichsfotos abgleichen. Preislogik und Einheiten gehören zur Anwendung. Ein geänderter Währungstext ändert die Rechnung nicht.

Für einen Textwechsel `node wort.mjs 28 "Book"` im Programmordner aufrufen. Als Argument den englischen Ausgangstext verwenden. Die Kopfzeile der Sammlung und einzelne zusammengesetzte Texte werden direkt in `localize.js` verwaltet. Das Werkzeug gibt den Schlüssel und die Sprachwerte aus. Die Reihenfolge ist Deutsch, Französisch, Italienisch und optional Englisch. Bei drei Werten wird der Originaltext für Englisch verwendet. Kopien vor der Bearbeitung sichern und den Server neu starten.

## 06 · Prüfung und Fehlerbehebung

Stimmt die Reihenfolge der Zaunarten nicht mehr, zuerst die fünf Haltepunkte in `selector` kontrollieren. Bei einer springenden Trennlinie zusätzlich das Seitenverhältnis der beiden Vergleichsbilder prüfen.

Der folgende Befehl vergleicht die Dateien des Projekts mit den ausgelieferten SHA-256-Werten. Nach einer bewussten Änderung meldet er die bearbeitete Datei als Abweichung. Fehlende Pakete erscheinen als offene Einträge.

```sh
node preview.mjs --verify 28
```

Wenn ein Paket fehlerhaft ist, dieselbe ZIP-Datei aus der privaten Ablage erneut kopieren. Für die Wiederherstellung den letzten funktionierenden Programmordner zusammen mit den zugehörigen Medienpaketen starten. Keine Prüfsummen der Originalausgabe überschreiben.

## 07 · Betrieb und Grenzen

Die lokale Ausgabe dient zum Vorführen. Anfragen, Termine und Zahlungen erreichen keinen Dienstleister. Nur fiktive Daten eingeben. Die Darstellung behält die ursprünglichen Masse, Preise und Ortsangaben als Beispieldaten. Deutsch ist voreingestellt. Die weiteren Sprachen lassen sich mit `?lang=fr`, `?lang=it` und `?lang=en` direkt öffnen.

Der Schweizer Projektname und die Kontaktdaten gehören zur Vorführfassung. Ursprüngliche Kennungen bleiben in technischen Pfaden und Belegen erhalten. Die ausgelieferten Browserdateien enthalten keine geprüften Entwicklungsquellen, Serverlogik, Rohszenen oder Generierungsparameter. Texte wurden teilweise maschinell übersetzt. Inhalte, Kontaktwege, Nutzungsrechte und Preise vor einer Veröffentlichung separat prüfen.

## 08 · Quellen und Programmstand

- [Projektansicht](https://larkspur-fence-demo.vercel.app/)
- [Geladener Programmteil](https://larkspur-fence-demo.vercel.app/_next/static/immutable/chunks/3ex432r1mdfum.js)
- [Erstes Bild einer Beispielspur](https://larkspur-fence-demo.vercel.app/build/build/lg/0001.jpg?v=1791894471)
- [Lokaler Adapter und Anleitungen](https://github.com/Josidos/omnya-assets/tree/property-originals/tours/editions)

Die externe Projektansicht kann sich ändern. Für den Vergleich mit der Ausgabe vom 27.12.2026 dienen die Dateiliste `checks.json` im Hauptarchiv und die Archivwerte in `packages.json`.
