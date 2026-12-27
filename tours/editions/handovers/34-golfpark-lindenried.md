# 34 · Golfpark Lindenried

Swisseroo · Joss Schürmann · Technische Übergabe vom 27.12.2026

## 01 · Über die ersten sechs Spielbahnen

Eine Anflugsequenz führt an den Abschlag. Ein zweiter Flug verbindet die Spielbahnen zwei bis sechs. Die Startzeitentabelle berechnet die angebotenen Plätze lokal.

**Lieferumfang** · 1’330 Quelldateien, davon 1’305 Rasterbilder und 0 Videos. Der Projektordner umfasst 94,0 MB vor der Verpackung. Die Originalansicht verwendet eine ausgelieferte Next.js-/React-Anwendung mit Canvas-Bildfolge.

## 02 · Installieren und öffnen

1. Das Hauptarchiv `Swisseroo-28-39.zip` entpacken. Den Ordner `Swisseroo` und die zum Projekt gehörenden Medienarchive im selben Verzeichnis behalten. Die Medienarchive bleiben geschlossen.
2. Node.js 22 oder 24 bereithalten. Unter Windows `Start-Windows.cmd` öffnen, auf dem Mac `Start-Mac.command`. Alternativ im entpackten Ordner den folgenden Befehl ausführen.
3. In der Übersicht **Golfpark Lindenried** wählen. Die Adresse beginnt mit `http://127.0.0.1`. Der Port wird beim Start vergeben. Der Projektpfad lautet `/tour/golfpark-lindenried?lang=de`.

```sh
node preview.mjs --offline --open
```

- `Swisseroo-Medien-34-1.zip` · 1’298 Dateien · 92.2 MB

Wenn die Leiste «Kompakt» anzeigt, nennt ein Klick die fehlenden Archive. Die reduzierte Vorschau zeigt vorhandene Einzelbilder derselben Sequenz. Nach dem Kopieren der Pakete den Server mit Strg+C beenden und neu starten.

## 03 · Rundgang und Abnahme

1. Den Flug über Loch 1 starten. Danach die Bahnen 2 bis 6 aufrufen und die Fahrt wiederholen.
2. Die Preistabelle öffnen. Im Buchungsbereich zwischen heute, morgen und einem späteren Tag wechseln.
3. Spielerzahl und Rundengrösse ändern. Eine Startzeit mit ausreichend Plätzen wählen und den Beispielbetrag kontrollieren.

Für die Abnahme am Desktop und am Telefon jeweils eine Ansicht öffnen, auf Französisch, Italienisch und Englisch wechseln und mit Deutsch abschliessen. Der aktuelle Bildzustand bleibt beim Umschalten bestehen. Mit dem Pfeil links oben zurück zur Projektauswahl wechseln.

## 04 · Aufbau und Mediendaten

Für beide Flüge steht jeweils eine breite Sequenz zur Verfügung. Die Oberfläche passt den sichtbaren Ausschnitt an die Fenstergrösse an. Der Kalender zeigt sieben Tage und berechnet Plätze in Zehn-Minuten-Schritten.

| Ordner | Anzahl | Format in px | Stopps ab 0 |
|---|---:|---|---|
| `build/arrival/lg` | 595 | 1440 × 810 | 0, 78, 157, 236, 314, 376, 437, 516, 594 |
| `build/run/lg` | 707 | 1440 × 810 | 0, 78, 157, 236, 314, 392, 471, 550, 628, 706 |

Der erste Stopp mit Index 0 verweist auf die Bildnummer 0001. Alle Dateien einer Spur verwenden vier Stellen. Die Versionsangabe nach dem Fragezeichen gehört zur ursprünglichen URL.

## 05 · Dateien und Anpassungen

