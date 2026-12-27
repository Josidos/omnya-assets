# 37 · Acquaviva

Swisseroo · Joss Schürmann · Technische Übergabe vom 27.12.2026

## 01 · Vom Garten zum beleuchteten Pool

Die Hauptfahrt zeigt den Poolbau. Die Wasseroberfläche reagiert auf Bewegungen. Am Technikbereich und im Konfigurator lassen sich weitere Ansichten ausprobieren.

**Lieferumfang** · 752 Quelldateien, davon 723 Rasterbilder und 0 Videos. Der Projektordner umfasst 98,1 MB vor der Verpackung. Die Originalansicht verwendet eine ausgelieferte Next.js-/React-Anwendung mit Canvas-Bildfolge.

## 02 · Installieren und öffnen

1. Das Hauptarchiv `Swisseroo-28-39.zip` entpacken. Den Ordner `Swisseroo` und die zum Projekt gehörenden Medienarchive im selben Verzeichnis behalten. Die Medienarchive bleiben geschlossen.
2. Node.js 22 oder 24 bereithalten. Unter Windows `Start-Windows.cmd` öffnen, auf dem Mac `Start-Mac.command`. Alternativ im entpackten Ordner den folgenden Befehl ausführen.
3. In der Übersicht **Acquaviva** wählen. Die Adresse beginnt mit `http://127.0.0.1`. Der Port wird beim Start vergeben. Der Projektpfad lautet `/tour/acquaviva?lang=de`.

```sh
node preview.mjs --offline --open
```

- `Swisseroo-Medien-37-1.zip` · 716 Dateien · 95.8 MB

Wenn die Leiste «Kompakt» anzeigt, nennt ein Klick die fehlenden Archive. Die reduzierte Vorschau zeigt vorhandene Einzelbilder derselben Sequenz. Nach dem Kopieren der Pakete den Server mit Strg+C beenden und neu starten.

## 03 · Rundgang und Abnahme

1. Den Bau starten, durch die Wochen scrollen und die Etappenanzeige prüfen.
2. Mit dem Zeiger oder Finger über das Wasser streichen. Zwischen Tag und Nacht wechseln und die Lichtfarbe ändern.
3. Die Technikansicht aufrufen. Im Konfigurator Material und Ausstattung variieren und das Beratungsformular öffnen.

Für die Abnahme am Desktop und am Telefon jeweils eine Ansicht öffnen, auf Französisch, Italienisch und Englisch wechseln und mit Deutsch abschliessen. Der aktuelle Bildzustand bleibt beim Umschalten bestehen. Mit dem Pfeil links oben zurück zur Projektauswahl wechseln.

## 04 · Aufbau und Mediendaten

Zwei Bildfolgen zeigen den Bau und die Pooltechnik. `img/td-day.jpg`, `img/td-night.jpg` und `img/td-mask.png` bilden gemeinsam die interaktive Wasseransicht. Der Effekt wird im Browser über die Standbilder gelegt.

| Ordner | Anzahl | Format in px | Stopps ab 0 |
|---|---:|---|---|
| `build/hero/lg` | 480 | 1440 × 810 | 0, 60, 120, 180, 240, 300, 360, 420, 479 |
| `build/pad/lg` | 240 | 1440 × 810 | 0, 60, 120, 180, 239 |

Der erste Stopp mit Index 0 verweist auf die Bildnummer 0001. Alle Dateien einer Spur verwenden vier Stellen. Die Versionsangabe nach dem Fragezeichen gehört zur ursprünglichen URL.

## 05 · Dateien und Anpassungen

| Aufgabe | Ort im Ordner Swisseroo |
|---|---|
| Titel, Kurztexte, Adresse und Bildfolgen | `projects.json` · Eintrag 37 |
| Sichtbare Übersetzungen | `locales/37.json` |
| Lokale Ansicht | `source/37/index.html` |
| Programmteil der Vorlage | `source/37/_next/static/immutable/chunks/116ifj72p92_n.js` |
| Titelbild | `source/37/img/td-day.jpg` |
| Sprachwechsel und Kontaktaktionen | `localize.js` und `guard.js` |
| Dateizugriff und lokale Adressen | `storage.mjs` und `preview.mjs` |

Bei einem neuen Pool die Maske an die tatsächliche Wasserkante anpassen. Tagbild, Nachtbild und Maske müssen denselben Ausschnitt haben. Der Technikbereich und seine Angaben dienen der Illustration.

Für einen Textwechsel `node wort.mjs 37 "Book"` im Programmordner aufrufen. Als Argument den englischen Ausgangstext verwenden. Die Kopfzeile der Sammlung und einzelne zusammengesetzte Texte werden direkt in `localize.js` verwaltet. Das Werkzeug gibt den Schlüssel und die Sprachwerte aus. Die Reihenfolge ist Deutsch, Französisch, Italienisch und optional Englisch. Bei drei Werten wird der Originaltext für Englisch verwendet. Kopien vor der Bearbeitung sichern und den Server neu starten.

## 06 · Prüfung und Fehlerbehebung

Bewegen sich Teile des Beckenrands mit, zuerst die Maske kontrollieren. Bei einem leeren Effektbereich die Unterstützung des Browsers für die verwendete Grafikdarstellung und die drei Bildpfade prüfen.

Der folgende Befehl vergleicht die Dateien des Projekts mit den ausgelieferten SHA-256-Werten. Nach einer bewussten Änderung meldet er die bearbeitete Datei als Abweichung. Fehlende Pakete erscheinen als offene Einträge.

```sh
node preview.mjs --verify 37
```

Wenn ein Paket fehlerhaft ist, dieselbe ZIP-Datei aus der privaten Ablage erneut kopieren. Für die Wiederherstellung den letzten funktionierenden Programmordner zusammen mit den zugehörigen Medienpaketen starten. Keine Prüfsummen der Originalausgabe überschreiben.

## 07 · Betrieb und Grenzen

Die lokale Ausgabe dient zum Vorführen. Anfragen, Termine und Zahlungen erreichen keinen Dienstleister. Nur fiktive Daten eingeben. Die Darstellung behält die ursprünglichen Masse, Preise und Ortsangaben als Beispieldaten. Deutsch ist voreingestellt. Die weiteren Sprachen lassen sich mit `?lang=fr`, `?lang=it` und `?lang=en` direkt öffnen.

Der Schweizer Projektname und die Kontaktdaten gehören zur Vorführfassung. Ursprüngliche Kennungen bleiben in technischen Pfaden und Belegen erhalten. Die ausgelieferten Browserdateien enthalten keine geprüften Entwicklungsquellen, Serverlogik, Rohszenen oder Generierungsparameter. Texte wurden teilweise maschinell übersetzt. Inhalte, Kontaktwege, Nutzungsrechte und Preise vor einer Veröffentlichung separat prüfen.

## 08 · Quellen und Programmstand

- [Projektansicht](https://saltmeadow-pool-demo.vercel.app/)
- [Geladener Programmteil](https://saltmeadow-pool-demo.vercel.app/_next/static/immutable/chunks/116ifj72p92_n.js)
- [Erstes Bild einer Beispielspur](https://saltmeadow-pool-demo.vercel.app/build/hero/lg/0001.jpg?v=1793220114)
- [Lokaler Adapter und Anleitungen](https://github.com/Josidos/omnya-assets/tree/property-originals/tours/editions)

Die externe Projektansicht kann sich ändern. Für den Vergleich mit der Ausgabe vom 27.12.2026 dienen die Dateiliste `checks.json` im Hauptarchiv und die Archivwerte in `packages.json`.
