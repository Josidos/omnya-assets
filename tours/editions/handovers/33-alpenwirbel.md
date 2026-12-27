# 33 · Alpenwirbel

Swisseroo · Joss Schürmann · Technische Übergabe vom 27.12.2026

## 01 · Vom Parkeingang zur ersten Abfahrt

Die Kamera führt vom Parkeingang zur Achterbahn, zur Wasserrutsche und zum Abschlussbild. Die Auswahl der Fahrgeschäfte ist von der Kamerafahrt getrennt.

**Lieferumfang** · 1’348 Quelldateien, davon 1’324 Rasterbilder und 0 Videos. Der Projektordner umfasst 76,5 MB vor der Verpackung. Die Originalansicht verwendet eine ausgelieferte Next.js-/React-Anwendung mit Canvas-Bildfolge.

## 02 · Installieren und öffnen

1. Das Hauptarchiv `Swisseroo-28-39.zip` entpacken. Den Ordner `Swisseroo` und die zum Projekt gehörenden Medienarchive im selben Verzeichnis behalten. Die Medienarchive bleiben geschlossen.
2. Node.js 22 oder 24 bereithalten. Unter Windows `Start-Windows.cmd` öffnen, auf dem Mac `Start-Mac.command`. Alternativ im entpackten Ordner den folgenden Befehl ausführen.
3. In der Übersicht **Alpenwirbel** wählen. Die Adresse beginnt mit `http://127.0.0.1`. Der Port wird beim Start vergeben. Der Projektpfad lautet `/tour/alpenwirbel?lang=de`.

```sh
node preview.mjs --offline --open
```

- `Swisseroo-Medien-33-1.zip` · 1’300 Dateien · 73.4 MB

Wenn die Leiste «Kompakt» anzeigt, nennt ein Klick die fehlenden Archive. Die reduzierte Vorschau zeigt vorhandene Einzelbilder derselben Sequenz. Nach dem Kopieren der Pakete den Server mit Strg+C beenden und neu starten.

## 03 · Rundgang und Abnahme

1. Mit der Einfahrt beginnen und über die Navigation zur Achterbahn wechseln.
2. Die Körpergrösse im Attraktionsfilter ändern. Anzahl und Auswahl der passenden Fahrgeschäfte beobachten.
3. Die Wasserfahrt aufrufen, danach Tageskarten und Saisonangebote ansehen und die Ticketansicht öffnen.

Für die Abnahme am Desktop und am Telefon jeweils eine Ansicht öffnen, auf Französisch, Italienisch und Englisch wechseln und mit Deutsch abschliessen. Der aktuelle Bildzustand bleibt beim Umschalten bestehen. Mit dem Pfeil links oben zurück zur Projektauswahl wechseln.

## 04 · Aufbau und Mediendaten

Vier Sequenzen steuern die Fahrten. Die acht Vorschaubilder unter `rides/` bleiben unabhängig davon verfügbar. Die Filter arbeiten mit den Beispielwerten der ursprünglichen Seite.

| Ordner | Anzahl | Format in px | Stopps ab 0 |
|---|---:|---|---|
| `build/coaster/lg` | 216 | 1440 × 810 | 0, 40, 80, 120, 168, 215 |
| `build/coaster/sm` | 216 | 720 × 1280 | 0, 40, 80, 120, 168, 215 |
| `build/slide/lg` | 199 | 1440 × 810 | 0, 78, 118, 158, 198 |
| `build/slide/sm` | 199 | 720 × 1280 | 0, 78, 118, 158, 198 |
| `build/finale/lg` | 122 | 1440 × 810 | 0, 60, 121 |
| `build/finale/sm` | 122 | 720 × 1280 | 0, 60, 121 |
| `build/arrival/lg` | 121 | 1440 × 810 | 0, 40, 80, 120 |
| `build/arrival/sm` | 121 | 720 × 1280 | 0, 40, 80, 120 |

Der erste Stopp mit Index 0 verweist auf die Bildnummer 0001. Alle Dateien einer Spur verwenden vier Stellen. Die Versionsangabe nach dem Fragezeichen gehört zur ursprünglichen URL.

## 05 · Dateien und Anpassungen

