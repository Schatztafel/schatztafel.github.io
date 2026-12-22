# Gestaltungsauftrag für ChatGPT (Stand 22.12.2026, abends)

Escape-Room „Das verstummte Konzert“ und die Kachel-Symbole sind erledigt. Danke, sie sehen toll aus! Das Symbol **Wortarten** bleibt bei der alten Zeichnung mit den Schildern „Nomen, Verben, Adjektive“, bitte nicht neu gestalten.

## Neu: „Sicher im Verkehr“ – Sachunterricht, Klasse 1

Seite: `verkehr.html` · Ordner für die Bilder: **`bilder/verkehr/`**

**Bitte nur Bilder in die genannten Ordner legen** und `bilder/symbole/liste.json` ergänzen. HTML-, JS- und CSS-Dateien bitte nicht verändern: Die Seite bindet die Bilder automatisch ein. Fehlt ein Bild, erscheint weiter ein einfaches Zeichen. Lieferung in Etappen ist in Ordnung.

### Das Wichtigste: Die Kinder können noch nicht lesen

Jedes Bild muss **ohne ein einziges Wort** verständlich sein. Ein Bild zeigt genau **eine** Sache. Lieber groß und deutlich als hübsch und voll.

### Regeln für alle Bilder

- Format **WebP**, Dateinamen genau wie angegeben, klein geschrieben
- **Transparenter Hintergrund**, kein Weiß, kein Schachbrett. Motiv füllt das Bild, höchstens 3 % Rand
- Größe **700 × 700**, wo nichts anderes steht
- **Keine Buchstaben, Wörter, Zahlen oder Logos** im Bild
- Freundlicher Kinderbuch-Stil wie bei den Kachel-Symbolen: klare Umrisse, kräftige Farben, alles aus einem Guss
- **Dieselben Kinder** auf allen Bildern: ein Kind mit kurzen braunen Haaren und gelber Jacke, ein Kind mit schwarzen Zöpfen und türkiser Jacke, beide mit Schulranzen. Andere Kinder dürfen verschieden aussehen, gerne auch ein Kind im Rollstuhl
- Deutsche Verhältnisse: Autos fahren **rechts**, deutsche Polizei in Blau, deutsche Feuerwehr in Rot
- Keine Verkehrsschilder mit Inhalt malen. Die richtigen Schilder zeichnet die Seite selbst
- Nichts Gruseliges: kein Blut, keine Waffen, keine verzweifelten Gesichter

---

### 1) Schulweg

`weg-fuss` Kind geht mit Ranzen · `weg-roller` Kind auf Tretroller mit Helm · `weg-rad` Kind auf Fahrrad mit Helm · `weg-auto` Kind sitzt im Auto · `weg-bus` Schulbus · `weg-bahn` Straßenbahn oder Zug
`haus` Wohnhaus · `schule` Schulhaus · `baum` Baum · `laden` kleines Geschäft · `spielplatz` Rutsche und Schaukel · `kirche` Kirche · `hund` Hund an der Leine

### 2) Wörter im Verkehr

`ampel` Autoampel rot-gelb-grün · `bus` Bus · `auto` Auto · `fussgaenger` Erwachsener mit Kind an der Hand · `feuerwehr` Feuerwehrauto · `klingel` Fahrradklingel · `baustelle` Absperrung mit Hütchen · `haltestelle` Wartehäuschen mit Bank · `polizist` Polizistin oder Polizist, freundlich · `fahrrad` Fahrrad · `helm` Fahrradhelm · `krankenwagen` Krankenwagen · `polizeiauto` Polizeiauto
`lastwagen` · `motorrad` mit Fahrer · `traktor` · `kind-rad` kleines Kind auf dem Rad · `kind-roller` Kind auf dem Tretroller · `rollstuhl` Person im Rollstuhl · `kinderwagen` Erwachsener mit Kinderwagen

**Drei breite Bilder, 1000 × 500, nicht transparent, runde Ecken:** `strasse` Straße mit Mittelstreifen · `zebrastreifen` Zebrastreifen auf der Straße · `gehweg` Gehweg mit Bordstein, daneben ein Stück Straße. Straße und Gehweg müssen auf den ersten Blick verschieden aussehen.

### 3) Richtig oder gefährlich? (900 × 700, kleine Szenen, transparent)

**Richtig:** `v-hand` Kind geht an der Hand · `v-rot-warten` Kind steht am Rand, Fußgängerampel rot · `v-gruen-gehen` Kind geht, Fußgängerampel grün · `v-zebra` Kind geht über den Zebrastreifen, Auto wartet · `v-helm` Kind auf dem Rad mit Helm · `v-gehweg` Kind geht auf dem Gehweg an den Häusern entlang · `v-gurt` Kind angeschnallt im Kindersitz · `v-spielplatz` Kinder spielen auf dem Spielplatz Ball

**Gefährlich** (man sieht die Gefahr, aber es passiert nichts): `v-ball` Kind rennt einem Ball auf die Straße nach · `v-sitzt` Kind sitzt auf der Straße · `v-malt` Kind malt mit Kreide auf der Straße · `v-rot-gehen` Kind läuft los, Fußgängerampel rot · `v-schubsen` zwei Kinder schubsen sich am Bordstein · `v-autos` Kind rennt zwischen parkenden Autos hervor · `v-handy` Kind schaut beim Überqueren aufs Handy · `v-hund` Hund läuft ohne Leine auf die Straße

### 4) Links und rechts – bitte ganz genau

**Alle `lr-…`-Bilder schauen oder zeigen nach LINKS** (Nase, Spitze oder Vorderseite zum linken Bildrand), genau von der Seite. Die Seite spiegelt sie selbst für „rechts“. Bitte nichts darauf, was gespiegelt falsch aussieht.