| Aufgabe | Ort im Ordner Swisseroo |
|---|---|
| Titel, Kurztexte, Adresse und Bildfolgen | `projects.json` · Eintrag 34 |
| Sichtbare Übersetzungen | `locales/34.json` |
| Lokale Ansicht | `source/34/index.html` |
| Programmteil der Vorlage | `source/34/_next/static/immutable/chunks/2k0t8v_pqp0-d.js` |
| Titelbild | `source/34/img/aerial.jpg` |
| Sprachwechsel und Kontaktaktionen | `localize.js` und `guard.js` |
| Dateizugriff und lokale Adressen | `storage.mjs` und `preview.mjs` |

Die eingebettete Terminliste der ursprünglichen Webseite stammt vom Erstellungsdatum. Vor der Übernahme durch React gleicht `guard.js` sie mit der lokalen Uhr ab. Für heute gelten ein Vorlauf und eine eingeschränkte Auswahl.

Für einen Textwechsel `node wort.mjs 34 "Book"` im Programmordner aufrufen. Als Argument den englischen Ausgangstext verwenden. Die Kopfzeile der Sammlung und einzelne zusammengesetzte Texte werden direkt in `localize.js` verwaltet. Das Werkzeug gibt den Schlüssel und die Sprachwerte aus. Die Reihenfolge ist Deutsch, Französisch, Italienisch und optional Englisch. Bei drei Werten wird der Originaltext für Englisch verwendet. Kopien vor der Bearbeitung sichern und den Server neu starten.

## 06 · Prüfung und Fehlerbehebung

Wenn am Abend keine Zeiten mehr übrig sind, morgen wählen. Bei einem falschen Zähler die Anzahl der verfügbaren Plätze für die aktuelle Gruppengrösse prüfen.

Der folgende Befehl vergleicht die Dateien des Projekts mit den ausgelieferten SHA-256-Werten. Nach einer bewussten Änderung meldet er die bearbeitete Datei als Abweichung. Fehlende Pakete erscheinen als offene Einträge.

```sh
node preview.mjs --verify 34
```

Wenn ein Paket fehlerhaft ist, dieselbe ZIP-Datei aus der privaten Ablage erneut kopieren. Für die Wiederherstellung den letzten funktionierenden Programmordner zusammen mit den zugehörigen Medienpaketen starten. Keine Prüfsummen der Originalausgabe überschreiben.

## 07 · Betrieb und Grenzen

Die lokale Ausgabe dient zum Vorführen. Anfragen, Termine und Zahlungen erreichen keinen Dienstleister. Nur fiktive Daten eingeben. Die Darstellung behält die ursprünglichen Masse, Preise und Ortsangaben als Beispieldaten. Deutsch ist voreingestellt. Die weiteren Sprachen lassen sich mit `?lang=fr`, `?lang=it` und `?lang=en` direkt öffnen.

Der Schweizer Projektname und die Kontaktdaten gehören zur Vorführfassung. Ursprüngliche Kennungen bleiben in technischen Pfaden und Belegen erhalten. Die ausgelieferten Browserdateien enthalten keine geprüften Entwicklungsquellen, Serverlogik, Rohszenen oder Generierungsparameter. Texte wurden teilweise maschinell übersetzt. Inhalte, Kontaktwege, Nutzungsrechte und Preise vor einer Veröffentlichung separat prüfen.

## 08 · Quellen und Programmstand

- [Projektansicht](https://larkhaven-golf-demo.vercel.app/)
- [Geladener Programmteil](https://larkhaven-golf-demo.vercel.app/_next/static/immutable/chunks/2k0t8v_pqp0-d.js)
- [Erstes Bild einer Beispielspur](https://larkhaven-golf-demo.vercel.app/build/arrival/lg/0001.jpg?v=1790996068)
- [Lokaler Adapter und Anleitungen](https://github.com/Josidos/omnya-assets/tree/property-originals/tours/editions)

Die externe Projektansicht kann sich ändern. Für den Vergleich mit der Ausgabe vom 27.12.2026 dienen die Dateiliste `checks.json` im Hauptarchiv und die Archivwerte in `packages.json`.
