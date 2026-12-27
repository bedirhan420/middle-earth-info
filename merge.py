import re,json,unicodedata,collections
h=open('arda-source.html').read()
# ---- CSS ----
styles=re.findall(r'<style>(.*?)</style>',h,re.S)
SHARED={'--bg','--ink','--mut','--card','--line','--gold'}
DROP={'*','body','h1,h2,h3','button,select,input',':focus-visible','.scroll','pre,.scroll','header','header h1','header h1 span','header p','nav','nav button','nav button[aria-selected=true]'}
def split_rules(css):
    i=0;out=[]
    while i<len(css):
        j=css.find('{',i)
        if j<0: break
        sel=css[i:j].strip(); depth=1;k=j+1
        while depth:
            if css[k]=='{':depth+=1
            elif css[k]=='}':depth-=1
            k+=1
        out.append((sel,css[j+1:k-1])); i=k
    return out
def scope(css):
    res=[]
    for sel,body in split_rules(css):
        if sel.startswith('@media'):
            if 'prefers-reduced-motion' in sel: continue
            res.append(sel+'{'+scope(body)+'}')
        elif sel.startswith('@keyframes'): res.append(sel+'{'+body+'}')
        elif sel==':root':
            decl=[d for d in body.split(';') if d.strip() and d.split(':')[0].strip() not in SHARED and 'color-scheme' not in d]
            res.append('#arda{'+';'.join(decl)+'}')
        elif sel.startswith(':root['): continue
        elif sel in DROP: continue
        else: res.append(','.join('#arda '+s.strip() for s in sel.split(','))+'{'+body+'}')
    return '\n'.join(res)
css='\n'.join(scope(s) for s in styles)
css=css.replace('height:calc(100vh - 150px)','height:calc(100vh - 140px)')
open('arda.css','w').write(css)
# ---- gövde ----
body=h.split('</header>')[1].split('<script src=')[0].strip()
body=body.replace('class="tab on"','class="tab"')
body=re.sub(r'<style>.*?</style>\s*','',body,flags=re.S)
open('arda-body.html','w').write(body)
# ---- JS ----
js=re.findall(r'<script>\n(\{.*?\n\})\n</script>',h,re.S)[0]
old_tab=js[js.index('function tab(name)'):js.index('// ---- legend & controls ----')]
new_tab='''const ROUTE={agac:"soy-agaci",harita:"harita",listeler:"hukumdarlar"};
function startTree(){const r=svg.getBoundingClientRect();if(!r.width||!T.lay)return;const n=T.lay.g.node("luthien");T.done=true;if(n&&T.view=="ilk"){T.k=.7;T.x=r.width/2-n.x*T.k;T.y=r.height/2-n.y*T.k;apply()}else fitTree()}
function showTab(name){document.querySelectorAll("#arda .tab").forEach(t=>t.classList.toggle("on",t.id==name));if(name=="harita")tlInit();if(name=="agac"&&!T.done)startTree()}
function tab(name){if(window.ME_SHOW_ARDA)window.ME_SHOW_ARDA(ROUTE[name]);showTab(name);if(location.hash!="#/"+ROUTE[name])history.pushState(null,"","#/"+ROUTE[name])}
'''
js=js.replace(old_tab,new_tab)
old_start=js[js.index('// ---- start ----'):]
js=js.replace(old_start,'''// ---- start ----
if(typeof dagre=="undefined"){$("#info").innerHTML="<p>Ağaç kitaplığı yüklenemedi; sayfayı yenileyin.</p>"}
else{renderTree("ilk");showIntro()}
window.ARDA={show:showTab,select:id=>{if(P[id])select(id,true)},has:id=>!!P[id]};
}''')
# ansiklopedi bağlantısı bilgi paneline
a='''  ${p.note?`<p>${esc(p.note)}</p>`:""}'''
assert a in js
js=js.replace(a,a+'''
  ${(window.ARDA2ME||{})[id]?`<p><a class="enc" href="#/characters/${(window.ARDA2ME||{})[id]}">Ansiklopedi maddesini aç →</a></p>`:""}''')
open('arda.js','w').write(js)
# ---- eşleştirme ----
people=[l.split('|') for l in h.split('const PEOPLE=`')[1].split('`;')[0].split('\n')]
C=json.load(open('data/characters.json'))
def norm(s):
    s=unicodedata.normalize('NFD',s); s=''.join(c for c in s if unicodedata.category(c)!='Mn').lower()
    s=re.sub(r'^(king|queen|lord|lady|the)\s+','',s); return re.sub(r'\s+',' ',s).strip()
byname=collections.defaultdict(list); byalt=collections.defaultdict(list)
for c in C:
    byname[norm(c['name'])].append(c)
    for o in re.split(r',|;| or ',c.get('other_names','')):
        o=re.sub(r'["“”()]','',o).strip()
        if 2<len(o)<40: byalt[norm(o)].append(c)
RACE={'E':['Elves'],'P':['Half-elven','Elves'],'A':['Men','Half-elven'],'D':['Dwarves'],'V':['Valar'],'M':['Maiar','Balrogs']}
ERA={'AY':'YT','BÇ':'FA','İÇ':'SA','ÜÇ':'TA','DÇ':'FO'}
def yr(s,tr=True):
    if not s: return None
    m=re.search(r'(AY|BÇ|İÇ|ÜÇ|DÇ) ~?(\d+)',s) if tr else re.search(r'\b(YT|FA|SA|TA|FO)\s*(\d+)',s)
    if not m: return None
    return (ERA[m.group(1)] if tr else m.group(1), int(m.group(2)))
namecount=collections.Counter(norm(p[1]) for p in people)
match={}
for p in people:
    pid,n,aka,r,b=p[0],p[1],p[2],p[3],p[5]
    if r not in RACE or '(' in n: continue
    cands=[c for c in byname.get(norm(n),[]) if c['race'] in RACE[r]]
    via='name'
    if not cands:
        alts=[c for k in [n]+[x.strip() for x in aka.split(',') if x.strip()] for c in byalt.get(norm(k),[])+byname.get(norm(k),[]) if c['race'] in RACE[r]]
        alts=list({c['lotr_page_id']:c for c in alts}.values())
        if len(alts)==1: cands=alts; via='alt'
    if len(cands)!=1: continue
    c=cands[0]
    ya,yc=yr(b),yr(c.get('birth',''),False)
    if ya and yc and (ya[0]!=yc[0] or abs(ya[1]-yc[1])>60): continue
    if namecount[norm(n)]>1 and not (ya and yc): continue
    match[pid]=(c['lotr_page_id'],via)
# bir maddeye birden çok kişi eşleşirse yalnız tam ad eşleşmesi kalsın
rev=collections.defaultdict(list)
for pid,(cid,via) in match.items(): rev[cid].append((pid,via))
final={}
for cid,lst in rev.items():
    keep=[x for x in lst if x[1]=='name'] if len(lst)>1 else lst
    if len(keep)==1: final[keep[0][0]]=cid
json.dump(final,open('arda-links.json','w'))
print(len(final),'eşleşme')
print({k:v for k,v in final.items() if k in('curufin','finrod','aegnor','turambar','anardil','gloind','oind','gloin','boromirb','boromirs','morwen','morwenl','amrod','amras','olorin','mairon','aragorn2','elwe','theoden','eowyn')})
