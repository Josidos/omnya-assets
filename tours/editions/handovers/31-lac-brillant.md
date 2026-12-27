# 31 · Lac Brillant

Swisseroo · Joss Schürmann · Technische Übergabe vom 27.12.2026

## 01 · Fahrzeugpflege im Vorher-Nachher-Vergleich

Die Fahrt zeigt die Aufbereitung eines Fahrzeugs. Ein verschiebbarer Vergleich, eine Simulation des Abperleffekts und die Paketauswahl ergänzen die Bildserie.

**Lieferumfang** · 1’354 Quelldateien, davon 1’328 Rasterbilder und 0 Videos. Der Projektordner umfasst 60,6 MB vor der Verpackung. Die Originalansicht verwendet eine ausgelieferte Next.js-/React-Anwendung mit Canvas-Bildfolge.

## 02 · Installieren und öffnen

1. Das Hauptarchiv `Swisseroo-28-39.zip` entpacken. Den Ordner `Swisseroo` und die zum Projekt gehörenden Medienarchive im selben Verzeichnis behalten. Die Medienarchive bleiben geschlossen.
2. Node.js 22 oder 24 bereithalten. Unter Windows `Start-Windows.cmd` öffnen, auf dem Mac `Start-Mac.command`. Alternativ im entpackten Ordner den folgenden Befehl ausführen.
3. In der Übersicht **Lac Brillant** wählen. Die Adresse beginnt mit `http://127.0.0.1`. Der Port wird beim Start vergeben. Der Projektpfad lautet `/tour/lac-brillant?lang=de`.

```sh
node preview.mjs --offline --open
```

- `Swisseroo-Medien-31-1.zip` · 1’320 Dateien · 58.6 MB

Wenn die Leiste «Kompakt» anzeigt, nennt ein Klick die fehlenden Archive. Die reduzierte Vorschau zeigt vorhandene Einzelbilder derselben Sequenz. Nach dem Kopieren der Pakete den Server mit Strg+C beenden und neu starten.

## 03 · Rundgang und Abnahme

1. Die Aufbereitung starten und durch die einzelnen Arbeitsschritte scrollen.
2. Den Bildtrenner ganz nach links und rechts ziehen. Den Wasser- und Beschichtungseffekt mit Maus oder Finger ausprobieren.
3. Fahrzeuggrösse und Pflegepaket wechseln. Eingabefelder mit Testwerten öffnen.

Für die Abnahme am Desktop und am Telefon jeweils eine Ansicht öffnen, auf Französisch, Italienisch und Englisch wechseln und mit Deutsch abschliessen. Der aktuelle Bildzustand bleibt beim Umschalten bestehen. Mit dem Pfeil links oben zurück zur Projektauswahl wechseln.

## 04 · Aufbau und Mediendaten

Die Fahrt nutzt WebP-Bilder. Unter `img/` gibt es jeweils ein Vorher- und ein Nachherbild in zwei Grössen. Die mobile Version der Serie hat eigene Bildausschnitte.

| Ordner | Anzahl | Format in px | Stopps ab 0 |
|---|---:|---|---|
| `build/hero/lg` | 662 | 1440 × 810 | 0, 62, 122, 182, 242, 302, 362, 422, 482, 542, 602, 661 |
| `build/hero/sm` | 662 | 720 × 1280 | 0, 62, 122, 182, 242, 302, 362, 422, 482, 542, 602, 661 |

Der erste Stopp mit Index 0 verweist auf die Bildnummer 0001. Alle Dateien einer Spur verwenden vier Stellen. Die Versionsangabe nach dem Fragezeichen gehört zur ursprünglichen URL.

## 05 · Dateien und Anpassungen

