# 32 · Firsthöhe

Swisseroo · Joss Schürmann · Technische Übergabe vom 27.12.2026

## 01 · Vom Sturmschaden zum fertigen Dach

Fünf Kapitel folgen einer Dachsanierung. Die Darstellung kombiniert den Abbruch und den Wiederaufbau mit einem Querschnitt des Dachaufbaus.

**Lieferumfang** · 2’006 Quelldateien, davon 1’981 Rasterbilder und 0 Videos. Der Projektordner umfasst 196,6 MB vor der Verpackung. Die Originalansicht verwendet eine ausgelieferte Next.js-/React-Anwendung mit Canvas-Bildfolge.

## 02 · Installieren und öffnen

1. Das Hauptarchiv `Swisseroo-28-39.zip` entpacken. Den Ordner `Swisseroo` und die zum Projekt gehörenden Medienarchive im selben Verzeichnis behalten. Die Medienarchive bleiben geschlossen.
2. Node.js 22 oder 24 bereithalten. Unter Windows `Start-Windows.cmd` öffnen, auf dem Mac `Start-Mac.command`. Alternativ im entpackten Ordner den folgenden Befehl ausführen.
3. In der Übersicht **Firsthöhe** wählen. Die Adresse beginnt mit `http://127.0.0.1`. Der Port wird beim Start vergeben. Der Projektpfad lautet `/tour/firsthohe?lang=de`.

```sh
node preview.mjs --offline --open
```

- `Swisseroo-Medien-32-1.zip` · 1’011 Dateien · 97.0 MB
- `Swisseroo-Medien-32-2.zip` · 942 Dateien · 95.4 MB

Wenn die Leiste «Kompakt» anzeigt, nennt ein Klick die fehlenden Archive. Die reduzierte Vorschau zeigt vorhandene Einzelbilder derselben Sequenz. Nach dem Kopieren der Pakete den Server mit Strg+C beenden und neu starten.

## 03 · Rundgang und Abnahme

1. Den Sturmschaden öffnen und bis zum Entfernen der alten Schichten scrollen.
2. Im Querschnitt die Schichten anwählen und auf den Wechsel von Beschriftung und Darstellung achten.
3. Zum fertigen Dach gehen, beide Zustände vergleichen und das Formular für die Besichtigung öffnen.

Für die Abnahme am Desktop und am Telefon jeweils eine Ansicht öffnen, auf Französisch, Italienisch und Englisch wechseln und mit Deutsch abschliessen. Der aktuelle Bildzustand bleibt beim Umschalten bestehen. Mit dem Pfeil links oben zurück zur Projektauswahl wechseln.

## 04 · Aufbau und Mediendaten

Die Serien `storm`, `tearoff`, `layers`, `shingles` und `reveal` werden separat geladen. Für die Schindeln gibt es 332 Querformatbilder und 325 Hochformatbilder. Diese Abweichung ist beabsichtigt. Die Standbilder `img/x_*` dienen dem Querschnitt.

| Ordner | Anzahl | Format in px | Stopps ab 0 |
|---|---:|---|---|
| `build/storm/lg` | 62 | 1440 × 810 | 0, 61 |
| `build/storm/sm` | 62 | 720 × 1280 | 0, 61 |
| `build/tearoff/lg` | 236 | 1440 × 810 | 0, 78, 157, 235 |
| `build/tearoff/sm` | 236 | 720 × 1280 | 0, 78, 157, 235 |
| `build/shingles/lg` | 332 | 1440 × 810 | 0, 78, 130, 191, 270, 331 |
| `build/shingles/sm` | 325 | 720 × 1280 | 0, 78, 122, 184, 262, 324 |
| `build/reveal/lg` | 79 | 1440 × 810 | 0, 78 |
| `build/reveal/sm` | 79 | 720 × 1280 | 0, 78 |
| `build/layers/lg` | 281 | 1440 × 810 | 0, 62, 140, 218, 280 |
| `build/layers/sm` | 281 | 720 × 1280 | 0, 62, 140, 218, 280 |

Der erste Stopp mit Index 0 verweist auf die Bildnummer 0001. Alle Dateien einer Spur verwenden vier Stellen. Die Versionsangabe nach dem Fragezeichen gehört zur ursprünglichen URL.

