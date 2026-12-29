#!/usr/bin/env python3
"""Dessine les figures SVG animées de entropie.html.

Le texte de la page s'écrit à la main dans entropie.html. Ce script ne remplace que
ce qui se trouve entre <!-- fig:nom --> et <!-- /fig:nom -->.
Usage : python3 scripts/build_entropie_svg.py
"""
import math
import random
import re
from pathlib import Path

PAGE = Path(__file__).resolve().parent.parent / "entropie.html"

TXT, DOUX, CHAUD, FROID, OR, VERT = "#e6eefc", "#a9bbdb", "#ff9d5c", "#5fd4ff", "#f3cf7a", "#7fe0b0"
FOND, BORD, SOMBRE = "#0b1a3a", "#4a608c", "#0b1733"


def n(v):
    return f"{v:.3f}".rstrip("0").rstrip(".") if isinstance(v, float) else str(v)


def rect(x, y, w, h, fill=FOND, stroke=BORD, rx=8, extra="", dedans=""):
    return (f'<rect x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}" rx="{rx}" fill="{fill}" '
            f'stroke="{stroke}" {extra}>{dedans}</rect>')


def cercle(x, y, r, fill, extra="", dedans=""):
    return f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r)}" fill="{fill}" {extra}>{dedans}</circle>'


def ligne(x1, y1, x2, y2, stroke=DOUX, w=2, extra="", dedans=""):
    return (f'<line x1="{n(x1)}" y1="{n(y1)}" x2="{n(x2)}" y2="{n(y2)}" stroke="{stroke}" '
            f'stroke-width="{w}" stroke-linecap="round" {extra}>{dedans}</line>')


def texte(x, y, s, taille=16, fill=TXT, ancre="middle", gras=False, extra="", dedans=""):
    g = ' font-weight="600"' if gras else ""
    return f'<text x="{n(x)}" y="{n(y)}" font-size="{taille}" fill="{fill}" text-anchor="{ancre}"{g} {extra}>{s}{dedans}</text>'


def groupe(contenu, extra=""):
    return f"<g {extra}>{contenu}</g>"


def anime(attr, cles, dur, discret=False):
    """cles = [(seconde, valeur)...] ; complétée à 0 et à dur."""
    if cles[0][0] > 0:
        cles = [(0, cles[0][1])] + cles
    if not discret and cles[-1][0] < dur:
        cles = cles + [(dur, cles[-1][1])]
    kt = ";".join(n(round(t / dur, 5)) for t, _ in cles)
    vs = ";".join(n(v) for _, v in cles)
    mode = ' calcMode="discrete"' if discret else ""
    return (f'<animate attributeName="{attr}" dur="{dur}s" repeatCount="indefinite"{mode} '
            f'keyTimes="{kt}" values="{vs}"/>')


def tourne(cles, dur, cx, cy):
    if cles[0][0] > 0:
        cles = [(0, cles[0][1])] + cles
    if cles[-1][0] < dur:
        cles = cles + [(dur, cles[-1][1])]
    kt = ";".join(n(round(t / dur, 5)) for t, _ in cles)
    vs = ";".join(f"{n(a)} {n(cx)} {n(cy)}" for _, a in cles)
    return (f'<animateTransform attributeName="transform" type="rotate" dur="{dur}s" '
            f'repeatCount="indefinite" keyTimes="{kt}" values="{vs}"/>')


def visible(debut, fin, dur, fondu=0.4):
    """Opacité 1 entre debut et fin, 0 ailleurs."""
    c = []
    if debut > 0:
        c += [(0, 0), (debut, 0), (debut + fondu, 1)]
    else:
        c += [(0, 1)]
    if fin < dur:
        c += [(fin, 1), (fin + fondu, 0)] if fin + fondu <= dur else [(dur - fondu, 1), (dur, 0)]
    return anime("opacity", c, dur)


def svg(h, titre, contenu):
    return f'<svg viewBox="0 0 480 {h}" role="img" aria-label="{titre}">{contenu}</svg>'


