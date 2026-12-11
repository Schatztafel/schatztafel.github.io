# Quellen des Unterrichtsportals

Dieser Ordner gehört **nicht** zur Website. GitHub Pages (Jekyll) veröffentlicht keine Ordner, deren Name mit `_` beginnt. Unter https://schatztafel.github.io/_quellen/ gibt es deshalb nur „404“. Im Repository auf github.com ist der Ordner aber sichtbar, weil das Repository öffentlich ist.

Zweck: Jede Seite der Website ist eine einzelne, fertige HTML-Datei. Sie entsteht aus einer Vorlage (`template.html`) und einem kleinen Bauskript (`build.py`). Hier liegen diese Vorlagen und Skripte. Damit lassen sich alle Werkzeuge später weiterbearbeiten, auch in einer neuen Claude-Sitzung.

## Neue Sitzung: so geht es weiter

1. Repository klonen: `git clone https://github.com/schatztafel/schatztafel.github.io`
2. Alles neu bauen: `bash schatztafel.github.io/_quellen/baue_alles.sh /home/claude/site`
   - Das Skript kopiert die Quellen nach `/home/claude/<ordner>`, denn die Bauskripte erwarten diese Pfade. Zwei Hilfsdateien legt es nach `/tmp`.
   - Danach baut es jedes Werkzeug und stellt die Website in `/home/claude/site` zusammen.
   - Zum Schluss läuft `tools/inject.py` über alle Seiten.
3. Ändern: in `/home/claude/<ordner>/template.html` arbeiten, dann im Ordner `python3 build.py` ausführen.
4. Hochladen: Die fertige Datei aus dem Ordner nach `site/` kopieren und `python3 /home/claude/tools/inject.py site` ausführen. Dann ins Repository kopieren und pushen.
5. Danach die geänderten Vorlagen auch hier in `_quellen/` aktualisieren, damit der Stand stimmt.

**Achtung:** `baue_alles.sh` überschreibt vorhandene Arbeitsordner unter `/home/claude`. Nur in einer neuen Sitzung oder mit gesichertem Stand ausführen.

## Welche Quelle ergibt welche Seite?

| Ordner | Bauen | Ergebnis → Seite |
|---|---|---|
| `blitz/` | `python3 build.py` | `blitzlesen.html`, `blitzrechnen.html` (eine Vorlage, zwei Modi) |
| `lern/` | `python3 build.py` | `lernwoerter.html` |
| `mengen/` | `python3 build.py` | `mengen-blitz.html` |
| `punkt/` | `python3 build.py` | `punktfeld-blitz.html` |
| `praesi/` | `python3 build.py` | `satzarten.html`, `wortarten.html` (Sätze aus `satz/template.html`) |
| `rechenstrich/` | `python3 build.py` | `rechenstrich.html` |
| `satz/` | `python3 build.py` | `satz.html` → `satz-des-tages.html` |
| `schuettel/` | `python3 build.py` | `schuettelbox.html` |
| `silben/` | `python3 build.py` | `silben-blitz.html` (Wörter aus `silben_woerter.json`) |
| `spiele/` | `python3 build.py` | `pausenspiele.html` |
| `stw/` | `python3 build.py` | `stellenwerttafel.html` |
| `su/` | `python3 build.py` | Präsentationen mit Ich-kann-Zielen: `zaehne.html` (Sachunterricht, Inhalte `zaehne.js` + `zaehne_kacheln.js`, Schalter „Mehr wissen“), `fresch.html` (Rechtschreib-Strategien, `fresch.js`, Schalter „Klasse 1–2 / 3–4“ über `PR.stufen`), `merk.html` (Merkwörter, `merk.js`), `endungen.html` (Nomen mit Endungen, `endungen.js`), `einladung.html` (Einladung schreiben, `einladung.js`, mit Druckvorlagen über `druck` in einer Kachel) und `bildfolge.html` (Bildfolge, `bildfolge.js`, Grundgerüst mit Platzhaltern, noch nicht auf der Startseite). Gemeinsame Vorlage `template.html` (aus `praesi/` erweitert: Wortspeicher, Versuch, Zuordnen mit Wortkarten, Druckknöpfe). Gemeinsame Deutsch-Bausteine in `deutsch_basis.js`; sie werden an der Markierung `/*BASIS*/` eingesetzt |
| `timer/` | `python3 build.py` | `timer.html` |
| `uhr/` | `python3 build.py` | `uhr.html` |
| `zahl/` | `python3 build.py` | `zahlenstrahl.html` |
| `geld/` | – (wird direkt bearbeitet) | `geld/index.html` → `geld.html` |
| `neu/` | `python3 build.py <name> …` | `neu/out/<name>.html`. Dabei wird `advent` zu `adventskalender.html`, `torte` zu `geburtstagstorte.html`, `verliebt` zu `verliebte-zahlen.html`, `zehner` zu `zehnersystem.html` und `ziffern` zu `ziffern-schreiben.html`. Die übrigen behalten ihren Namen: buchstaben, escape, geometrie, leseverstehen, schreibschrift, tafel, tagesstart, woerterbuch, wortbaukasten. |

