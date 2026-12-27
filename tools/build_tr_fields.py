import json,sys,glob,re
sys.path.insert(0,'tools')
from fieldrules import rule
TRF={'characters':['birth','death','eyes','hair_color','height','rule','titles','weapon','gender'],
 'races':['distinctions','hair_color','height','languages','lifespan','origins','skin_color'],
 'battles':['date','outcome'],
 'locations':['description','founded_or_built','governance','lifespan','position','type'],
 'cultures':['distinctions','hair_color','height','languages','lifespan','origins','skin_color'],
 'artefacts':['appearance','usage']}
man={}
for f in sorted(glob.glob('tools/tr_fields_*.json')): man.update(json.load(open(f)))
out={};miss=[];same=[]
for k,fs in TRF.items():
    for x in json.load(open(f'data/{k}.json')):
        for f in fs:
            v=x.get(f)
            if not v: continue
            if v in man: out[v]=man[v]
            else:
                t=rule(v); out[v]=t
                if t==v and re.search(r'[a-z]{3,}',v): same.append((f,v))
json.dump({'fields':TRF,'map':out},open('data/tr/fields.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(out),'değer;', 'değişmeden kalan:',len(same))
for s in same[:80]: print(s)
