# Confere as faixas de versão em "depends" de cada fabric.mod.json (inclui jars embutidos).
import zipfile,json,sys,os,io,re
d=sys.argv[1]; prov={'minecraft':['1.21.1'],'fabricloader':['0.20.1'],'java':['21']}; mods=[]
def load(zf,name):
    try: raw=zf.read('fabric.mod.json').decode('utf-8','ignore')
    except KeyError: return
    try: j=json.loads(raw,strict=False)
    except Exception: j=json.loads(re.sub(r'//.*','',raw),strict=False)
    v=str(j.get('version','0'))
    for i in [j['id']]+list(j.get('provides',[])): prov.setdefault(i,[]).append(v)
    mods.append((name,j))
    for jj in j.get('jars',[]):
        try: load(zipfile.ZipFile(io.BytesIO(zf.read(jj['file']))),name+'>'+jj['file'].split('/')[-1])
        except Exception: pass
for f in sorted(os.listdir(d)):
    if f.endswith('.jar'): load(zipfile.ZipFile(os.path.join(d,f)),f)
def key(v):
    v=v.split('+')[0]; main,_,pre=v.partition('-')
    nums=[int(x) if x.isdigit() else 0 for x in re.split(r'[.]',main) if x!='']
    while len(nums)<4: nums.append(0)
    return (nums[:4], 0 if pre else 1, [int(x) if x.isdigit() else x for x in re.split(r'[.\-]',pre)] if pre else [])
def cmp(a,b):
    ka,kb=key(a),key(b)
    if ka[0]!=kb[0]: return -1 if ka[0]<kb[0] else 1
    if ka[1]!=kb[1]: return -1 if ka[1]<kb[1] else 1
    try: return (ka[2]>kb[2])-(ka[2]<kb[2])
    except TypeError: return 0
def ok1(v,r):
    r=r.strip()
    if r in('*',''): return True
    for part in r.split():
        m=re.match(r'^(>=|<=|>|<|=|~|\^)?(.+)$',part); op,t=m.group(1) or '=',m.group(2)
        if t.endswith('.x') or t.endswith('.*'): t=t[:-2]; op='~' if op=='=' else op
        c=cmp(v,t)
        if op=='>=' and c<0: return False
        if op=='>' and c<=0: return False
        if op=='<=' and c>0: return False
        if op=='<' and c>=0: return False
        if op=='=' and c!=0 and not v.startswith(t): return False
        if op in('~','^'):
            if c<0: return False
            tn=key(t)[0]; vn=key(v)[0]; depth=2 if op=='~' else 1
            if op=='~' and t.count('.')==0: depth=1
            if vn[:max(1,min(depth,t.count('.')+1 if op=='~' else 1))]!=tn[:max(1,min(depth,t.count('.')+1 if op=='~' else 1))]: return False
    return True
bad=0
for name,j in mods:
    for dep,r in (j.get('depends') or {}).items():
        if dep in('fabric','fabric-api-base') and dep not in prov: continue
        rs=r if isinstance(r,list) else [r]
        vs=prov.get(dep)
        if not vs: print('FALTA',name,'->',dep,r); bad+=1; continue
        if not any(ok1(v,x) for v in vs for x in rs):
            print('VERSAO',name,'->',dep,r,'tem',vs); bad+=1
    for dep,r in (j.get('breaks') or {}).items():
        rs=r if isinstance(r,list) else [r]
        for v in prov.get(dep,[]):
            if any(ok1(v,x) for x in rs): print('QUEBRA',name,'quebra',dep,r,'tem',v); bad+=1
print('problemas:',bad)
