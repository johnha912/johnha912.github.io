# -*- coding: utf-8 -*-
import json, io, re, sys

P='/home/user/johnha912.github.io/site/ai-income-lab/data/claude.json'
D=json.load(io.open(P,encoding='utf-8'))

HOUR=re.compile(r'\$(\d+(?:\.\d+)?)(?=.{0,40}?(?:an hour|a hour|hourly|per hour|/h\b))',re.S)
KEEP=re.compile(r'\b(base|nets|net|clears|realistic|honest)\b',re.I)

def sentences(t):
    return re.split(r'(?<=[.!?])\s+', t)

def band(r):
    if r<0.5: return 5
    if r<1.0: return 6
    if r<1.3: return 8
    if r<2.0: return 10
    if r<3.0: return 12
    if r<4.5: return 14
    return 16

rows=[]
for x in D['ideas']:
    text = x['kill']['en'] + ' ' + x['verdict']['en']
    hits=[]; near=[]
    for s in sentences(text):
        for m in HOUR.finditer(s):
            rec=(float(m.group(1)), s.strip())
            (hits if KEEP.search(s) else near).append(rec)
    if hits or near:
        rows.append({'i':x['i'],'margin':x['parts'][1],'s':x['s'],'hits':hits,'near':near})

# ---- CONTROLS, asserted before anything is reported ----
c69=[r for r in rows if r['i']==69]
assert c69, 'CONTROL FAILED: ordinal 69 produced no candidate'
vals69=[v for v,_ in c69[0]['hits']]
assert 13.0 in vals69, ('CONTROL FAILED: $13 not recovered from ordinal 69', vals69)
assert band(13.0/7.25)==10, 'CONTROL FAILED: band(13/7.25) != 10'
c72=[r for r in rows if r['i']==72]
assert c72, 'CONTROL FAILED: ordinal 72 produced no candidate'
all72=[v for v,_ in c72[0]['hits']+c72[0]['near']]
assert 25.0 in all72, ('NEGATIVE CONTROL FAILED: $25 competitor rate not even seen', all72)
print('CONTROLS FIRED: $13 recovered from ord69, band 10; $25 competitor rate present on ord72 for adjudication')
print('entries yielding at least one candidate: %d of %d'%(len(rows),len(D['ideas'])))
print()
for r in sorted(rows,key=lambda r:r['i']):
    print('--- ord %d | published margin %d | score %s'%(r['i'],r['margin'],r['s']))
    for v,s in r['hits']:
        print('    KEEP  $%-8.2f band %-2d  :: %s'%(v,band(v/7.25),s[:155]))
    for v,s in r['near']:
        print('    near  $%-8.2f           :: %s'%(v,s[:155]))