# ------------------------------------------------------------------ 1. Le gaz qui se répand
def fig_gaz():
    alea = random.Random(7)
    dur, ouvre = 16, 3.0
    x0, x1, xm, y0, y1, r = 20, 460, 240, 50, 220, 6
    s = rect(x0, y0, x1 - x0, y1 - y0)

    def rebonds(p, v, bornes):
        """bornes(t) -> (min, max) ; trajectoire en ligne droite, image par image de rebond."""
        t, cles = 0.0, [(0, p)]
        while t < dur:
            lo, hi = bornes(t)
            cible = hi if v > 0 else lo
            dt = (cible - p) / v
            if t < ouvre < t + dt and bornes(ouvre) != (lo, hi):
                p += v * (ouvre - t)
                t = ouvre
                continue
            if t + dt >= dur:
                cles.append((dur, p + v * (dur - t)))
                break
            t, p, v = t + dt, cible, -v
            cles.append((t, p))
        return cles

    pts = ""
    for i in range(26):
        px, py = alea.uniform(x0 + 14, xm - 14), alea.uniform(y0 + 14, y1 - 14)
        a = alea.uniform(0, 2 * math.pi)
        v = alea.uniform(60, 100)
        vx, vy = v * math.cos(a), v * math.sin(a)
        vx = math.copysign(max(abs(vx), 22), vx)
        vy = math.copysign(max(abs(vy), 14), vy)
        cx = rebonds(px, vx, lambda t: (x0 + r, (xm - 3 - r) if t < ouvre else (x1 - r)))
        cy = rebonds(py, vy, lambda t: (y0 + r, y1 - r))
        pts += cercle(px, py, r, CHAUD if i % 2 else FROID, "", anime("cx", cx, dur) + anime("cy", cy, dur))
    s += groupe(pts + anime("opacity", [(0, 0), (0.5, 1), (dur - 0.6, 1), (dur, 0)], dur))
    s += rect(xm - 3, y0, 6, y1 - y0, OR, "none", 2, "",
              anime("height", [(ouvre, y1 - y0), (ouvre + 0.5, 0), (dur - 0.3, 0), (dur, y1 - y0)], dur))
    s += texte(240, 32, "Une cloison retient le gaz à gauche", 18, TXT, extra="", dedans=visible(0, ouvre, dur, .3))
    s += texte(240, 32, "La cloison s’ouvre : le gaz se répand", 18, TXT, dedans=visible(ouvre + .3, dur - .5, dur, .3))
    s += texte(20, 256, "Entropie", 17, OR, "start", True)
    s += rect(105, 242, 355, 16, FOND, BORD, 8)
    s += rect(105, 242, 270, 16, OR, "none", 8, "",
              anime("width", [(ouvre, 60), (ouvre + 1.5, 170), (ouvre + 3, 285), (ouvre + 5, 335), (ouvre + 6.5, 345),
                              (dur - .5, 345), (dur, 60)], dur))
    s += texte(240, 288, "Il ne revient jamais tout seul dans la moitié gauche.", 16, DOUX)
    return svg(302, "Un gaz enfermé à gauche se répand dans toute la boîte quand la cloison s’ouvre ; l’entropie augmente", s), 12


# ------------------------------------------------------------------ 2. Compter les micro-états
def fig_microetats():
    alea = random.Random(3)
    tous = [tuple((k >> b) & 1 for b in range(4)) for k in range(16)]
    alea.shuffle(tous)
    pas, dur = 1.1, 22
    s = texte(240, 26, "Ranger 4 billes dans 2 compartiments", 18)
    s += rect(60, 42, 175, 84) + rect(245, 42, 175, 84)
    coul = [FROID, CHAUD, VERT, OR]
    for b in range(4):
        cles, avant = [], None
        for i, m in enumerate(tous):
            x = 82 + b * 42 + 185 * m[b] + (3 if b else 3)
            if avant is not None:
                cles.append((i * pas, avant))
            cles.append((i * pas + (.3 if avant is not None else 0), x))
            avant = x
        a = anime("x", cles, dur)
        s += cercle(cles[-1][1], 84, 16, coul[b], "", a.replace('"x"', '"cx"'))
        s += texte(cles[-1][1], 90, str(b + 1), 17, SOMBRE, gras=True, dedans=a)
    base = 300
    s += ligne(60, base, 420, base, BORD, 1.5)
    noms = ["4 et 0", "3 et 1", "2 et 2", "1 et 3", "0 et 4"]
    comptes = [0] * 5
    for i, m in enumerate(tous):
        c = sum(m)
        x, y = 74 + c * 70, base - 24 - comptes[c] * 25
        comptes[c] += 1
        t = i * pas + .35
        s += rect(x, y, 52, 21, OR if c == 2 else "#6f8fc9", "none", 4, "",
                  anime("opacity", [(0, 0), (t, 0), (t + .2, 1), (dur - .5, 1), (dur, 0)], dur))
    for c in range(5):
        s += texte(100 + c * 70, base + 21, noms[c], 16, OR if c == 2 else DOUX, gras=c == 2)
    s += texte(240, 350, "« 2 et 2 » : 6 rangements possibles sur 16", 17, OR,
               dedans=visible(16 * pas + .1, dur - .6, dur))
    return svg(364, "Les seize façons de ranger quatre billes dans deux compartiments : le partage deux et deux est le plus fréquent", s), 20


