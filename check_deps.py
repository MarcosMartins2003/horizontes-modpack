import zipfile,json,sys,os,io,re
d=sys.argv[1]; provided={'minecraft':'1.21.1','fabricloader':'0.20.1','java':'21','fabric':'x'}; mods=[]
def load(zf,name):
    try: raw=zf.read('fabric.mod.json').decode('utf-8','ignore')
    except KeyError: return
    try: j=json.loads(raw,strict=False)
    except Exception: j=json.loads(re.sub(r'//.*','',raw),strict=False)
    provided[j['id']]=j.get('version','?')
    for p in j.get('provides',[]): provided[p]=j.get('version','?')
    mods.append((name,j))
    for jj in j.get('jars',[]):
        try: load(zipfile.ZipFile(io.BytesIO(zf.read(jj['file']))),name+'>'+jj['file'].split('/')[-1])
        except Exception as e: pass
for f in sorted(os.listdir(d)):
    if f.endswith('.jar'): load(zipfile.ZipFile(os.path.join(d,f)),f)
bad=0
for name,j in mods:
    for dep,ver in (j.get('depends') or {}).items():
        if dep not in provided: print('MISSING',name,'needs',dep,ver); bad+=1
        elif dep=='minecraft':
            vs=ver if isinstance(ver,list) else [ver]
            if not any(('1.21.1' in v) or v in('*','>=1.21','~1.21','1.21.x','>=1.21-','>=1.21.1','~1.21.1') or v.startswith('>=1.21') or v.startswith('>1.20') or v.startswith('>=1.20') or v.startswith('~1.21') for v in vs): print('MC?',name,ver)
    for dep,ver in (j.get('breaks') or {}).items():
        if dep in provided: print('BREAKS',name,'breaks',dep,ver,'present',provided[dep])
print('mods',len(mods),'problems',bad)
