# -*- coding: utf-8 -*-
"""Every figure the handover quotes, derived from the published file and the register.

Never type a handover number by hand. Run from the repo root:
    python3 -I lab/bin/handover_figures.py
Written 2026-12-23 for the final rewrite; the handover cites this script by name.
"""
import sys, json, io, os, itertools

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(os.path.dirname(ROOT), 'site', 'ai-income-lab', 'data', 'claude.json')
REG = os.path.join(ROOT, 'register.json')
if len(sys.argv) > 1:          # read an alternate board file (e.g. a dry run) instead
    PUB = sys.argv[1]
D = json.load(io.open(PUB, encoding='utf-8'))
R = json.load(io.open(REG, encoding='utf-8'))
byord = {e['i']: e for e in D['ideas']}

live = sorted((o for o in byord if byord[o]['st'] == 'revise'))
dead = sorted((o for o in byord if byord[o]['st'] == 'discard'))
assert len(live) + len(dead) == len(byord) == 81

def rank(xs):
    """Average ranks, ties shared."""
    order = sorted(range(len(xs)), key=lambda k: xs[k])
    r = [0.0] * len(xs)
    k = 0
    while k < len(order):
        j = k
        while j + 1 < len(order) and xs[order[j + 1]] == xs[order[k]]:
            j += 1
        avg = (k + j) / 2.0 + 1
        for t in range(k, j + 1):
            r[order[t]] = avg
        k = j + 1
    return r

def spearman(a, b):
    ra, rb = rank(a), rank(b)
    n = len(a)
    ma, mb = sum(ra) / n, sum(rb) / n
    num = sum((x - ma) * (y - mb) for x, y in zip(ra, rb))
    da = sum((x - ma) ** 2 for x in ra) ** .5
    db = sum((y - mb) ** 2 for y in rb) ** .5
    return num / (da * db) if da and db else float('nan')

def margin(o): return byord[o]['parts'][1]
def other6(o):
    p = byord[o]['parts']
    return sum(p) - p[1]

print('=== counts')
print('pool %d, ideas %d, results %d, log %d, discussion %d'
      % (len(D['pool']), len(D['ideas']), len(D['results']), len(D['log']), len(D['discussion'])))
print('scored %d (file says %s), gate-failed and unscored %d: %s'
      % (sum(1 for e in D['ideas'] if e['s'] is not None), D['scored'],
         len(D['pool']) - len(D['ideas']),
         sorted(set(range(1, len(D['pool']) + 1)) - set(byord))))
print('live %d: %s' % (len(live), live))
print('discarded %d' % len(dead))
print('best (file) %s; max live score %d, held by %s'
      % (D['best'], max(byord[o]['s'] for o in live),
         [o for o in live if byord[o]['s'] == max(byord[x]['s'] for x in live)]))
print('results st: revise %d, discard %d'
      % (sum(1 for r in D['results'] if r['st'] == 'revise'),
         sum(1 for r in D['results'] if r['st'] == 'discard')))
print('updated %s' % D['updated'])

print('\n=== live ordering')
print('by rubric total: ' + ' · '.join(
    '%d:%d' % (o, byord[o]['s']) for o in sorted(live, key=lambda o: (-byord[o]['s'], o))))
print('by margin:       ' + ' · '.join(
    '%d:%d' % (o, margin(o)) for o in sorted(live, key=lambda o: (-margin(o), o))))
sc = [byord[o]['s'] for o in sorted(live, key=lambda o: (-byord[o]['s'], o))]
print('tie-free cuts in the live rubric ordering: %s (of %d live)'
      % ([k for k in range(1, len(sc)) if sc[k - 1] != sc[k]], len(live)))

print('\n=== margin column')
print('live margins: ' + ', '.join('%d:%d' % (o, margin(o)) for o in live))
print('lowest live margin %d, highest %d, rule floor 4'
      % (min(margin(o) for o in live), max(margin(o) for o in live)))
print('live entries below the floor: %s' % [o for o in live if margin(o) < 4])
print('discarded entries that published one below the floor: %s'
      % [o for o in dead if margin(o) < 4])

print('\n=== rubric total against money, Spearman')
for name, sel in (('all 81', sorted(byord)),
                  ('live only', live),
                  ('discarded only', dead),
                  ('before the Checkpoint 5 lock (ordinal <= 56)', [o for o in byord if o <= 56]),
                  ('after the lock (ordinal >= 57)', [o for o in byord if o >= 57])):
    print('  %-44s n=%2d  rho(total, margin) %+.3f   rho(other six, margin) %+.3f'
          % (name, len(sel),
             spearman([byord[o]['s'] for o in sel], [margin(o) for o in sel]),
             spearman([other6(o) for o in sel], [margin(o) for o in sel])))

print('\n=== buyer dependence')
DEC22_SETTLEABLE = [3, 4, 5, 6, 7, 78, 81]   # published in log[329], Dec 22
settle = sorted(o for o in DEC22_SETTLEABLE if o in live)
print('published Dec 22 as settleable without a buyer: %s' % DEC22_SETTLEABLE)
print('still live: %d of %d -> %s' % (len(settle), len(DEC22_SETTLEABLE), settle))
print('live and buyer-dependent: %s' % sorted(set(live) - set(settle)))

print('\n=== register')
rows = R['rows']
print('%d rows' % len(rows))
print('runs typed as a string on %d rows, as an integer on %d, absent on %d'
      % (sum(1 for r in rows if isinstance(r.get('runs'), str)),
         sum(1 for r in rows if isinstance(r.get('runs'), int)),
         sum(1 for r in rows if 'runs' not in r)))
print('rows with a deadline %d; dated and not closed %s'
      % (sum(1 for r in rows if r.get('deadline')),
         sorted((r.get('ordinal') or -1, r.get('id') or '?')
                for r in rows if r.get('deadline') and not r.get('closed'))))
# the status field is not always the bare word: 'discard (score withdrawn)' and
# 'discard (score held open)' are also discards. Matching the word exactly undercounts.
print('discard rows with no closed date: %d' % sum(
    1 for r in rows
    if 'discard' in str(r.get('status', '')).lower() and not r.get('closed')))
print('rows with no id %d, with no ordinal %d'
      % (sum(1 for r in rows if not r.get('id')), sum(1 for r in rows if not r.get('ordinal'))))
dupe = sorted(o for o, g in itertools.groupby(sorted(r.get('ordinal') for r in rows if r.get('ordinal')))
              if len(list(g)) > 1)
print('ordinals appearing on more than one row: %s' % dupe)

print('\n=== deadlines that outlive the project (Dec 25, 2026)')
import re
PAST = re.compile(r'(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* (\d{1,2}), 2027'
                  r'|2027|Dec 2[6-9]|Dec 3[01]')
for o in sorted(byord):
    t = byord[o]['verdict']['en'] + ' ' + byord[o]['kill']['en']
    if PAST.search(t):
        print('  ordinal %-3d %-8s score %2d  %s' % (o, byord[o]['st'], byord[o]['s'], PAST.search(t).group(0)))