`lr-katze` · `lr-hund` · `lr-pferd` · `lr-fisch` · `lr-ente` · `lr-schnecke` · `lr-maus` · `lr-elefant` · `lr-auto` · `lr-bus` · `lr-zug` · `lr-schuh` (Spitze links) · `lr-finger` (Hand mit ausgestrecktem Zeigefinger nach links) · `lr-giesskanne` (Tülle links) · `lr-taschenlampe` (leuchtet nach links)

`hand-links`: die **linke** Hand, man schaut auf den **Handrücken**, Finger nach oben, der Daumen steht nach **rechts** ab. Daumen und Zeigefinger bilden ein L.
`hand-rechts`: die **rechte** Hand, Handrücken, Daumen steht nach **links** ab.

### 5) Zebrastreifen (600 × 900) – Kind immer VON HINTEN

So sind links und rechts für die Kinder vor der Tafel richtig. Viermal dasselbe Kind mit Ranzen, gleiche Größe, gleiche Stelle, ohne Hintergrund:

`zs-stehen` steht, schaut geradeaus (man sieht den Hinterkopf) · `zs-links` Kopf deutlich zum **linken** Bildrand gedreht, Gesicht von der Seite · `zs-rechts` Kopf deutlich zum **rechten** Bildrand gedreht · `zs-gehen` geht los, von hinten

### 6) Ampel

`ampel-rot` und `ampel-gruen` (450 × 810): Fußgängerampel mit Mast, zwei Lichter. Oben rot, stehende Figur. Unten grün, gehende Figur. **Beide Bilder deckungsgleich**, nur das leuchtende Licht ist anders, weil man sie an der Tafel umschaltet. Einfache Figur, nicht das Ost-Ampelmännchen mit Hut.
`kind-steht` und `kind-geht` (600 × 900): dasselbe Kind, einmal still stehend mit Blick nach vorn, einmal gehend

### 7) Bilder zu den Schildern

`b-kinder` zwei Kinder laufen · `b-bauarbeiter` Bauarbeiter mit Schaufel und Helm · `b-verboten` Auto vor einer geschlossenen Schranke · `b-spielen` Kinder spielen vor Häusern auf der Straße, ein Auto fährt ganz langsam · `b-sackgasse` Straße endet an einer Mauer oder Hecke

### 8) Hell und dunkel (600 × 900) – fünfmal dasselbe Kind

**Gleiche Haltung, gleiche Größe, gleiche Stelle**, nur die Kleidung wechselt. Blick nach vorn. Alles bei Tageslicht malen, die Nacht macht die Seite selbst.

`kind-hell` gelbe Jacke, hellblaue Hose · `kind-dunkel` schwarze Jacke, dunkelblaue Hose, dunkle Mütze · `kind-weste` orange Warnweste mit Streifen · `kind-reflexe` dunkle Kleidung mit **grauen** Reflexstreifen an Jacke, Hose und Ranzen · `kind-reflexe-licht` genau dasselbe Bild, aber die Streifen **leuchten hell weiß-gelb**
`auto-vorne` (700 × 500) Auto genau von vorn, Scheinwerfer an

Einzelne Kleidung: `k-regenjacke` gelb · `k-weste` orange Warnweste · `k-pulli-weiss` · `k-muetze-gelb` · `k-jacke-schwarz` · `k-hose-blau` dunkelblau · `k-pulli-grau` dunkelgrau · `k-muetze-braun` dunkelbraun

### 9) Notruf (900 × 700) – ernst, aber nicht gruselig

**Polizei:** `n-dieb` jemand läuft mit einer Handtasche weg · `n-einbruch` jemand klettert durch ein Fenster · `n-streit` zwei Erwachsene kämpfen (nur angedeutet) · `n-scheibe` jemand wirft einen Stein in eine Scheibe
**Feuerwehr und Krankenwagen:** `n-brand` Haus mit Flammen und Rauch · `n-unfall` zwei Autos zusammengestoßen, eine Person hält sich den Arm · `n-bewusstlos` Person liegt mit geschlossenen Augen am Boden · `n-sturz` Kind sitzt unter einem Baum und hält sich das Bein · `n-eis` Person im Eisloch auf einem See
**Kein Notruf:** `n-knie` Kind mit Pflaster am Knie · `n-teddy` Kind sucht seinen Teddy · `n-katze` Katze sitzt oben im Baum

**Symbole fürs Telefonieren (600 × 600):** `f-wer` Kind zeigt auf sich selbst · `f-wo` Landkarte mit rotem Punkt · `f-was` Warndreieck-Form mit Ausrufezeichen (das Ausrufezeichen ist erlaubt) · `f-warten` Kind hört am Telefon gut zu

---

### 10) Kachelbilder und Startseite

Ordner **`bilder/kacheln/`**, gleiche Größe und Machart wie die vorhandenen (zum Beispiel `haustiere-1.webp`), transparent:

`verkehr-1` Kind mit Ranzen vor der Schule · `verkehr-2` Ampel, Bus und Fahrrad · `verkehr-3` lachendes und trauriges Gesicht · `verkehr-4` zwei Hände mit Pfeilen nach links und rechts · `verkehr-5` Kind am Zebrastreifen · `verkehr-6` Fußgängerampel · `verkehr-7` drei leere Schildformen (Dreieck rot-weiß, Kreis blau, Viereck blau) · `verkehr-8` Kind in heller Jacke im Lichtkegel · `verkehr-9` Telefon mit Feuerwehrauto und Polizeiauto · `verkehr-10` Pokal mit kleiner Ampel

Ordner **`bilder/symbole/`**: `verkehr` (600 × 330, wie die anderen Symbole) – Kind mit Ranzen neben einer Ampel. Danach `"verkehr"` in `liste.json` eintragen.