# ------------------------------------------------------------------ 3. Moteur thermique
def fig_moteur():
    dur = 5
    s = rect(14, 120, 112, 90, "#4a2415", CHAUD) + texte(70, 160, "Source", 17) + texte(70, 181, "chaude", 17)
    s += rect(354, 120, 112, 90, "#0d3350", FROID) + texte(410, 160, "Source", 17) + texte(410, 181, "froide", 17)
    s += ligne(130, 165, 184, 165, BORD, 20) + ligne(296, 165, 350, 165, BORD, 14) + ligne(240, 60, 240, 108, BORD, 10)
    for i in range(10):
        d = i * dur / 10
        travail = i % 5 in (1, 3)
        chemin = "M120 165H240V52" if travail else "M120 165H360"
        c, apres = CHAUD, OR if travail else FROID
        f = f'<animate attributeName="fill" dur="{dur}s" begin="-{n(d)}s" repeatCount="indefinite" values="{CHAUD};{CHAUD};{apres};{apres}" keyTimes="0;.45;.7;1"/>'
        s += cercle(0, 0, 6, c, "", f'<animateMotion dur="{dur}s" begin="-{n(d)}s" repeatCount="indefinite" path="{chemin}"/>' + f)
    roue = cercle(240, 165, 54, FOND, f'stroke="{DOUX}" stroke-width="3"')
    for k in range(4):
        a = k * math.pi / 4
        roue += ligne(240 - 46 * math.cos(a), 165 - 46 * math.sin(a), 240 + 46 * math.cos(a), 165 + 46 * math.sin(a), BORD, 4)
    roue += cercle(240, 165, 8, DOUX) + cercle(240, 124, 6, OR)
    s += groupe(roue + '<animateTransform attributeName="transform" type="rotate" dur="4s" repeatCount="indefinite" from="0 240 165" to="360 240 165"/>')
    s += texte(240, 36, "Travail utile", 18, OR, gras=True)
    s += texte(240, 246, "Moteur", 17)
    s += texte(410, 238, "Chaleur perdue", 16, FROID) + texte(70, 238, "Chaleur reçue", 16, CHAUD)
    s += texte(240, 282, "Une part de la chaleur part toujours vers le froid.", 16, DOUX)
    return svg(296, "Un moteur reçoit de la chaleur d’une source chaude, en change une partie en travail et rejette le reste vers une source froide", s), 1


# ------------------------------------------------------------------ 4. Shannon : deux pièces
def fig_pieces():
    juste, truquee = "PFFPFPPFPF", "PPPPPPFPPP"
    pas, dur = 1.0, 14
    s = ""
    for lig, (nom, suite, part, mot) in enumerate([
            ("Pièce équilibrée", juste, 1.0, "maximale : 1 bit par lancer"),
            ("Pièce truquée (9 fois sur 10 « pile »)", truquee, .469, "faible : environ 0,5 bit")]):
        y = 30 + lig * 150
        s += texte(20, y, nom, 18, TXT, "start", True)
        for i, f in enumerate(suite):
            x = 42 + i * 44
            t = .4 + i * pas
            c = FROID if f == "P" else CHAUD
            a = anime("opacity", [(0, 0), (t, 0), (t + .15, 1), (dur - .5, 1), (dur, 0)], dur)
            tour = anime("rx", [(0, 2), (t, 2), (t + .15, 17), (t + .3, 2), (t + .45, 17)], dur)
            s += groupe(f'<ellipse cx="{x}" cy="{y + 34}" rx="17" ry="17" fill="{c}">{tour}</ellipse>'
                        + texte(x, y + 40, f, 17, SOMBRE, gras=True, dedans=anime("opacity", [(0, 0), (t + .4, 0), (t + .5, 1)], dur)) + a)
        s += texte(20, y + 82, f"Incertitude {mot}", 16, OR, "start")
        s += rect(20, y + 92, 440, 14, FOND, BORD, 7)
        s += rect(20, y + 92, 440 * part, 14, OR, "none", 7, "",
                  anime("width", [(0, 0), (.4, 0), (.4 + 10 * pas, 440 * part), (dur - .5, 440 * part), (dur, 0)], dur))
    s += texte(240, 316, "P = pile, F = face. Plus on est surpris, plus l’entropie est grande.", 15, DOUX)
    return svg(330, "Dix lancers d’une pièce équilibrée et d’une pièce truquée : l’incertitude est plus grande avec la pièce équilibrée", s), 12


