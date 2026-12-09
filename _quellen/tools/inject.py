"""Letzter Schritt vor dem Hochladen: läuft über alle Website-Dateien eines Ordners.
- Portal-Knopf (portalnav.js) in jede Seite außer index.html
- Werkzeugleiste (werkzeug.js: Stift, Lineal, Geodreieck, Timer, Stoppuhr, Arbeitsphase, Rechenrahmen) in jede Seite außer index.html
- Tab-Symbol (Favicon) aus den Portal-Symbolen in index.html
- <meta name="robots" content="noindex">, falls es fehlt
- Ersatzfarben für ältere Browser ohne color-mix() (vor jeder Angabe mit color-mix steht eine einfache Farbe)
- Grundschrift (Playwrite DE Grund, SIL Open Font License) statt Andika in allen Seiten außer GRUND_AUSNAHMEN
Mehrfaches Ausführen ändert nichts weiter (idempotent).
Aufruf: python3 tools/inject.py site
"""
import glob, os, re, sys
from urllib.parse import quote

NAV = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'portalnav.js')).read()
NAVTAG = '<script id="portalnav">' + NAV + '</script>'
WZ = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'werkzeug.js')).read()
WZTAG = '<script id="werkzeuge">' + WZ + '</script>'

INDEX_ICON = ('<svg viewBox="0 0 80 80"><rect x="6" y="10" width="20" height="60" rx="4" fill="#d9443a"/>'
              '<rect x="30" y="10" width="20" height="60" rx="4" fill="#2f6fd0"/><rect x="54" y="10" width="20" height="60" rx="4" fill="#7b4fc4"/>'
              '<rect x="10" y="18" width="12" height="14" rx="2" fill="#fff"/><rect x="34" y="18" width="12" height="14" rx="2" fill="#fff"/>'
              '<rect x="58" y="18" width="12" height="14" rx="2" fill="#fff"/><rect x="2" y="70" width="76" height="6" rx="3" fill="#b07a3f"/></svg>')


def icon_map(index_html):
    icons = dict(re.findall(r"^\s*(\w+):'(<svg.*?</svg>)',?\s*$", index_html, re.M))
    m = {}
    for key, url in re.findall(r"\{klasse:[^}]*?icon:'(\w+)'[^}]*?url:'([^']+)'", index_html):
        f = url.split('#')[0]
        if f not in m and key in icons:
            m[f] = icons[key]
    m['index.html'] = INDEX_ICON
    return m


def favicon(s, svg):
    s = re.sub(r'<link id="favicon"[^>]*>\n?', '', s)
    if not svg:
        return s
    svg = svg.replace(' aria-hidden="true"', '')
    if 'xmlns=' not in svg:
        svg = svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ', 1)
    tag = '<link id="favicon" rel="icon" type="image/svg+xml" href="data:image/svg+xml,' + quote(svg, safe=' =:/-') + '">\n'
    i = s.find('</title>')
    if i < 0:
        i = s.find('</head>') - len('</title>')
    i += len('</title>')
    return s[:i] + '\n' + tag.rstrip('\n') + s[i:]


def noindex(s):
    if 'name="robots"' in s:
        return s
    return s.replace('<meta name="viewport"', '<meta name="robots" content="noindex">\n<meta name="viewport"', 1)


# ---------- Ersatzfarben für color-mix() ----------
NAMED = {'white': (255, 255, 255), 'black': (0, 0, 0), '#fff': (255, 255, 255), '#000': (0, 0, 0)}


def lit(c):
    c = c.strip().lower()
    if c in NAMED:
        return NAMED[c] + (1,)
    if c == 'transparent':
        return (0, 0, 0, 0)
    m = re.fullmatch(r'#([0-9a-f]{3}|[0-9a-f]{6})', c)
    if m:
        h = m.group(1)
        if len(h) == 3:
            h = ''.join(x * 2 for x in h)
        return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), 1)
    return None


def split_top(s):
    out, d, cur = [], 0, ''
    for ch in s:
        if ch in '({':
            d += 1
        elif ch in ')}':
            d -= 1
        if ch == ',' and d == 0:
            out.append(cur); cur = ''
        else:
            cur += ch
    out.append(cur)
    return [x.strip() for x in out]


VAR_BEVORZUGT = [False]


def mix_fallback(args):
    parts = split_top(args)
    if len(parts) != 3:
        return None
    def cp(p):
        m = re.match(r'(.*?)\s+(\d+(?:\.\d+)?)%\s*$', p)
        return (m.group(1).strip(), float(m.group(2))) if m else (p.strip(), None)
    (a, pa), (b, pb) = cp(parts[1]), cp(parts[2])
    if pa is None and pb is None:
        pa = pb = 50
    elif pa is None:
        pa = 100 - pb
    elif pb is None:
        pb = 100 - pa
    la, lb = lit(a), lit(b)
    if la and lb:
        t = pa + pb or 1
        wa, wb = pa / t, pb / t
        al = la[3] * wa + lb[3] * wb
        if al <= 0:
            return 'transparent'
        rgb = [round((la[i] * la[3] * wa + lb[i] * lb[3] * wb) / al) for i in range(3)]
        return '#%02x%02x%02x' % tuple(rgb) if al >= 0.999 else 'rgba(%d,%d,%d,%.2f)' % (*rgb, al)
    # eine Seite ist eine Variable: überwiegt sie, nimm sie; sonst die feste Farbe (Rahmen: immer die Variable)
    if la and not lb:   # a fest, b Variable
        return b if pb >= 50 or VAR_BEVORZUGT[0] else a
    if lb and not la:   # a Variable, b fest
        return a if pa >= 50 or VAR_BEVORZUGT[0] else b
    return a if pa >= pb else b


