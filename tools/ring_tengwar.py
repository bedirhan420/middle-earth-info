"""Halkadaki Tengwar yazısını SVG path olarak üretir (font gömmeden).
Metin (özgün, Kara Lisan sözcükleriyle): "ash nazg búbhosh burzum-ishi agh lugbúrz ghâsh-ishi"
= "karanlıkta tek büyük yüzük, ateşte Lugbúrz (Kara Kule)".
Tengwar Annatar (Johan Winge) glif biçimleri; kriskowal/tengwar ile genel kullanım kipinde çevrildi."""
import json, math, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

import argparse, os, subprocess, shutil
ap = argparse.ArgumentParser(description="Yüzük halkası için Tengwar yazısını SVG çizgilerine çevirir.")
ap.add_argument("font", help="tengwar-annatar.ttf yolu")
g = ap.add_mutually_exclusive_group(required=True)
g.add_argument("--latin", help="Latin harfli metin; kriskowal/tengwar ile otomatik çevrilir")
g.add_argument("--latin-file", help="Latin harfli metnin bulunduğu dosya")
g.add_argument("--keys-file", help="Hazır Tengwar Annatar tuş dizisinin bulunduğu dosya")
ap.add_argument("--max-height", type=float, default=40, help="Harflerin en fazla yüksekliği, uzun harfler dahil (halka bandı 34)")
args = ap.parse_args()
font_path = args.font
if args.keys_file:
    keys = open(args.keys_file, encoding="utf-8").read().strip()
else:
    latin = args.latin if args.latin else open(args.latin_file, encoding="utf-8").read().strip()
    gu = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(font_path))), "general-use.js")
    js = "const gu=require(process.argv[1]);process.stdout.write(gu.transcribe(process.argv[2],{plain:true}))"
    keys = subprocess.run(["node", "-e", js, gu, latin], capture_output=True, text=True, check=True).stdout.strip()
print("tuş dizisi:", keys, file=sys.stderr)
f = TTFont(font_path); gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f['head'].unitsPerEm
unit = []
for ch in keys + "  ·  ":
    gname = cmap.get(ord(ch))
    if gname is None: print('eksik karakter, atlandı:', repr(ch), file=sys.stderr); continue
    unit.append(gname)
bp = BoundsPen(gs)
for gname in set(unit): gs[gname].draw(bp)
ymin, ymax = bp.bounds[1], bp.bounds[3]
R = 120.0
w1 = sum(gs[n].width for n in unit)
# kısa metin dev görünmesin: harf yüksekliği sınırı aşılıyorsa metni tekrarla
reps = max(1, math.ceil((2*math.pi*R/w1) * (ymax-ymin) / args.max_height))
print('tekrar sayısı', reps, file=sys.stderr)
seq = []; x = 0
for _ in range(reps):
    for gname in unit:
        seq.append((gname, x)); x += gs[gname].width
total = x
R = 120.0           # halkanın orta çizgisi
C = 2*math.pi*R
s = C/total         # bütün çevreyi dolduracak ölçek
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
# bandın içine sığdır: yarıçap yönünde basıklaştır (band 40 birim, kenarlardan pay bırak)
v=list(map(float,re.findall(r'-?\d+(?:\.\d+)?',d)))
rs=sorted(math.hypot(v[i]-200,v[i+1]-200)-R for i in range(0,len(v),2)); k=len(rs)
fit=min(1,17.0/max(-rs[k//500],rs[-k//500],1e-9))
out=[]
for i in range(0,len(v),2):
    px,py=v[i]-200,v[i+1]-200; r=math.hypot(px,py) or 1; r2=R+(r-R)*fit
    out+=[200+px*r2/r,200+py*r2/r]
it=iter(out)
d=re.sub(r'-?\d+(?:\.\d+)?',lambda m: f"{next(it):.1f}".rstrip('0').rstrip('.'),d)
print('basıklık',round(fit,2),file=sys.stderr)
open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'ring-tengwar.js'),'w').write('window.RING_TENGWAR=' + json.dumps(d) + ';\n')
print(len(d), file=sys.stderr)
