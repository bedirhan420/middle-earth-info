"""Halkadaki Tengwar yazısını SVG path olarak üretir (font gömmeden).
Metin (özgün, Kara Lisan sözcükleriyle): "ash nazg búbhosh burzum-ishi agh lugbúrz ghâsh-ishi"
= "karanlıkta tek büyük yüzük, ateşte Lugbúrz (Kara Kule)".
Tengwar Annatar (Johan Winge) glif biçimleri; kriskowal/tengwar ile genel kullanım kipinde çevrildi."""
import json, math, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

font_path, keys = sys.argv[1], sys.argv[2]
f = TTFont(font_path); gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f['head'].unitsPerEm
seq = []
x = 0
sep = ' '
for ch in keys + sep*3:
    g = cmap.get(ord(ch))
    if g is None: print('eksik', repr(ch), file=sys.stderr); continue
    seq.append((g, x)); x += gs[g].width
total = x
R = 120.0           # halkanın orta çizgisi
C = 2*math.pi*R
s = C/total         # bütün çevreyi dolduracak ölçek
# dikey konum: glif y-kutusunu bant ortasına hizala
bp = BoundsPen(gs)
for g,_ in seq: gs[g].draw(bp)
ymin, ymax = bp.bounds[1], bp.bounds[3]
mid = (ymin+ymax)/2
print('ölçek', s, 'yükseklik', (ymax-ymin)*s, file=sys.stderr)
paths = []
for g, gx in seq:
    if not gs[g].width and g == 'space': continue
    pen = SVGPathPen(gs)
    # glif koordinatı (u,v) -> açı = u*s/R, yarıçap = R + (v-mid)*s
    # düz bir yay yaklaşımı: her glifi kendi merkez açısında döndür
    cx = gx + gs[g].width/2
    a = cx*s/R
    ca, sa = math.cos(a), math.sin(a)
    # yerel: x' = (u-cx)*s, y' = -(v-mid)*s - R  (yukarı = dışa)
    # sonra (x',y') a açısı kadar döndür, merkez (200,200)
    m = [s*ca, s*sa, s*sa, -s*ca]
    # x = ca*x' - sa*y' ; y = sa*x' + ca*y'
    # x' = s*u - s*cx ; y' = -s*v + s*mid - R
    lc = gs[g].width/2  # glif yerel koordinatlarda 0..genişlik
    tx = 200 + R*sa - ca*s*lc - sa*s*mid
    ty = 200 - R*ca - sa*s*lc + ca*s*mid
    tp = TransformPen(pen, (s*ca, s*sa, s*sa, -s*ca, tx, ty))
    gs[g].draw(tp)
    d = pen.getCommands()
    if d: paths.append(d)
d = ' '.join(paths)
# sayıları kısalt
import re
d = re.sub(r'-?\d+\.\d+', lambda m: f"{float(m.group()):.1f}".rstrip('0').rstrip('.'), d)
open('ring-tengwar.js','w').write('window.RING_TENGWAR=' + json.dumps(d) + ';\n')
print(len(d), file=sys.stderr)
