# 30 · Folia Noir

Swisseroo · Joss Schürmann · Technische Übergabe vom 27.12.2026

## 01 · Scheibentönung und Karosseriefarbe

Zwei getrennte Bildfolgen zeigen zuerst die Veränderung der Scheiben und dann die Folierung der Karosserie. Im Studio lassen sich einzelne Zustände direkt vergleichen.

**Lieferumfang** · 1’513 Quelldateien, davon 1’488 Rasterbilder und 0 Videos. Der Projektordner umfasst 124,3 MB vor der Verpackung. Die Originalansicht verwendet eine ausgelieferte Next.js-/React-Anwendung mit Canvas-Bildfolge.

## 02 · Installieren und öffnen

1. Das Hauptarchiv `Swisseroo-28-39.zip` entpacken. Den Ordner `Swisseroo` und die zum Projekt gehörenden Medienarchive im selben Verzeichnis behalten. Die Medienarchive bleiben geschlossen.
2. Node.js 22 oder 24 bereithalten. Unter Windows `Start-Windows.cmd` öffnen, auf dem Mac `Start-Mac.command`. Alternativ im entpackten Ordner den folgenden Befehl ausführen.
3. In der Übersicht **Folia Noir** wählen. Die Adresse beginnt mit `http://127.0.0.1`. Der Port wird beim Start vergeben. Der Projektpfad lautet `/tour/folia-noir?lang=de`.

```sh
node preview.mjs --offline --open
```

- `Swisseroo-Medien-30-1.zip` · 1’123 Dateien · 97.1 MB
- `Swisseroo-Medien-30-2.zip` · 347 Dateien · 23.4 MB

Wenn die Leiste «Kompakt» anzeigt, nennt ein Klick die fehlenden Archive. Die reduzierte Vorschau zeigt vorhandene Einzelbilder derselben Sequenz. Nach dem Kopieren der Pakete den Server mit Strg+C beenden und neu starten.

## 03 · Rundgang und Abnahme

1. Die Tönung durch Scrollen verändern und im Studio den Regler an beide Enden ziehen.
2. Die fünf Folienansichten nacheinander wählen und anschliessend zur Ausgangsfarbe zurückkehren.
3. Im Preisrechner Fahrzeugklasse und Leistung wechseln. Eine Montagezeit wählen und die Eingabefelder kontrollieren.

Für die Abnahme am Desktop und am Telefon jeweils eine Ansicht öffnen, auf Französisch, Italienisch und Englisch wechseln und mit Deutsch abschliessen. Der aktuelle Bildzustand bleibt beim Umschalten bestehen. Mit dem Pfeil links oben zurück zur Projektauswahl wechseln.

## 04 · Aufbau und Mediendaten

Die Bildserien heissen `tint` und `wrap`. Die direkten Studioansichten verwenden `img/t0.jpg` bis `t4.jpg` und `img/w0.jpg` bis `w4.jpg`. Diese zehn Einzelbilder müssen auch ohne laufende Scrollsequenz sichtbar bleiben.

| Ordner | Anzahl | Format in px | Stopps ab 0 |
|---|---:|---|---|
| `build/wrap/lg` | 308 | 1440 × 810 | 0, 62, 123, 184, 246, 307 |
| `build/wrap/sm` | 308 | 720 × 1280 | 0, 62, 123, 184, 246, 307 |
| `build/tint/lg` | 431 | 1440 × 810 | 0, 62, 123, 184, 246, 308, 369, 430 |
| `build/tint/sm` | 431 | 720 × 1280 | 0, 62, 123, 184, 246, 308, 369, 430 |

Der erste Stopp mit Index 0 verweist auf die Bildnummer 0001. Alle Dateien einer Spur verwenden vier Stellen. Die Versionsangabe nach dem Fragezeichen gehört zur ursprünglichen URL.

## 05 · Dateien und Anpassungen

