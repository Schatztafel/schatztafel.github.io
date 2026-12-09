#!/bin/bash
# Baut alle Werkzeuge des Unterrichtsportals aus _quellen neu und stellt die Website zusammen.
# Aufruf:  bash <repo>/_quellen/baue_alles.sh [Zielordner]   (Standard: /home/claude/site)
# Achtung: überschreibt die Arbeitsordner unter /home/claude (blitz, lern, neu …).
set -e
Q="$(cd "$(dirname "$0")" && pwd)"
REPO="$(cd "$Q/.." && pwd)"
ZIEL="${1:-/home/claude/site}"
W=/home/claude

echo "1/4 Quellen nach $W kopieren"
mkdir -p "$W" /tmp/fonts/fontsource-playwrite-de-sas-5.3.0/package/files
for d in blitz lern mengen punkt praesi rechenstrich satz schuettel silben spiele stw su timer uhr zahl geld neu tools; do
  mkdir -p "$W/$d"; cp -r "$Q/$d/." "$W/$d/"
done
cp "$Q/silben_woerter.json" "$W/"
cp "$Q/blitz/data/wl.json" /tmp/wl.json
cp "$Q/fonts/playwrite-de-sas-latin-300-normal.woff2" /tmp/fonts/fontsource-playwrite-de-sas-5.3.0/package/files/
mkdir -p "$W/neu/out"

echo "2/4 Werkzeuge bauen"
for d in blitz lern mengen punkt praesi rechenstrich satz schuettel silben spiele stw su timer uhr zahl; do
  (cd "$W/$d" && python3 build.py >/dev/null) && echo "   ok $d"
done
(cd "$W/neu" && python3 build.py advent buchstaben escape geometrie leseverstehen schreibschrift tafel tagesstart torte verliebt woerterbuch woerterspiele wortbaukasten memory zehner karten ziffern >/dev/null) && echo "   ok neu"

echo "3/4 Website in $ZIEL zusammenstellen"
mkdir -p "$ZIEL"
cp "$REPO/index.html" "$ZIEL/"
for x in ki pdfjs; do [ -d "$REPO/$x" ] && cp -r "$REPO/$x" "$ZIEL/"; done
cp "$W/blitz/blitzlesen.html" "$W/blitz/blitzrechnen.html" "$W/lern/lernwoerter.html" "$W/mengen/mengen-blitz.html" \
   "$W/punkt/punktfeld-blitz.html" "$W/praesi/satzarten.html" "$W/praesi/wortarten.html" "$W/rechenstrich/rechenstrich.html" \
   "$W/schuettel/schuettelbox.html" "$W/silben/silben-blitz.html" "$W/spiele/pausenspiele.html" "$W/stw/stellenwerttafel.html" \
   "$W/timer/timer.html" "$W/uhr/uhr.html" "$W/zahl/zahlenstrahl.html" "$W/su/zaehne.html" "$W/su/fresch.html" \
   "$W/su/merk.html" "$W/su/endungen.html" "$W/su/einladung.html" "$W/su/bildfolge.html" "$ZIEL/"
cp "$W/satz/satz.html" "$ZIEL/satz-des-tages.html"
cp "$W/geld/index.html" "$ZIEL/geld.html"
for n in buchstaben escape geometrie karten leseverstehen memory schreibschrift tafel tagesstart woerterbuch woerterspiele wortbaukasten; do cp "$W/neu/out/$n.html" "$ZIEL/"; done
cp "$W/neu/out/torte.html" "$ZIEL/geburtstagstorte.html"
cp "$W/neu/out/verliebt.html" "$ZIEL/verliebte-zahlen.html"
cp "$W/neu/out/zehner.html" "$ZIEL/zehnersystem.html"
cp "$W/neu/out/advent.html" "$ZIEL/adventskalender.html"
cp "$W/neu/out/ziffern.html" "$ZIEL/ziffern-schreiben.html"

echo "4/4 Portal-Knopf, Tab-Symbole, noindex, Ersatzfarben"
python3 "$W/tools/inject.py" "$ZIEL"
echo "Fertig: $ZIEL"
