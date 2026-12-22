# Gestaltungsauftrag für ChatGPT (Stand 22.12.2026)

Der alte Auftrag (Bildfolgen, Karten „Von oben gesehen“) ist erledigt. Das hier ist der neue.

**Bitte nur Bilder in die genannten Ordner legen** und die eine Liste `bilder/symbole/liste.json` ergänzen. HTML-, JS- und CSS-Dateien bitte nicht verändern: Die Seiten binden die Bilder automatisch ein. Fehlt ein Bild, erscheint weiter die einfache Zeichnung. Du kannst die Bilder also in mehreren Etappen liefern.

## Regeln für alle Bilder

- Format **WebP**, Dateinamen genau wie angegeben, alles klein, keine Umlaute
- **Transparent**, wo es dabeisteht: echter freier Hintergrund, kein Weiß, kein Schachbrettmuster
- **Keine Buchstaben, Wörter oder Zahlen** im Bild, außer es steht ausdrücklich dabei
- Eigene Figuren und Motive, nichts aus Filmen, Spielen, Büchern oder von anderen Materialanbietern
- Keine echten Personen, keine Kindernamen
- Muss auf einer großen Tafel aus 6 Metern Entfernung erkennbar sein: klare Formen, kräftige Farben

---

## A) Escape-Room „Das verstummte Konzert“ – 31 Bilder

Ordner: `bilder/escape-musik/` · Seite: `escape-notenwerte.html` (3. Klasse, Notenwerte)

**Die Geschichte:** Am Abend soll das große Konzert stattfinden, aber kein Instrument klingt: Der Notenkobold **Fips** hat alle Töne eingesperrt. Die Dirigentin **Frau Taktstock** bittet die Klasse um Hilfe. Hinter sechs Türen warten Rätsel, jedes bringt einen Buchstaben. Am Ende ordnen die Kinder die Buchstaben zum Lösungswort, und das Orchester spielt wieder.

**Stil:** ein warmes, altes Konzerthaus am Abend, leicht geheimnisvoll, aber freundlich. Dunkelrot, Gold, Nachtblau. Alle Bilder aus einem Guss, Figuren überall gleich.

### Hintergründe (nicht transparent)

| Datei | Größe | Motiv |
|---|---|---|
| `saal` | 1600 × 900 | Flur im Konzerthaus. Darauf liegen später die 6 Türen in zwei Reihen. Deshalb **ruhige, freie Wand** in der Mitte, Verzierung nur am Rand. |
| `raum-1` | 1600 × 900 | Probensaal |
| `raum-2` | 1600 × 900 | Garderobe |
| `raum-3` | 1600 × 900 | Uhrenkammer |
| `raum-4` | 1600 × 900 | Orchestergraben |
| `raum-5` | 1600 × 900 | Notenwaage-Zimmer |
| `raum-6` | 1600 × 900 | Notenarchiv |
| `buehne-zu` | 1080 × 500 | Bühne mit geschlossenem Vorhang |
| `buehne-offen` | 1080 × 500 | dieselbe Bühne, Vorhang offen, Licht an |

Auf den Raum-Bildern liegen Aufgaben und Text. Sie müssen **ruhig und eher blass** sein, Details nur am Rand.

### Türen (transparent, 592 × 688)

| Datei | Motiv |
|---|---|
| `tuer-1` bis `tuer-6` | Sechs geschlossene Türen, gleich groß und gleich gebaut, jede mit eigener Farbe und einem kleinen Zeichen, das zum Raum passt. Keine Nummern – die schreibt die Seite. |
| `tuer-offen` | Dieselbe Tür offen, dahinter goldenes Licht. **Die Mitte bleibt leer**, dort steht der gefundene Buchstabe. |

### Figuren und Gegenstände (transparent)

| Datei | Größe | Motiv |
|---|---|---|
| `taktstock` | 900 × 1100 | Frau Taktstock, die Dirigentin, freundlich, mit Taktstock, bis zur Hüfte |
| `fips` | 900 × 900 | Fips, der Notenkobold: frech, aber lieb. Zurzeit ist er als Achtelnote mit Gesicht gezeichnet – diese Idee bitte behalten und ausbauen |
| `fips-tipp` | 900 × 900 | Fips gibt einen Tipp, Zeigefinger hoch |
| `fips-musik` | 900 × 900 | Fips freut sich und musiziert (Schlussbild) |
| `schloss-koerper` | 1040 × 700 | breites, goldenes Schloss **ohne Bügel**. Die Fläche in der Mitte bleibt leer, dort liegen die Drehräder mit den Noten. |
| `schloss-buegel` | 600 × 300 | der passende Bügel |
| `trompete` | 600 × 600 | Trompete |
| `trommel` | 600 × 600 | Trommel |
| `langsam` | 600 × 600 | Schildkröte (für „langsam“) |
| `schnell` | 600 × 600 | Hase (für „schnell“) |
| `waage` | 1380 × 900 | Balkenwaage im Gleichgewicht, mit Ständer. Mitte der linken Schale bei 330 Pixel von links, der rechten bei 1050 Pixel. Die Schalen liegen bei etwa 690 Pixel von oben. **Über den Schalen (zwischen 366 und 690 Pixel von oben) bleibt alles frei**, dort stehen Noten. |
| `brief` | 1560 × 1100 | altes, leeres Briefpapier mit schönem Rand |
| `orchester` | 1100 × 420 | fröhliches Orchester aus Tieren oder Fantasiefiguren |

### Zum Ausdrucken (nicht transparent, weißer Hintergrund)

