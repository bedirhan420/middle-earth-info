import json,os
os.makedirs('dist',exist_ok=True)
D={k:json.load(open(f'data/{k}.json')) for k in ['characters','races','battles','locations','cultures','artefacts','quotes']}
html=open('index.html').read()
safe=lambda s:s.replace('</script','<\\/script')
data=json.dumps(D,ensure_ascii=False,separators=(',',':')).replace('</','<\\/').replace('<!--','<\\!--')
html=html.replace('<link rel="stylesheet" href="style.css">',f'<style>\n{open("style.css").read()}\n</style>')
html=html.replace('<link rel="stylesheet" href="arda.css">',f'<style>\n{open("arda.css").read()}\n</style>')
for f in ['vendor-dagre.min.js','arda-links.js','arda.js']:
    html=html.replace(f'<script src="{f}"></script>',f'<script>\n{safe(open(f).read())}\n</script>')
html=html.replace('<script src="app.js"></script>',f'<script>window.ME_DATA={data};</script>\n<script>\n{safe(open("app.js").read())}\n</script>')
assert 'src="' not in html.split('<body>')[1].replace('src="https','') , 'kalan harici script'
open('dist/orta-dunya.html','w').write(html)
print(len(html))
