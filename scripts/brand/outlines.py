"""
Gera os contornos da marca R0 Soft a partir da Geist Mono (licença OFL), a fonte de código do site.

  python scripts/brand/outlines.py <Geist Mono variável, .woff2 ou .ttf>

A fonte vem do `next/font` no build (`.next/static/media`, o arquivo "Geist Mono" com latim) ou do pacote da Vercel.
Precisa de `fonttools`, `brotli` (para .woff2) e `skia-pathops`. Grava, a partir da raiz do projeto:

- `components/ui/r0-brand/r0-brand.paths.ts`: "r0/soft" (a marca escrita) e "r0_" (o símbolo);
- `public/brand/r0-mark.svg`: o 0 sozinho, a máscara do metal (Metallic Paint);
- `app/icon.svg`: o favicon, "r0_" num quadrado grafite.

Não edite os números à mão: mude aqui (peso, cores, folgas) e gere de novo.
"""
import math, sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import pathops

WEIGHT = 600
COLORS = {'background': '#0e0f11', 'foreground': '#f2f2ee', 'primary': '#c8f135'}

font = instancer.instantiateVariableFont(TTFont(sys.argv[1]), {'wght': WEIGHT})
CAP = font['OS/2'].sCapHeight
glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
num = lambda v: ('%.1f' % v).rstrip('0').rstrip('.')


def contours(char, x):
    """Os contornos de um caractere, já na posição x e com o eixo y do SVG (linha de base em y = CAP)."""
    rec = RecordingPen()
    glyphs[cmap[ord(char)]].draw(TransformPen(rec, (1, 0, 0, -1, x, CAP)))
    out, cur = [], []
    for op, args in rec.value:
        cur.append((op, args))
        if op in ('closePath', 'endPath'):
            out.append(cur)
            cur = []
    return out


def signed_area(contour):
    pts = [p for _, args in contour for p in args]
    return sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in zip(pts, pts[1:] + pts[:1])) / 2


def to_path(contour_list):
    path = pathops.Path()
    pen = path.getPen()
    for contour in contour_list:
        for op, args in contour:
            getattr(pen, op)(*args)
    return pathops.simplify(path)


def plain_zero(x):
    """O zero da Geist Mono vem cortado; sem a barra (o contorno que gira como o anel de fora), fica um 0 limpo."""
    cs = contours('0', x)
    outer = max(cs, key=lambda c: abs(signed_area(c)))
    return to_path([outer] + [c for c in cs if c is not outer and (signed_area(c) > 0) != (signed_area(outer) > 0)])


def text(chars, x):
    paths, advance = [], glyphs[cmap[ord('0')]].width
    for i, char in enumerate(chars):
        paths.append(plain_zero(x + i * advance) if char == '0' else to_path(contours(char, x + i * advance)))
    return paths


def union(paths):
    acc = pathops.Path()
    for p in paths:
        acc = pathops.op(acc, p, pathops.PathOp.UNION)
    return acc


def d(path):
    pen = SVGPathPen(None, ntos=num)
    path.draw(pen)
    return pen.getCommands()


def view_box(paths, pad=0):
    bs = [p.bounds for p in paths]
    x0, y0 = min(b[0] for b in bs) - pad, min(b[1] for b in bs) - pad
    x1, y1 = max(b[2] for b in bs) + pad, max(b[3] for b in bs) + pad
    return (x0, y0, x1 - x0, y1 - y0)


vb = lambda b: ' '.join(num(v) for v in b)
ADV = glyphs[cmap[ord('0')]].width

# r0/soft
r, zero, slash_glyph, s, o, f, t = text('r0/soft', 0)
soft = union([s, o, f, t])

