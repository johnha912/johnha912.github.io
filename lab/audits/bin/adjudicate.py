# -*- coding: utf-8 -*-
import json, io, re, datetime
P='/home/user/johnha912.github.io/site/ai-income-lab/data/claude.json'
D=json.load(io.open(P,encoding='utf-8'))

def band(r):
    for lim,b in ((0.5,5),(1.0,6),(1.3,8),(2.0,10),(3.0,12),(4.5,14)):
        if r<lim: return b
    return 16

# BASE: single adjudicated base. STRADDLE: range crossing a band. NM: excluded, with reason.
ADJ={
 2:('BASE',3.00,'"the $40 job a newcomer can win nets under $3 an hour"; $40 is a job price'),
 3:('NM',None,'$10.50 is per ORDER not per hour; $7.25 is the minimum-wage threshold'),
 4:('NM',None,'$7.25 is the minimum-wage threshold, not a base'),
 6:('NM',None,'$7.25 is the minimum-wage threshold'),
 8:('BASE',4.76,'"generic copy nets $4.76 an hour"; $10-$60 is a tool subscription'),
 9:('BASE',1.57,'"a new shop nets about $1.57 an hour"; $15 is an ad cost'),
 10:('BASE',2.56,'"a newcomer nets about $2.56"'),
 12:('BASE',1.00,'"year one averages well under $1 an hour" - upper bound, favours the entry'),
 14:('BASE',5.00,'"an optimistic new shop earns about $5 an hour"; $7.25 is a return threshold'),
 16:('BASE',2.50,'"a newcomer\'s cohort net ... $2.50"'),
 23:('STRADDLE',(2.55,5.48),'"base cases net $2.55 to $5.48 an hour" - bands 5 and 6'),
 24:('BASE',7.80,'"assumed prices on untimed hours net only $7.80"'),
 25:('NM',None,'$15+ is a required selling price, not a net hourly base'),
 27:('BASE',4.50,'"the base case nets $4.50"; $6 is an offshore competitor rate'),
 34:('NM',None,'"fall below $7.25 an hour" states a threshold, not a figure'),
 36:('NM',None,'$10-$15 is other researchers\' listed rate - a competitor rate'),
 38:('BASE',7.24,'"the standard package nets just under $7.25 an hour"'),
 53:('BASE',5.67,'"about $5.67 an hour on an assumed price"'),
 54:('BASE',16.85,'"about $16.85 an hour on an assumed price"'),
 57:('BASE',3.41,'"$3.41 an hour on an assumed price"; $7.41 is a ceiling'),
 59:('BASE',4.99,'"$4.99 an hour at best"'),
 60:('BASE',4.72,'"about $4.72 an hour for a first client"'),
 62:('BASE',4.67,'"the base case was $4.67 an hour"'),
 63:('BASE',3.97,'"$3.97 to $6.09" - both ends band 6, low end used'),
 64:('BASE',4.55,'"$4.55 an hour at the assumed price"'),
 65:('STRADDLE',(6.46,7.31),'"a base of $6.46 to $7.31 an hour" - bands 6 and 8'),
 67:('BASE',5.67,'"the base case clears only $5.67 an hour"'),
 68:('BASE',1.81,'"the operator sells only the wrapper - at $1.81 an hour"'),
 69:('BASE',13.00,'"the base is $13 an hour"; $50-$150 are list job prices'),
 71:('BASE',1.70,'"$60 ... which nets $1.70 an hour"'),
 72:('BASE',9.63,'"$9.63 an hour"; $25 is an established illustrator - competitor rate'),
 74:('BASE',2.04,'"the base nets $2.04 hourly"'),
 75:('NM',None,'"no column in the table reaches $7.25" - a threshold'),
 76:('BASE',0.81,'"Base: $0.81 an hour." stated outright'),
 82:('BASE',5.59,'"$5.59 an hour, built on a pay scale published in 2019"'),
 83:('BASE',50.89,'"$50.89 an hour at a court-set $0.165 per English word"'),
 11:('NM',None,'no hourly figure in either published line'),
}
# dates
ri={x['id']:x for x in D['results'] if x.get('id')}
ORD2ID={k:p['id'] for k,p in enumerate(D['pool'],1) if p.get('id')}
unind={}
for x in D['ideas']:
    if x['i'] in ORD2ID: continue
    k=re.sub(r'\s*\(.*?\)\s*$','',D['pool'][x['i']-1]['en']).strip().lower()
    for r in D['results']:
        if r.get('id'): continue
        c=r['c'].strip().lower()
        if c[:22]==k[:22] or k.startswith(c[:22]) or c.startswith(k[:22]): unind[x['i']]=r; break
def dt(o):
    r=ri.get(ORD2ID.get(o)) or unind.get(o)
    if not r: return None
    m=re.match(r'([A-Z][a-z]{2}) (\d+), (\d{4})',r['t'])
    return datetime.date(int(m.group(3)),{'Oct':10,'Nov':11,'Dec':12}[m.group(1)],int(m.group(2)))
CUT=datetime.date(2026,11,27)

idx={x['i']:x for x in D['ideas']}
res={'PRE':[], 'POST':[]}
for o,(kind,val,why) in sorted(ADJ.items()):
    x=idx[o]; pub=x['parts'][1]; d=dt(o)
    grp='POST' if (d and d>=CUT) else 'PRE'
    if kind!='BASE':
        res[grp].append((o,pub,None,None,kind,why)); continue
    b=band(val/7.25); res[grp].append((o,pub,val,b,pub-b,why))

for grp in ('PRE','POST'):
    rows=res[grp]
    meas=[r for r in rows if r[3] is not None]
    viol=[r for r in meas if abs(r[4])>=2]
    conf=[r for r in meas if r[4]==0]
    one=[r for r in meas if abs(r[4])==1]
    print('='*78)
    print('%s Nov 27  — candidates %d, measurable %d, not measurable %d'%(grp,len(rows),len(meas),len(rows)-len(meas)))
    print('   conform exactly (residual 0): %d   within +/-1: %d   OUTSIDE THE RULE (|r|>=2): %d'%(len(conf),len(one),len(viol)))
    if meas: print('   conformance rate (|residual| <= 1): %.0f%%'%(100.0*(len(conf)+len(one))/len(meas)))
    for o,pub,val,b,r,why in sorted(rows,key=lambda t:t[0]):
        if b is None: print('   ord %-3d pub %-2d   -- %s'%(o,pub,why[:62])); continue
        flag='VIOLATION' if abs(r)>=2 else ('ok' if r==0 else '+/-1')
        print('   ord %-3d pub %-2d base $%-7.2f band %-2d residual %+d  %s'%(o,pub,val,b,r,flag))
    print()
