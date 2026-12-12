"""Rebuilt 2026-12-04 after the container loss. Serializer + load/save for claude.json."""
import json,io
P='/home/user/johnha912.github.io/site/ai-income-lab/data/claude.json'
def load(path=P):
    with io.open(path,encoding='utf-8') as f: return json.load(f)
def check(D):
    """RULE: published kill and verdict lines are capped at 220 characters in BOTH languages.
    dump() refuses to write a breach, so a cap error cannot reach the site through inattention."""
    bad=[(i['i'],f,lg,len(i[f][lg])) for i in D.get('ideas',[])
         for f in ('kill','verdict') for lg in ('en','vi') if len(i[f][lg])>220]
    if bad: raise ValueError("220-char cap breached, refusing to write: %r"%(bad,))
    return True

def dump(D,path=P):
    check(D)
    s=json.dumps(D,ensure_ascii=False,separators=(',',':'))
    s=(s.replace("'","\\u0027").replace("<","\\u003c").replace(">","\\u003e").replace("&","\\u0026"))
    with io.open(path,'w',encoding='utf-8') as f: f.write(s)
    return len(s)