| Aufgabe | Ort im Ordner Swisseroo |
|---|---|
| Titel, Kurztexte, Adresse und Bildfolgen | `projects.json` · Eintrag 33 |
| Sichtbare Übersetzungen | `locales/33.json` |
| Lokale Ansicht | `source/33/index.html` |
| Programmteil der Vorlage | `source/33/_next/static/immutable/chunks/20laul11gk3tt.js` |
| Titelbild | `source/33/rides/red-fury.jpg` |
| Sprachwechsel und Kontaktaktionen | `localize.js` und `guard.js` |
| Dateizugriff und lokale Adressen | `storage.mjs` und `preview.mjs` |

Auf die feste Zuordnung von Vorschaubild, Attraktion und Mindestgrösse achten. Die angezeigten Grenzwerte, Saisonzeiten und Wartezeiten sind fiktiv und eignen sich nicht als Betriebsvorgaben.

Für einen Textwechsel `node wort.mjs 33 "Book"` im Programmordner aufrufen. Als Argument den englischen Ausgangstext verwenden. Die Kopfzeile der Sammlung und einzelne zusammengesetzte Texte werden direkt in `localize.js` verwaltet. Das Werkzeug gibt den Schlüssel und die Sprachwerte aus. Die Reihenfolge ist Deutsch, Französisch, Italienisch und optional Englisch. Bei drei Werten wird der Originaltext für Englisch verwendet. Kopien vor der Bearbeitung sichern und den Server neu starten.

## 06 · Prüfung und Fehlerbehebung

Wenn eine Karte trotz geänderter Körpergrösse ausgeblendet bleibt, zuerst alle Filter zurücksetzen. Lücken beim Übergang von Einfahrt zu Achterbahn lassen sich über die letzten und ersten Bilder beider Kapitel eingrenzen.

Der folgende Befehl vergleicht die Dateien des Projekts mit den ausgelieferten SHA-256-Werten. Nach einer bewussten Änderung meldet er die bearbeitete Datei als Abweichung. Fehlende Pakete erscheinen als offene Einträge.

```sh
node preview.mjs --verify 33
```

Wenn ein Paket fehlerhaft ist, dieselbe ZIP-Datei aus der privaten Ablage erneut kopieren. Für die Wiederherstellung den letzten funktionierenden Programmordner zusammen mit den zugehörigen Medienpaketen starten. Keine Prüfsummen der Originalausgabe überschreiben.

## 07 · Betrieb und Grenzen

Die lokale Ausgabe dient zum Vorführen. Anfragen, Termine und Zahlungen erreichen keinen Dienstleister. Nur fiktive Daten eingeben. Die Darstellung behält die ursprünglichen Masse, Preise und Ortsangaben als Beispieldaten. Deutsch ist voreingestellt. Die weiteren Sprachen lassen sich mit `?lang=fr`, `?lang=it` und `?lang=en` direkt öffnen.

Der Schweizer Projektname und die Kontaktdaten gehören zur Vorführfassung. Ursprüngliche Kennungen bleiben in technischen Pfaden und Belegen erhalten. Die ausgelieferten Browserdateien enthalten keine geprüften Entwicklungsquellen, Serverlogik, Rohszenen oder Generierungsparameter. Texte wurden teilweise maschinell übersetzt. Inhalte, Kontaktwege, Nutzungsrechte und Preise vor einer Veröffentlichung separat prüfen.

## 08 · Quellen und Programmstand

- [Projektansicht](https://thrillwood-park-demo.vercel.app/)
- [Geladener Programmteil](https://thrillwood-park-demo.vercel.app/_next/static/immutable/chunks/20laul11gk3tt.js)
- [Erstes Bild einer Beispielspur](https://thrillwood-park-demo.vercel.app/build/coaster/lg/0001.jpg?v=1791599633)
- [Lokaler Adapter und Anleitungen](https://github.com/Josidos/omnya-assets/tree/property-originals/tours/editions)

Die externe Projektansicht kann sich ändern. Für den Vergleich mit der Ausgabe vom 27.12.2026 dienen die Dateiliste `checks.json` im Hauptarchiv und die Archivwerte in `packages.json`.