# ------------------------------------------------------------------ 5. Deux masses d'eau
def fig_blocs():
    alea = random.Random(5)
    dur, d0, dp = 16, 2.0, 1.4
    etapes = [(350 - 5 * k, 300 + 5 * k) for k in range(6)]
    temps = [d0 + k * dp for k in range(6)]
    fin = temps[-1]
    s = texte(110, 26, "1 kg d’eau chaude", 17, CHAUD, gras=True) + texte(370, 26, "1 kg d’eau froide", 17, FROID, gras=True)
    for x, de, col, tiede in ((30, 0, "#c2572a", "#7d6a8c"), (290, 1, "#1f78b8", "#7d6a8c")):
        s += rect(x, 40, 160, 110, col, DOUX, 8, 'fill-opacity=".75"',
                  anime("fill", [(d0, col), (fin, tiede), (dur - .5, tiede), (dur, col)], dur))
        for i in range(9):
            px, py = x + 25 + (i % 3) * 55, 58 + (i // 3) * 16
            amp = 9 if de == 0 else 3.5
            q = [(px + alea.uniform(-amp, amp), py + alea.uniform(-4, 4) * amp / 9) for _ in range(5)]
            ch = "M" + "L".join(f"{p[0]:.1f} {p[1]:.1f}" for p in q) + "Z"
            s += cercle(0, 0, 3.5, "#fff", 'fill-opacity=".65"',
                        f'<animateMotion dur="{1.5 if de == 0 else 3}s" repeatCount="indefinite" path="{ch}"/>')
        for k, e in enumerate(etapes):
            a = 0 if k == 0 else temps[k]
            z = temps[k + 1] if k < 5 else dur
            cle = [(0, 1), (z, 0)] if k == 0 else ([(0, 0), (a, 1), (z, 0)] if k < 5 else [(0, 0), (a, 1)])
            s += texte(x + 80, 136, f"{e[de]} K", 24, "#fff", gras=True, extra='opacity="0"' if k < 5 else "",
                       dedans=anime("opacity", cle, dur, True))
    s += texte(240, 76, "chaleur", 16, OR)
    s += ligne(198, 95, 274, 95, BORD, 3) + f'<polygon points="284,95 270,88 270,102" fill="{BORD}"/>'
    fl = "".join(cercle(0, 0, 5, OR, "", f'<animateMotion dur="1.8s" begin="-{n(i * .6)}s" repeatCount="indefinite" path="M196 95H282"/>') for i in range(3))
    s += groupe(fl + anime("opacity", [(0, 0), (d0 - .3, 0), (d0, 1), (fin, 1), (fin + .3, 0)], dur))
    # barres d'entropie : valeurs calculées à chaque étape
    zero, ech = 300, 140 / 335
    s += texte(20, 180, "Variation d’entropie (en J/K)", 16, OR, "start", True)
    s += ligne(zero, 190, zero, 300, DOUX, 1.5)
    sa = [4180 * math.log(e[0] / 350) for e in etapes]
    sb = [4180 * math.log(e[1] / 300) for e in etapes]
    st = [a + b for a, b in zip(sa, sb)]
    assert [round(v[-1]) for v in (sa, sb, st)] == [-310, 335, 25]
    for i, (nom, v, c) in enumerate((("Eau chaude", sa, CHAUD), ("Eau froide", sb, FROID), ("Total", st, VERT))):
        y = 196 + i * 36
        s += texte(20, y + 18, nom, 16, c, "start", i == 2)
        w = [(temps[k], abs(v[k]) * ech) for k in range(6)]
        a = anime("width", w + [(dur - .5, w[-1][1]), (dur, 0)], dur)
        if v[-1] < 0:
            a += anime("x", [(t, zero - q) for t, q in w] + [(dur - .5, zero - w[-1][1]), (dur, zero)], dur)
        s += rect(zero - w[-1][1] if v[-1] < 0 else zero, y, w[-1][1], 26, c, "none", 3, "", a)
        lab = f"{'−' if v[-1] < 0 else '+'}{abs(round(v[-1]))}"
        xl = zero + 8 if v[-1] < 0 else (zero + w[-1][1] + 8 if i == 2 else zero + w[-1][1] - 8)
        col = TXT if i != 1 else SOMBRE
        s += texte(xl, y + 19, lab, 17, col, "end" if i == 1 else "start", True,
                   dedans=visible(fin, dur - .6, dur))
    s += texte(240, 326, "Le froid gagne plus que le chaud ne perd.", 16, DOUX)
    return svg(340, "Un kilogramme d’eau à 350 kelvins et un kilogramme d’eau à 300 kelvins arrivent à 325 kelvins ; l’entropie totale augmente de 25 joules par kelvin", s), 13


# ------------------------------------------------------------------ 6. L'ammoniac
def fig_ammoniac():
    dur, t0, t1 = 14, 3.0, 5.5
    N, H = "#4f8df0", "#e6eefc"
    # positions des atomes : avant (1 diazote, 3 dihydrogènes), après (2 ammoniacs)
    naz = [((105, 92), (150, 100)), ((133, 92), (330, 100))]
    hyd = [((60, 138), (124, 126)), ((60, 158), (150, 134)), ((232, 70), (176, 126)), ((252, 70), (304, 126)),
           ((330, 140), (330, 134)), ((350, 140), (356, 126))]
    s = texte(240, 28, "4 molécules de gaz", 19, CHAUD, gras=True, dedans=visible(0, t0, dur, .5))
    s += texte(240, 28, "2 molécules d’ammoniac", 19, VERT, gras=True, dedans=visible(t0 + 1.5, dur - .6, dur, .5))
    s += rect(20, 42, 440, 140)
    at = ""
    liens_avant = ligne(105, 92, 133, 92, DOUX, 6) + ligne(60, 138, 60, 158, DOUX, 4) + ligne(232, 70, 252, 70, DOUX, 4) + ligne(330, 140, 350, 140, DOUX, 4)
    at += groupe(liens_avant + anime("opacity", [(0, 1), (t0, 1), (t0 + .4, 0), (dur - .1, 0), (dur, 1)], dur))
    la = "".join(ligne(*naz[i // 3][1], *h[1], DOUX, 4) for i, h in enumerate(hyd))
    at += groupe(la + visible(t1, dur, dur, .3))
    for (a, b), r, c in [(p, 10, H) for p in hyd] + [(p, 17, N) for p in naz]:
        at += cercle(b[0], b[1], r, c, "", "".join(
            anime(k, [(0, a[j]), (t0, a[j]), (t1, b[j])], dur) for j, k in enumerate(("cx", "cy"))))
    s += groupe(at + anime("opacity", [(0, 0), (.5, 1), (dur - .5, 1), (dur - .05, 0), (dur, 0)], dur))
    s += cercle(150, 200, 8, N) + texte(164, 206, "azote", 16, DOUX, "start") + cercle(260, 200, 7, H) + texte(273, 206, "hydrogène", 16, DOUX, "start")
    s += texte(20, 238, "Variation d’entropie (en J/K)", 16, OR, "start", True)
    zero, ech = 270, 170 / 308
    s += ligne(zero, 248, zero, 358, DOUX, 1.5)
    ext = 91800 / 298.15
    assert round(ext) == 308 and round(ext - 198.1) == 110
    for i, (nom, v, c) in enumerate((("Le mélange", -198, CHAUD), ("L’extérieur", 308, FROID), ("Total", 110, VERT))):
        y, w = 254 + i * 36, abs(v) * ech
        s += texte(20, y + 18, nom, 16, c, "start", i == 2)
        a = anime("width", [(0, 0), (t0, 0), (t1, w), (dur - .5, w), (dur, 0)], dur)
        if v < 0:
            a += anime("x", [(0, zero), (t0, zero), (t1, zero - w), (dur - .5, zero - w), (dur, zero)], dur)
        s += rect(zero - w if v < 0 else zero, y, w, 26, c, "none", 3, "", a)
        s += texte(zero + (8 if v < 0 else w - 8), y + 19, f"{'−' if v < 0 else '+'}{abs(v)}", 17,
                   TXT if v < 0 else SOMBRE, "start" if v < 0 else "end", True, dedans=visible(t1, dur - .6, dur))
    return svg(370, "Une molécule de diazote et trois de dihydrogène donnent deux molécules d’ammoniac ; l’entropie du mélange baisse, celle de l’extérieur monte davantage", s), 11


# ------------------------------------------------------------------ 7. Plusieurs sortes d'ordre
def fig_ordre():
    alea = random.Random(11)
    s = ""
    for p, (nom, l1, l2) in enumerate((("Cristal", "places fixes,", "même direction"),
                                       ("Cristal liquide", "places libres,", "même direction"),
                                       ("Liquide", "places libres,", "toutes directions"))):
        x0 = 12 + p * 156
        s += texte(x0 + 72, 24, nom, 18, (FROID, VERT, CHAUD)[p], gras=True)
        idc = f"ent-clip{p}"
        s += f'<clipPath id="{idc}"><rect x="{x0}" y="36" width="144" height="150" rx="8"/></clipPath>'
        s += rect(x0, 36, 144, 150)
        b = ""
        for i in range(12):
            bx, by = x0 + 24 + (i % 4) * 32, 62 + (i // 4) * 49
            if p == 0:
                amp, d, ang = 2, 1.2 + alea.random() * .6, 0
            else:
                bx += alea.uniform(-9, 9)
                by += alea.uniform(-14, 14)
                amp, d, ang = 17, 7 + alea.random() * 4, (alea.uniform(-10, 10) if p == 1 else alea.uniform(0, 180))
            q = [(alea.uniform(-amp, amp), alea.uniform(-amp, amp)) for _ in range(5)]
            ch = "M" + "L".join(f"{u:.1f} {v:.1f}" for u, v in q) + "Z"
            if p == 0:
                rot = ""
            elif p == 1:
                rot = f'<animateTransform attributeName="transform" type="rotate" dur="{n(round(d / 2, 2))}s" repeatCount="indefinite" values="{n(round(ang - 6))};{n(round(ang + 6))};{n(round(ang - 6))}"/>'
            else:
                rot = f'<animateTransform attributeName="transform" type="rotate" dur="{n(round(d, 2))}s" repeatCount="indefinite" from="{n(round(ang))}" to="{n(round(ang) + alea.choice((-360, 360)))}"/>'
            tige = f'<rect x="-3.5" y="-15" width="7" height="30" rx="3.5" fill="{(FROID, VERT, CHAUD)[p]}" transform="rotate({n(round(ang))})">{rot}</rect>'
            b += groupe(groupe(tige + f'<animateMotion dur="{n(round(d, 2))}s" repeatCount="indefinite" path="{ch}"/>'),
                        f'transform="translate({bx:.1f} {by:.1f})"')
        s += groupe(b, f'clip-path="url(#{idc})"')
        s += texte(x0 + 72, 208, l1, 16, DOUX) + texte(x0 + 72, 228, l2, 16, DOUX)
    return svg(242, "Trois états de la matière : le cristal est ordonné en position et en direction, le cristal liquide seulement en direction, le liquide ni l’un ni l’autre", s), 1


# ------------------------------------------------------------------ 8. Frise
def fig_frise():
    pts = [("1824", "Carnot", "machines à feu", CHAUD), ("1865", "Clausius", "le mot « entropie »", CHAUD),
           ("1870–1906", "Boltzmann, Gibbs", "les micro-états", VERT), ("1906", "Nernst", "le zéro d’entropie", VERT),
           ("1948", "Shannon", "l’information", FROID)]
    dur, pas = 14, 2.0
    s = texte(20, 26, "Physique", 16, CHAUD, "start", True) + texte(165, 26, "Physique et chimie", 16, VERT, "start", True) \
        + texte(460, 26, "Mathématiques", 16, FROID, "end", True)
    y0, dy = 66, 54
    s += ligne(130, y0, 130, y0 + 4 * dy, BORD, 3)
    s += ligne(130, y0, 130, y0 + 4 * dy, OR, 3, "", anime("y2", [(0, y0), (.5, y0), (.5 + 4 * pas, y0 + 4 * dy), (dur - .4, y0 + 4 * dy), (dur, y0)], dur))
    for i, (d, nom, quoi, c) in enumerate(pts):
        y, t = y0 + i * dy, .5 + i * pas
        s += cercle(130, y, 9, c, f'stroke="{SOMBRE}" stroke-width="3"', anime("r", [(0, 6), (t, 6), (t + .2, 14), (t + .6, 10), (dur - .4, 10), (dur, 6)], dur))
        s += groupe(texte(112, y + 6, d, 16, TXT, "end", True) + texte(154, y, nom, 18, c, "start", True) + texte(154, y + 19, quoi, 16, DOUX, "start")
                    + anime("opacity", [(0, .3), (t, .3), (t + .4, 1), (dur - .4, 1), (dur, .3)], dur))
    return svg(306, "Frise de l’entropie : Carnot 1824, Clausius 1865, Boltzmann et Gibbs, Nernst 1906, Shannon 1948", s), 11


# ------------------------------------------------------------------ 9. La machine inutile
def fig_machine():
    dur = 9
    on, off = 1.6, 5.2
    s = texte(240, 28, "Tu l’allumes…", 18, dedans=visible(0, 2.8, dur, .3)) \
        + texte(240, 28, "… elle s’éteint toute seule !", 18, OR, dedans=visible(3.2, dur - .4, dur, .3))
    # intérieur, bras, puis face avant qui cache le bras rangé
    bras = f'<path d="M250 215V140H168" fill="none" stroke="{OR}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>'
    s += groupe(bras + tourne([(0, 130), (3.0, 130), (off, 0), (5.7, 0), (7.4, 130)], dur, 250, 215))
    s += rect(110, 170, 260, 110, "#5a3a22", "#c79257", 6)
    s += rect(120, 180, 240, 90, "none", "#7d5533", 4)
    # couvercle : charnière à droite
    s += groupe(rect(212, 162, 152, 9, "#c79257", "none", 3)
                + tourne([(0, 0), (2.5, 0), (3.1, 100), (7.3, 100), (7.9, 0)], dur, 362, 168))
    # interrupteur
    s += groupe(ligne(172, 168, 172, 136, TXT, 8) + tourne([(0, -28), (on, -28), (on + .15, 28), (off - .25, 28), (off, -28)], dur, 172, 168))
    s += rect(152, 162, 40, 10, DOUX, "none", 3)
    # voyant
    s += cercle(240, 225, 11, "#3b2412", 'stroke="#c79257" stroke-width="2"',
                anime("fill", [(0, "#3b2412"), (on + .15, VERT), (off, "#3b2412")], dur, True))
    s += texte(240, 258, "marche", 16, "#e9cfa9")
    # le doigt du visiteur
    doigt = f'<path d="M0 0C-14-6-40-6-60-6V14H-22C-14 14-6 8 0 0Z" fill="#f0c8a0"/>'
    s += groupe(doigt + f'<animateMotion dur="{dur}s" repeatCount="indefinite" calcMode="linear" keyPoints="0;0;.75;1;0;0" keyTimes="0;{n(.6/dur)};{n(on/dur)};{n((on+.15)/dur)};{n(2.6/dur)};1" path="M50 140H182"/>'
                + anime("opacity", [(0, 0), (.5, 1), (2.2, 1), (2.6, 0)], dur))
    return svg(294, "La machine inutile de Shannon : on bascule l’interrupteur, un bras sort de la boîte, l’éteint et rentre", s), 5.4


# ------------------------------------------------------------------ 10. IA : prédire le mot suivant
def fig_mots():
    dur, d0, dp = 16, 2.5, 1.6
    mots = ["canapé", "lit", "nuage", "tracteur"]
    etapes = [(.25, .25, .25, .25), (.37, .28, .2, .15), (.5, .29, .13, .08), (.61, .28, .07, .04), (.7, .25, .04, .01)]
    temps = [d0 + k * dp for k in range(5)]
    fin = temps[-1]
    s = texte(240, 28, "« Le chat dort sur le … »", 20, TXT, gras=True)
    s += texte(240, 54, "Avant l’entraînement : l’IA hésite", 16, DOUX, dedans=visible(0, d0, dur, .3))
    s += texte(240, 54, "L’IA s’entraîne sur des textes…", 16, DOUX, dedans=visible(d0 + .3, fin, dur, .3))
    s += texte(240, 54, "Après : elle parie sur le bon mot", 16, VERT, dedans=visible(fin + .3, dur - .5, dur, .3))

    def barre(y, h, vals, ech, c):
        w = [(t, v * ech) for t, v in zip(temps, vals)]
        return rect(130, y, w[-1][1], h, c, "none", 4, "", anime("width", w + [(dur - .5, w[-1][1]), (dur, w[0][1])], dur))

    def valeurs(x, y, labels, c):
        t = ""
        for k, lab in enumerate(labels):
            z = temps[k + 1] if k < 4 else dur
            cle = [(0, 1), (z, 0)] if k == 0 else ([(0, 0), (temps[k], 1), (z, 0)] if k < 4 else [(0, 0), (temps[k], 1)])
            t += texte(x, y, lab, 16, c, "end", True, 'opacity="0"' if k < 4 else "", anime("opacity", cle, dur, True))
        return t

    for i, m in enumerate(mots):
        y, c = 72 + i * 34, VERT if i == 0 else "#6f8fc9"
        s += texte(118, y + 18, m, 17, c if i == 0 else TXT, "end", i == 0)
        s += rect(130, y, 260, 24, FOND, BORD, 4) + barre(y, 24, [e[i] for e in etapes], 260, c)
        s += valeurs(460, y + 18, [f"{round(e[i] * 100)} %" for e in etapes], TXT)
    s += ligne(20, 218, 460, 218, BORD, 1)
    croisee = [-math.log2(e[0]) for e in etapes]
    entropie = [-sum(q * math.log2(q) for q in e) for e in etapes]
    for y, nom, v, c in ((230, "Hésitation", entropie, OR), (264, "Erreur", croisee, CHAUD)):
        s += texte(118, y + 17, nom, 17, c, "end", True)
        s += rect(130, y, 230, 22, FOND, BORD, 4) + barre(y, 22, v, 115, c)
        s += valeurs(460, y + 17, [f"{x:.1f} bit{'s' if x >= 1.95 else ''}".replace(".", ",") for x in v], c)
    s += texte(240, 312, "Hésitation = entropie. Erreur = entropie croisée.", 16, DOUX)
    return svg(326, "Une intelligence artificielle apprend à prédire le mot qui suit « Le chat dort sur le » ; son entropie et son entropie croisée baissent", s), 11


# ------------------------------------------------------------------ 11. IA : la bonne question
def fig_question():
    dur, t0 = 12, 3.0
    s = texte(240, 26, "Oiseau ou chat ? L’IA choisit une question", 17)
    s += rect(130, 40, 220, 82)
    s += ligne(200, 122, 120, 196, BORD, 3) + ligne(280, 122, 360, 196, BORD, 3)
    s += rect(20, 196, 200, 62) + rect(260, 196, 200, 62)
    s += rect(140, 138, 200, 34, "#12305c", OR, 17) + texte(240, 161, "A-t-il des plumes ?", 17, OR, gras=True)
    s += texte(100, 180, "oui", 16, DOUX) + texte(380, 180, "non", 16, DOUX)
    ordre = [0, 1, 1, 0, 1, 0, 0, 1]
    rang = [0, 0]
    for i, c in enumerate(ordre):
        x, y = 165 + (i % 4) * 50, 62 + (i // 4) * 38
        k = rang[c]
        rang[c] += 1
        a, b, t = (200 if c == 0 else 280), (50 if c == 0 else 290) + k * 47, t0 + i * .45
        coul = FROID if c == 0 else CHAUD
        mvt = lambda attr, v0, v1, v2: anime(attr, [(t, v0), (t + .5, v1), (t + 1.1, v2), (dur - .5, v2), (dur, v0)], dur)
        ax, ay = mvt("x", x, a, b), mvt("y", y, 122, 227)
        s += cercle(b, 227, 15, coul, "", ax.replace('"x"', '"cx"') + ay.replace('"y"', '"cy"'))
        s += texte(b, 227, "O" if c == 0 else "C", 16, SOMBRE, gras=True, extra='dy="6"', dedans=ax + ay)
    f = t0 + 7 * .45 + 1.1
    s += texte(20, 290, "Entropie", 17, OR, "start", True) + rect(105, 276, 270, 16, FOND, BORD, 8)
    s += rect(105, 276, 0, 16, OR, "none", 8, "", anime("width", [(0, 270), (t0, 270), (f, 0), (dur - .5, 0), (dur, 270)], dur))
    s += texte(460, 290, "1 bit", 16, OR, "end", True, dedans=visible(0, t0, dur, .3))
    s += texte(460, 290, "0 bit", 16, VERT, "end", True, dedans=visible(f, dur - .5, dur, .3))
    s += texte(240, 322, "O = oiseau, C = chat. La bonne question trie tout.", 16, DOUX)
    return svg(336, "Huit animaux mélangés sont triés par une seule question ; l’entropie passe de un bit à zéro", s), 9


FIGS = dict(gaz=fig_gaz, microetats=fig_microetats, moteur=fig_moteur, pieces=fig_pieces, blocs=fig_blocs,
            ammoniac=fig_ammoniac, ordre=fig_ordre, frise=fig_frise, machine=fig_machine,
            mots=fig_mots, question=fig_question)

if __name__ == "__main__":
    html = PAGE.read_text(encoding="utf-8")
    for nom, f in FIGS.items():
        dessin, fige = f()
        dessin = dessin.replace("<svg ", f'<svg data-fige="{fige}" ', 1).replace(" >", ">")
        motif = re.compile(rf"(<!-- fig:{nom} -->).*?(<!-- /fig:{nom} -->)", re.S)
        html, k = motif.subn(lambda m: m[1] + dessin + m[2], html)
        assert k == 1, f"repère fig:{nom} absent ou en double"
        print(f"{nom:12} {len(dessin) / 1024:5.1f} Ko")
    PAGE.write_text(html, encoding="utf-8")