## 05 · Dateien und Anpassungen

| Aufgabe | Ort im Ordner Swisseroo |
|---|---|
| Titel, Kurztexte, Adresse und Bildfolgen | `projects.json` · Eintrag 32 |
| Sichtbare Übersetzungen | `locales/32.json` |
| Lokale Ansicht | `source/32/index.html` |
| Programmteil der Vorlage | `source/32/_next/static/immutable/chunks/19b4fvkn4j8z_.js` |
| Titelbild | `source/32/img/ba_after_lg.webp` |
| Sprachwechsel und Kontaktaktionen | `localize.js` und `guard.js` |
| Dateizugriff und lokale Adressen | `storage.mjs` und `preview.mjs` |

Die Hochformatserie der Schindeln mit ihren eigenen Haltepunkten pflegen. Eine identische Nummerierung über beide Ausrichtungen hinaus würde am Ende des mobilen Abschnitts falsche Bilder anfordern.

Für einen Textwechsel `node wort.mjs 32 "Book"` im Programmordner aufrufen. Als Argument den englischen Ausgangstext verwenden. Die Kopfzeile der Sammlung und einzelne zusammengesetzte Texte werden direkt in `localize.js` verwaltet. Das Werkzeug gibt den Schlüssel und die Sprachwerte aus. Die Reihenfolge ist Deutsch, Französisch, Italienisch und optional Englisch. Bei drei Werten wird der Originaltext für Englisch verwendet. Kopien vor der Bearbeitung sichern und den Server neu starten.

## 06 · Prüfung und Fehlerbehebung

Bei einem schwarzen Abschnitt den im Browser angezeigten Dateipfad mit der Sequenztabelle vergleichen. Bei einem fehlerhaften Schichtwechsel zusätzlich die vier Grafiken zum Querschnitt prüfen.

Der folgende Befehl vergleicht die Dateien des Projekts mit den ausgelieferten SHA-256-Werten. Nach einer bewussten Änderung meldet er die bearbeitete Datei als Abweichung. Fehlende Pakete erscheinen als offene Einträge.

```sh
node preview.mjs --verify 32
```

Wenn ein Paket fehlerhaft ist, dieselbe ZIP-Datei aus der privaten Ablage erneut kopieren. Für die Wiederherstellung den letzten funktionierenden Programmordner zusammen mit den zugehörigen Medienpaketen starten. Keine Prüfsummen der Originalausgabe überschreiben.

## 07 · Betrieb und Grenzen

Die lokale Ausgabe dient zum Vorführen. Anfragen, Termine und Zahlungen erreichen keinen Dienstleister. Nur fiktive Daten eingeben. Die Darstellung behält die ursprünglichen Masse, Preise und Ortsangaben als Beispieldaten. Deutsch ist voreingestellt. Die weiteren Sprachen lassen sich mit `?lang=fr`, `?lang=it` und `?lang=en` direkt öffnen.

Der Schweizer Projektname und die Kontaktdaten gehören zur Vorführfassung. Ursprüngliche Kennungen bleiben in technischen Pfaden und Belegen erhalten. Die ausgelieferten Browserdateien enthalten keine geprüften Entwicklungsquellen, Serverlogik, Rohszenen oder Generierungsparameter. Texte wurden teilweise maschinell übersetzt. Inhalte, Kontaktwege, Nutzungsrechte und Preise vor einer Veröffentlichung separat prüfen.

## 08 · Quellen und Programmstand

- [Projektansicht](https://halyard-roofing-demo.vercel.app/)
- [Geladener Programmteil](https://halyard-roofing-demo.vercel.app/_next/static/immutable/chunks/19b4fvkn4j8z_.js)
- [Erstes Bild einer Beispielspur](https://halyard-roofing-demo.vercel.app/build/storm/lg/0001.jpg?v=1790766564)
- [Lokaler Adapter und Anleitungen](https://github.com/Josidos/omnya-assets/tree/property-originals/tours/editions)

Die externe Projektansicht kann sich ändern. Für den Vergleich mit der Ausgabe vom 27.12.2026 dienen die Dateiliste `checks.json` im Hauptarchiv und die Archivwerte in `packages.json`.
