# Ürün görsellerini kart (480) ve detay (1000) boyutunda üretir: assets/img/urun/<ürün>-<n>-<genişlik>.webp
# Kullanım: python3 _src/images.py   (ölçüler _src/content/images.json içine yazılır)
import json, os, subprocess
from PIL import Image
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
P = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify({...require('./_src/content/tr/products-a.js'),...require('./_src/content/tr/products-b.js')}))"]))
os.makedirs('assets/img/urun', exist_ok=True)
out = {}
for k, p in P.items():
    out[k] = []
    for n, src in enumerate(p['imgs'], 1):
        im = Image.open('assets/img/' + src).convert('RGBA'); bg = Image.new('RGBA', im.size, '#ffffff'); bg.alpha_composite(im); im = bg.convert('RGB')
        rec = {}
        for w in (480, 1000):
            w2 = min(w, im.width); h2 = round(im.height * w2 / im.width); f = f'assets/img/urun/{k}-{n}-{w}.webp'
            im.resize((w2, h2), Image.LANCZOS).save(f, quality=74, method=6); rec[str(w)] = [w2, h2]
        out[k].append(rec)
json.dump(out, open('_src/content/images.json', 'w'))
print(sum(map(len, out.values())), 'görsel')