Die Startseite `index.html` hat keine Vorlage. Sie wird direkt bearbeitet und liegt im Hauptordner des Repositorys. Neue Werkzeuge kommen dort in die Liste `MATERIAL`. Ihr Symbol kommt in die Symbol-Liste.

Ebenfalls im Hauptordner und nicht hier: `ki/` (Handschrift-Erkennung der Schreibtafel) und `pdfjs/` (PDF-Anzeige der Schreibtafel, Apache-2.0).

## Gemeinsame Dateien

- `geld/orig.html` ist die erste Fassung des Geld-Werkzeugs. Sie enthält die eingebettete Schrift Andika (SIL Open Font License), und alle Bauskripte holen die Schrift dort ab. Deshalb muss die Datei bleiben. Bearbeitet wird das Geld-Werkzeug aber in `geld/index.html`.
- `neu/common.css`, `neu/common.js`, `neu/uebung.css`, `neu/uebung.js` sind gemeinsame Bausteine der Werkzeuge in `neu/`.
- `blitz/data/wl.json` ist die Wortliste aus dem Grundwortschatz. `neu/build.py` erwartet sie als `/tmp/wl.json`.
- `fonts/playwrite-de-sas-latin-300-normal.woff2` ist Playwrite DE SAS (SIL Open Font License, siehe `fonts/LICENSE-Playwrite-OFL.txt`). Die Schreibschrift-Werkzeuge nutzen sie. `neu/build.py` erwartet sie unter `/tmp/fonts/fontsource-playwrite-de-sas-5.3.0/package/files/`.
- `tools/inject.py` ist der letzte Schritt vor dem Hochladen. Er läuft über alle Seiten eines Ordners, kann beliebig oft laufen und fügt Folgendes ein:
  - den Portal-Knopf (`tools/portalnav.js`)
  - die Werkzeugleiste (`tools/werkzeug.js`): Stift, Textmarker, Radierer, Lineal, Geodreieck, Rechenrahmen, Timer, Stoppuhr, Arbeitsphase
  - das Tab-Symbol
  - `noindex`
  - Ersatzfarben für ältere Browser
  - die Grundschrift „Schatztafel Grund“ (`tools/grundschrift-400.woff2`: Playwrite DE Grund, SIL Open Font License, verändert: f und ß ohne Unterlänge; Original in `tools/grundschrift-400-original.woff2`) in allen Seiten außer `schreibschrift.html` (`GRUND_AUSNAHMEN`)

## Kartendaten

`neu/karten.data.js` wird mit `neu/karten_daten.mjs` erzeugt (Node, Pakete: world-atlas, topojson-client, d3-geo, i18n-iso-countries, countries-list – `npm install` in einem leeren Ordner, Skript dort ausführen). Grundlage sind Natural-Earth-Daten (gemeinfrei). Russland wird für die Kontinentkarte bei 60° Ost (Ural) geteilt, Französisch-Guayana zählt zu Südamerika. Die Bundesländer kommen aus `ne_10m_admin_1_states_provinces.geojson` (Natural Earth, GitHub nvkelso/natural-earth-vector), herausgefiltert nach `de_laender.json` im selben Ordner wie das Skript.

## Bewusst nicht enthalten

- Testdateien, Bildschirmfotos und Versuchsordner (z. B. Experimente zur Handschrift-Erkennung)
- Gekaufte oder lizenzierte Materialien und Schriften. Sie dürfen nicht ins Portal und auch nicht hierher.
