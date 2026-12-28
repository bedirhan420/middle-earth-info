import json,os
os.makedirs('dist',exist_ok=True)
D={k:json.load(open(f'data/{k}.json')) for k in ['characters','races','battles','locations','cultures','artefacts','quotes','recipes']}
f=json.load(open('data/tr/fields.json'))
TRT={}
for k in ['characters','races','battles','locations','cultures','artefacts']:
    p=f'data/tr/text/{k}.json'
    TRT[k]=json.load(open(p)) if os.path.exists(p) else {}
D['tr']={'fields':f['fields'],'map':f['map'],'quotes':json.load(open('data/tr/quotes.json')),'text':TRT,'names':json.load(open('data/tr/names.json'))}
html=open('index.html').read()
safe=lambda s:s.replace('</script','<\\/script')
data=json.dumps(D,ensure_ascii=False,separators=(',',':')).replace('</','<\\/').replace('<!--','<\\!--')
import base64
for f,m in [('favicon.svg','image/svg+xml'),('favicon-32.png','image/png'),('apple-touch-icon.png','image/png')]:
    html=html.replace(f'href="{f}"',f'href="data:{m};base64,'+base64.b64encode(open(f,'rb').read()).decode()+'"')
html=html.replace('<link rel="stylesheet" href="style.css">',f'<style>\n{open("style.css").read()}\n</style>')
html=html.replace('<link rel="stylesheet" href="arda.css">',f'<style>\n{open("arda.css").read()}\n</style>')
for f in ['vendor-dagre.min.js','arda-links.js','arda.js','ring-tengwar.js']:
    html=html.replace(f'<script src="{f}"></script>',f'<script>\n{safe(open(f).read())}\n</script>')
html=html.replace('<script src="app.js"></script>',f'<script>window.ME_DATA={data};</script>\n<script>\n{safe(open("app.js").read())}\n</script>')
assert 'src="' not in html.split('<body>')[1].replace('src="https','') , 'kalan harici script'
open('dist/orta-dunya.html','w').write(html)
print(len(html))