| Aufgabe | Ort im Ordner Swisseroo |
|---|---|
| Titel, Kurztexte, Adresse und Bildfolgen | `projects.json` · Eintrag 30 |
| Sichtbare Übersetzungen | `locales/30.json` |
| Lokale Ansicht | `source/30/index.html` |
| Programmteil der Vorlage | `source/30/_next/static/immutable/chunks/26h_88f7kx0hm.js` |
| Titelbild | `source/30/img/w3.jpg` |
| Sprachwechsel und Kontaktaktionen | `localize.js` und `guard.js` |
| Dateizugriff und lokale Adressen | `storage.mjs` und `preview.mjs` |

Bei neuen Studioaufnahmen Auto, Lichtquellen und Bildausschnitt fixieren. Die Prozentwerte zur Lichtdurchlässigkeit sind Teil der Demo. Für eine Verkaufsfassung die angezeigten Materialwerte mit dem jeweiligen Produktdatenblatt abgleichen.

Für einen Textwechsel `node wort.mjs 30 "Book"` im Programmordner aufrufen. Als Argument den englischen Ausgangstext verwenden. Die Kopfzeile der Sammlung und einzelne zusammengesetzte Texte werden direkt in `localize.js` verwaltet. Das Werkzeug gibt den Schlüssel und die Sprachwerte aus. Die Reihenfolge ist Deutsch, Französisch, Italienisch und optional Englisch. Bei drei Werten wird der Originaltext für Englisch verwendet. Kopien vor der Bearbeitung sichern und den Server neu starten.

## 06 · Prüfung und Fehlerbehebung

Bei einem Farbwechsel mit springendem Fahrzeug zuerst Radmittelpunkte und Fensterrahmen in den Einzelbildern prüfen. Bleibt die Kalkulation stehen, die Kombination von Fahrzeug, Leistung und Umfang zurücksetzen.

Der folgende Befehl vergleicht die Dateien des Projekts mit den ausgelieferten SHA-256-Werten. Nach einer bewussten Änderung meldet er die bearbeitete Datei als Abweichung. Fehlende Pakete erscheinen als offene Einträge.

```sh
node preview.mjs --verify 30
```

Wenn ein Paket fehlerhaft ist, dieselbe ZIP-Datei aus der privaten Ablage erneut kopieren. Für die Wiederherstellung den letzten funktionierenden Programmordner zusammen mit den zugehörigen Medienpaketen starten. Keine Prüfsummen der Originalausgabe überschreiben.

## 07 · Betrieb und Grenzen

Die lokale Ausgabe dient zum Vorführen. Anfragen, Termine und Zahlungen erreichen keinen Dienstleister. Nur fiktive Daten eingeben. Die Darstellung behält die ursprünglichen Masse, Preise und Ortsangaben als Beispieldaten. Deutsch ist voreingestellt. Die weiteren Sprachen lassen sich mit `?lang=fr`, `?lang=it` und `?lang=en` direkt öffnen.

Der Schweizer Projektname und die Kontaktdaten gehören zur Vorführfassung. Ursprüngliche Kennungen bleiben in technischen Pfaden und Belegen erhalten. Die ausgelieferten Browserdateien enthalten keine geprüften Entwicklungsquellen, Serverlogik, Rohszenen oder Generierungsparameter. Texte wurden teilweise maschinell übersetzt. Inhalte, Kontaktwege, Nutzungsrechte und Preise vor einer Veröffentlichung separat prüfen.

## 08 · Quellen und Programmstand

- [Projektansicht](https://blackline-tint-wrap-demo.vercel.app/)
- [Geladener Programmteil](https://blackline-tint-wrap-demo.vercel.app/_next/static/immutable/chunks/26h_88f7kx0hm.js)
- [Erstes Bild einer Beispielspur](https://blackline-tint-wrap-demo.vercel.app/build/wrap/lg/0001.jpg?v=1792300179)
- [Lokaler Adapter und Anleitungen](https://github.com/Josidos/omnya-assets/tree/property-originals/tours/editions)

Die externe Projektansicht kann sich ändern. Für den Vergleich mit der Ausgabe vom 27.12.2026 dienen die Dateiliste `checks.json` im Hauptarchiv und die Archivwerte in `packages.json`.