| Datei | Größe | Motiv |
|---|---|---|
| `urkunde` | 2232 × 3240 (hoch) | Urkunde passend zum Konzert. Oben im Bild das Wort **„Urkunde“** – das einzige Wort. Alles **ab 42 % der Höhe** bleibt in der Mitte frei für Text, links und rechts je 14 % Rand für Verzierung. |
| `laufzettel` | 2232 × 1572 (quer) | **nur ein Rahmen** mit Noten und Vorhang. Verzierung höchstens 150 Pixel breit, innen alles weiß. Zwei davon passen auf ein A4-Blatt. Sparsam mit dunklen Flächen, weil er 20-mal gedruckt wird. |

---

## B) Kachel-Symbole der Startseite

Ordner: `bilder/symbole/` · Größe: **600 × 330, transparent**

**So werden sie sichtbar:** Bild als `bilder/symbole/<name>.webp` speichern **und** den Namen in `bilder/symbole/liste.json` eintragen, zum Beispiel:

```json
["escape-notenwerte", "kim-spiel", "montagsmaler"]
```

Nur Namen eintragen, zu denen das Bild wirklich da ist.

**Stil:** Die Symbole erscheinen klein, etwa 90 Pixel hoch, auf einer hellen Farbfläche. Ein einziges, klares Motiv, dicke Formen, wenig Kleinkram. Alle in derselben Machart, damit die Startseite wie aus einem Guss aussieht. Rechts oben sitzt der Favoriten-Stern: **Motiv in der Mitte**, Ecken frei. Hier sind einzelne Buchstaben oder Zahlen erlaubt, wenn sie das Thema zeigen (etwa „ie“ bei Merkwörtern).

### Zuerst diese drei

- `escape-notenwerte` – Escape-Room „Das verstummte Konzert“: Vorhang, Schloss und eine Note
- `kim-spiel` – Kim-Spiel „Was fehlt?“: ein Tuch, darunter ein paar Gegenstände, eine Stelle ist leer
- `montagsmaler` – Tafel-Montagsmaler: zwei Kreiden oder Stifte malen nebeneinander an einer Tafel

### Danach alle anderen

Gerne in Etappen, am besten immer ein ganzes Fach zusammen, damit nichts gemischt aussieht. Wenn ein vorhandenes Symbol schon gut ist, darf es bleiben.

**Mathe (Kachel hellblau)**

- `geld` – Geld
- `blitzrechnen` – Blitzrechnen
- `tafelfussball` – Tafelfußball
- `uhr` – Uhr
- `zahl-des-tages` – Zahl des Tages
- `zahlenstrahl` – Zahlenstrahl
- `stellenwerttafel` – Stellenwerttafel
- `zehnersystem` – Zehnersystem
- `mengen-blitz` – Mengen-Blitz
- `geometrie` – Geometrie
- `rechenstrich` – Rechenstrich
- `punktfeld-blitz` – Punktfeld-Blitz
- `schuettelbox` – Schüttelbox
- `ziffern-schreiben` – Ziffern schreiben
- `verliebte-zahlen` – Verliebte Zahlen
- `einmaleins` – Einmaleins
- `halbschriftlich` – Halbschriftlich rechnen
- `schriftlich` – Schriftlich rechnen
- `geteilt` – Geteilt: Aufteilen und Verteilen
- `plusminus20` – Plus und Minus bis 20
- `zahlen` – Zahlen verstehen
- `sachaufgaben` – Sachaufgaben lösen mit LUFRA
- `groessen` – Größen

**Deutsch (Kachel hellrosa-beige)**

- `satzarten` – Satzarten
- `merk` – Merkwörter
- `einladung` – Eine Einladung schreiben
- `wortarten` – Wortarten: **nicht neu gestalten**, hier bleibt die Zeichnung mit den Schildern „Nomen, Verben, Adjektive“
- `schreibschrift` – Schreibschrift (SAS)
- `daz` – Deutsch lernen (DaZ)
- `blitzlesen` – Blitzlesen
- `leseverstehen` – Leseverstehen
- `fresch` – Rechtschreib-Strategien
- `satz-des-tages` – Satz des Tages
- `endungen` – Nomen mit Endungen
- `lernwoerter` – Lernwörter-Blitz
- `woerterbuch` – Wörterbuch-Training
- `wortbaukasten` – Wortbaukasten
- `woerterspiele` – Wörterspiele
- `silben-blitz` – Silben-Blitz
- `buchstaben` – Buchstaben lernen
- `bildfolge-erzaehlen` – Zu einer Bildfolge erzählen
- `bildergeschichte` – Eine Bildergeschichte schreiben
- `abc` – Das ABC
- `artikel` – Der, die, das – ein, eine
- `steckbrief` – Steckbriefe
- `satzglieder` – Satzglieder
- `zeitformen` – Zeitformen
- `woertlicherede` – Wörtliche Rede

**Sachunterricht (Kachel hellgrün)**

- `zaehne` – Zähne
- `karten` – Karten
- `haustiere` – Haustiere
- `apfel` – Der Apfel
- `jahreszeiten` – Jahreszeiten und Monate
- `otter` – Der Otter
- `sinne` – Die Sinne
- `koerper` – Mein Körper
- `fahrrad` – Mit dem Fahrrad unterwegs

**Musik (Kachel rosa)**

- `notenwerte` – Notenwerte

**Allgemein (Kachel hellgelb)**

- `tagesstart` – Tagesstart
- `tafel` – Schreibtafel
- `timer` – Timer und Arbeitsphasen

**Spiele (Kachel helllila)**

- `adventskalender` – Adventskalender
- `escape` – Weihnachts-Escape-Room
- `geburtstagstorte` – Geburtstagstorte
- `memory` – Memory
- `pausenspiele-blasen` – Seifenblasen
- `pausenspiele-xylo` – Tafel-Xylophon
- `pausenspiele-malen` – Zaubermalen
- `pausenspiele-vier` – Vier gewinnt
- `pausenspiele-aqua` – Aquarium