| Aufgabe | Ort im Ordner Swisseroo |
|---|---|
| Titel, Kurztexte, Adresse und Bildfolgen | `projects.json` · Eintrag 31 |
| Sichtbare Übersetzungen | `locales/31.json` |
| Lokale Ansicht | `source/31/index.html` |
| Programmteil der Vorlage | `source/31/_next/static/immutable/chunks/0ndwykcqq-56y.js` |
| Titelbild | `source/31/img/after.webp` |
| Sprachwechsel und Kontaktaktionen | `localize.js` und `guard.js` |
| Dateizugriff und lokale Adressen | `storage.mjs` und `preview.mjs` |

Beim Austausch der Vergleichsbilder die Spiegelungen von Frontscheibe und Motorhaube aneinander ausrichten. Beispielbewertungen und Leistungsangaben sind keine Kundenreferenzen von Swisseroo.

Für einen Textwechsel `node wort.mjs 31 "Book"` im Programmordner aufrufen. Als Argument den englischen Ausgangstext verwenden. Die Kopfzeile der Sammlung und einzelne zusammengesetzte Texte werden direkt in `localize.js` verwaltet. Das Werkzeug gibt den Schlüssel und die Sprachwerte aus. Die Reihenfolge ist Deutsch, Französisch, Italienisch und optional Englisch. Bei drei Werten wird der Originaltext für Englisch verwendet. Kopien vor der Bearbeitung sichern und den Server neu starten.

## 06 · Prüfung und Fehlerbehebung

Ein schiefer Vergleich weist meist auf einen anderen Bildbeschnitt hin. Bei Problemen nur auf dem Handy zuerst die beiden Dateien mit dem Zusatz `-sm` prüfen.

Der folgende Befehl vergleicht die Dateien des Projekts mit den ausgelieferten SHA-256-Werten. Nach einer bewussten Änderung meldet er die bearbeitete Datei als Abweichung. Fehlende Pakete erscheinen als offene Einträge.

```sh
node preview.mjs --verify 31
```

Wenn ein Paket fehlerhaft ist, dieselbe ZIP-Datei aus der privaten Ablage erneut kopieren. Für die Wiederherstellung den letzten funktionierenden Programmordner zusammen mit den zugehörigen Medienpaketen starten. Keine Prüfsummen der Originalausgabe überschreiben.

## 07 · Betrieb und Grenzen

Die lokale Ausgabe dient zum Vorführen. Anfragen, Termine und Zahlungen erreichen keinen Dienstleister. Nur fiktive Daten eingeben. Die Darstellung behält die ursprünglichen Masse, Preise und Ortsangaben als Beispieldaten. Deutsch ist voreingestellt. Die weiteren Sprachen lassen sich mit `?lang=fr`, `?lang=it` und `?lang=en` direkt öffnen.

Der Schweizer Projektname und die Kontaktdaten gehören zur Vorführfassung. Ursprüngliche Kennungen bleiben in technischen Pfaden und Belegen erhalten. Die ausgelieferten Browserdateien enthalten keine geprüften Entwicklungsquellen, Serverlogik, Rohszenen oder Generierungsparameter. Texte wurden teilweise maschinell übersetzt. Inhalte, Kontaktwege, Nutzungsrechte und Preise vor einer Veröffentlichung separat prüfen.

## 08 · Quellen und Programmstand

- [Projektansicht](https://mirrorline-detail-demo.vercel.app/)
- [Geladener Programmteil](https://mirrorline-detail-demo.vercel.app/_next/static/immutable/chunks/0ndwykcqq-56y.js)
- [Erstes Bild einer Beispielspur](https://mirrorline-detail-demo.vercel.app/build/hero/lg/0001.webp?v=1790762512)
- [Lokaler Adapter und Anleitungen](https://github.com/Josidos/omnya-assets/tree/property-originals/tours/editions)

Die externe Projektansicht kann sich ändern. Für den Vergleich mit der Ausgabe vom 27.12.2026 dienen die Dateiliste `checks.json` im Hauptarchiv und die Archivwerte in `packages.json`.