def replace_mixes(v):
    out, i = '', 0
    while True:
        j = v.find('color-mix(', i)
        if j < 0:
            return out + v[i:]
        k, d = j + len('color-mix('), 1
        while k < len(v) and d:
            if v[k] == '(':
                d += 1
            elif v[k] == ')':
                d -= 1
            k += 1
        fb = mix_fallback(replace_mixes(v[j + len('color-mix('):k - 1]))
        if fb is None:
            return None
        out += v[i:j] + fb
        i = k


def colormix(s):
    STOP = ';{}"\'`<>!'
    res, last, done = [], 0, set()
    for m in re.finditer(r'color-mix\(', s):
        p = m.start()
        # Anfang der Angabe suchen (Eigenschaft:)
        k, d = p - 1, 0
        while k >= 0:
            ch = s[k]
            if ch == ')':
                d += 1
            elif ch == '(':
                d = d - 1 if d > 0 else 0
            elif ch == ':' and d == 0:
                break
            elif ch in STOP:
                k = -1; break
            k -= 1
        if k < 0:
            continue
        n = k
        while n > 0 and (s[n - 1].isalnum() or s[n - 1] == '-'):
            n -= 1
        prop = s[n:k]
        if not re.fullmatch(r'-?[a-z][a-z-]*', prop) or n in done:
            continue
        # Ende der Angabe
        e, d = k + 1, 0
        while e < len(s):
            ch = s[e]
            if ch in '({':
                d += 1
            elif ch in ')}':
                if d == 0:
                    break
                d -= 1
            elif d == 0 and ch in ';"\'`!<':
                break
            e += 1
        val = s[k + 1:e]
        VAR_BEVORZUGT[0] = ('border' in prop or 'outline' in prop)
        fb = replace_mixes(val)
        if not fb or 'color-mix' in fb:
            continue
        ersatz = prop + ':' + fb.strip() + ';'
        if s[max(0, n - len(ersatz)):n] == ersatz:
            done.add(n); continue
        done.add(n)
        res.append((n, ersatz))
    for n, ersatz in sorted(res, reverse=True):
        s = s[:n] + ersatz + s[n:]
    return s


# ---------- Grundschrift (Wunsch 08.12.): großes I ohne Querstriche, l und t mit Bogen wie im Schul-ABC ----------
# Schritt 1: erst eine Präsentation zum Ansehen an der Tafel; später alle Seiten außer schreibschrift.html
GRUND_AUSNAHMEN = {'schreibschrift.html'}   # Schreibschrift-Seite behält ihre eigene Schrift (09.12.: ganzes Portal in Grundschrift)
GRUND_B64 = __import__('base64').b64encode(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'grundschrift-400.woff2'), 'rb').read()).decode()
GRUND_TAG = ('<style id="grundschrift">/* Playwrite DE Grund – Copyright 2023 The Playwrite Project Authors '
             '(https://github.com/TypeTogether/Playwrite), SIL Open Font License 1.1 (https://openfontlicense.org) */'
             '@font-face{font-family:GrundL;font-style:normal;font-weight:400;font-display:block;src:url(data:font/woff2;base64,' + GRUND_B64 + ') format("woff2")}</style>')


def grundschrift(s, an):
    s = re.sub(r'<style id="grundschrift">.*?</style>\n?', '', s, flags=re.S)
    s = s.replace('GrundL,AndikaL', 'AndikaL').replace('GrundL,Andika', 'Andika')
    if not an:
        return s
    teile = re.split(r'(@font-face\{[^}]*\})', s)   # Schriftdeklarationen selbst nicht anfassen
    s = ''.join(t if t.startswith('@font-face') else re.sub(r'(?<!AndikaL,)(?<![\w-])Andika(?=\s*[,;"\'])', 'GrundL,Andika', re.sub(r'(?<![\w-])AndikaL(?![\w-])', 'GrundL,AndikaL', t)) for t in teile)
    i = s.find('</head>')
    return s[:i] + GRUND_TAG + '\n' + s[i:] if i >= 0 else GRUND_TAG + s


def main(dirs):
    for d in dirs:
        idx = os.path.join(d, 'index.html')
        icons = icon_map(open(idx).read()) if os.path.exists(idx) else {}
        for f in sorted(glob.glob(os.path.join(d, '*.html'))):
            name = os.path.basename(f)
            s = open(f).read()
            if name != 'index.html':
                s = re.sub(r'<script id="portalnav">.*?</script>', '', s, flags=re.S)
                i = s.rfind('</body>')
                s = s[:i] + NAVTAG + s[i:] if i >= 0 else s + NAVTAG
                s = re.sub(r'<script id="werkzeuge">.*?</script>', '', s, flags=re.S)
                i = s.rfind('</body>')
                s = s[:i] + WZTAG + s[i:] if i >= 0 else s + WZTAG
            s = noindex(s)
            s = favicon(s, icons.get(name))
            s = colormix(s)
            s = grundschrift(s, name not in GRUND_AUSNAHMEN)
            open(f, 'w').write(s)
            print('ok', name)


if __name__ == '__main__':
    main(sys.argv[1:])