# A barra como linha (para desenhar com `strokeDashoffset`): o eixo do paralelogramo, na grossura dele, um pouco
# mais comprida e recortada pela faixa de cima e de baixo, que devolve as pontas retas da fonte.
(_, (p0,)), (_, (p1,)), (_, (p2,)), (_, (p3,)) = contours('/', 2 * ADV)[0][:4]
pts = [p0, p1, p2, p3]
bottom = sorted(pts, key=lambda p: -p[1])[:2]
top = sorted(pts, key=lambda p: p[1])[:2]
bx, by = sum(p[0] for p in bottom) / 2, bottom[0][1]
tx, ty = sum(p[0] for p in top) / 2, top[0][1]
length = math.hypot(tx - bx, ty - by)
ux, uy = (tx - bx) / length, (ty - by) / length
sin, cos = abs(uy), abs(ux)
width = abs(bottom[0][0] - bottom[1][0]) * sin
extend = (width / 2) * cos / sin + 2
x1, y1, x2, y2 = bx - ux * extend, by - uy * extend, tx + ux * extend, ty + uy * extend
clip = (min(p[0] for p in pts) - width, ty, max(p[0] for p in pts) - min(p[0] for p in pts) + 2 * width, by - ty)

# r0_
sr, szero, cursor = text('r0_', 0)

full = view_box([r, zero, slash_glyph, soft])
symbol = view_box([sr, szero, cursor])
mark = view_box([zero], 64)

ts = f"""/**
 * Os contornos da marca R0 Soft, tirados da Geist Mono (a fonte de código do site, licença OFL) em peso {WEIGHT}, com o
 * espaçamento da própria fonte: "r0/soft", a marca escrita, e "r0_", o símbolo (favicon, ícones, abertura). O zero
 * é o da fonte sem a barra de dentro, um 0 limpo. Em unidades da fonte (1000 por eme, maiúsculas com {CAP} de altura e
 * a linha de base em y = {CAP}). Desenho fixo, que não depende da fonte carregar.
 *
 * Gerado por `scripts/brand/outlines.py`: não edite à mão.
 */
export const R0_BRAND = {{
  /** "r0/soft" inteiro, justo nas bordas dos contornos. */
  viewBox: '{vb(full)}',
  r: '{d(r)}',
  zero: '{d(zero)}',
  /** A barra como desenho fechado, igual à da fonte: para o contorno do rodapé, os ícones e a prévia de link. */
  slashGlyph: '{d(slash_glyph)}',
  /**
   * A mesma barra como linha, para desenhar com `strokeDashoffset`: o eixo, a grossura e a faixa (`clip`) que recorta
   * as pontas retas.
   */
  slash: {{
    x1: {num(x1)},
    y1: {num(y1)},
    x2: {num(x2)},
    y2: {num(y2)},
    width: {num(width)},
    clip: {{ x: {num(clip[0])}, y: {num(clip[1])}, width: {num(clip[2])}, height: {num(clip[3])} }},
  }},
  soft: '{d(soft)}',
  /** "r0_": o símbolo, com o cursor no lugar do resto do nome. */
  symbol: {{
    viewBox: '{vb(symbol)}',
    r0: '{d(union([sr, szero]))}',
    cursor: '{d(cursor)}',
  }},
}} as const
"""
open('components/ui/r0-brand/r0-brand.paths.ts', 'w', encoding='utf-8', newline='\n').write(ts)

open('public/brand/r0-mark.svg', 'w', encoding='utf-8', newline='\n').write(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb(mark)}" width="{round(mark[2] * 1.2)}" '
    f'height="{round(mark[3] * 1.2)}">\n'
    '  <!-- O 0 da R0 Soft (o mesmo de "r0/soft", components/ui/r0-brand), só a forma: a máscara do metal. -->\n'
    f'  <path d="{d(zero)}"/>\n</svg>\n')

# favicon: "r0_" no meio de um quadrado de 32, com 5 de folga dos lados
scale = (32 - 2 * 5) / symbol[2]
ox, oy = 16 - (symbol[0] + symbol[2] / 2) * scale, 16 - (symbol[1] + symbol[3] / 2) * scale
matrix = f'matrix({scale:.5f} 0 0 {scale:.5f} {ox:.3f} {oy:.3f})'
open('app/icon.svg', 'w', encoding='utf-8', newline='\n').write(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">\n'
    f'  <rect width="32" height="32" rx="9" fill="{COLORS["background"]}"/>\n'
    f'  <path transform="{matrix}" fill="{COLORS["foreground"]}" d="{d(union([sr, szero]))}"/>\n'
    f'  <path transform="{matrix}" fill="{COLORS["primary"]}" d="{d(cursor)}"/>\n</svg>\n')

print('wordmark', vb(full), '| symbol', vb(symbol), '| mark', vb(mark), '| slash width', num(width))
