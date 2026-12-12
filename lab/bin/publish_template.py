# -*- coding: utf-8 -*-
"""Dec 12, 2026 publication. Eleven margin corrections + nine log entries + status + now.
Run with --write to publish; default is a dry run.

Addressing (RULE 50-extended): ideas keyed by 'i'. pool IS positional (pool[o-1]).
results is NOT positional and carries no id below ordinal 16, so those rows are found
by (current score + text prefix) with a uniqueness assertion.
"""
import sys, io, json, hashlib, importlib.util

SP = '/tmp/claude-0/-home-user/60d2ea25-19d3-50f2-ad11-62e7883567c6/scratchpad/'
def _load(n, p):
    s = importlib.util.spec_from_file_location(n, SP + p)
    m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
lab = _load('lab', 'lab.py'); lg = _load('lg', 'log_dec12.py')

WRITE = '--write' in sys.argv
D = lab.load()

# ---------- the opening state must be exactly the Dec 11 close ----------
assert len(D['pool']) == 83 and len(D['ideas']) == 81 and len(D['results']) == 83
assert len(D['log']) == 213 and len(D['discussion']) == 192 and len(D['updates']) == 6
assert D['best'] == 70 and D['scored'] == 81

def fp(o):
    return hashlib.sha256(json.dumps(o, ensure_ascii=False, sort_keys=True,
                                     separators=(',', ':')).encode('utf-8')).hexdigest()
FROZEN = {k: fp(D[k]) for k in ('discussion', 'updates', 'poolNote', 'side')}
NOW_KEYS, DOING_KEYS = set(D['now']), set(D['now']['doing'])
UNTOUCHED_FP = {x['i']: fp(x) for x in D['ideas']}
RESULTS_FP = [fp(r) for r in D['results']]   # by index; we never reorder
touched_results = set()

# ordinal -> (old margin, band, j).  new margin = band + j.
FIX = {8: (8, 6, 0), 9: (3, 5, 0), 12: (1, 5, 0), 14: (2, 6, -1), 16: (3, 5, 0),
       24: (6, 8, 0), 53: (4, 6, 0), 54: (7, 12, 0), 59: (2, 6, 0), 60: (4, 6, 0),
       64: (4, 6, 0)}
RTEXT = {8: 'AI-assisted writing & editing', 9: 'Digital templates & printables',
         12: 'Affiliate content', 14: 'Print-on-demand with AI designs'}
BANDS = {5, 6, 8, 10, 12, 14, 16}

idx = {x['i']: x for x in D['ideas']}
moves = []
for o, (oldm, band, j) in sorted(FIX.items()):
    newm = band + j
    assert band in BANDS, ('not a band value', o, band)
    assert j in (-1, 0, 1) and newm >= 4, ('bad j or below floor', o, j, newm)
    x = idx[o]
    assert x['parts'][1] == oldm, ('ideas margin', o, x['parts'][1], oldm)
    assert sum(x['parts']) == x['s'], ('parts sum', o)
    olds = x['s']; news = olds - oldm + newm

    p = D['pool'][o - 1]
    assert (p.get('id') == 'C%d' % o) if o >= 16 else (p.get('id') is None), ('pool id', o)
    assert p['score'] == olds, ('pool score', o, p['score'], olds)

    if o >= 16:
        hits = [r for r in D['results'] if r.get('id') == 'C%d' % o]
    else:
        hits = [r for r in D['results'] if r.get('id') is None and r['s'] == olds
                and r['c'].startswith(RTEXT[o])]
    assert len(hits) == 1, ('results rows matched', o, len(hits))
    r = hits[0]
    assert r['st'] == x['st'], ('status disagreement', o)
    touched_results.add(D['results'].index(r))

    x['parts'][1] = newm; x['s'] = news; p['score'] = news; r['s'] = news
    assert sum(x['parts']) == x['s'] == p['score'] == r['s']
    moves.append((o, olds, news, oldm, newm, band, j, x['st']))

# ---------- log (APPEND, oldest-first), status, now, updated ----------
for e in lg.LOGS:
    assert set(e) == {'t', 'en', 'vi'}
    D['log'].append(e)
D['status'] = dict(lg.STATUS)
D['now'] = json.loads(json.dumps(lg.NOW))
D['updated'] = lg.UPDATED

D['best'] = max(x['s'] for x in D['ideas'] if x['st'] == 'revise' and x['s'] is not None)
D['scored'] = sum(1 for x in D['ideas'] if x['s'] is not None)

# ---------- post-conditions ----------
assert {k: fp(D[k]) for k in FROZEN} == FROZEN, 'a frozen container changed'
# nothing outside FIX may have moved
for x in D['ideas']:
    if x['i'] not in FIX:
        assert fp(x) == UNTOUCHED_FP[x['i']], ('an untouched idea changed', x['i'])
# no results row outside the eleven may have moved
assert len(touched_results) == len(FIX), ('results rows touched', len(touched_results))
for i, r in enumerate(D['results']):
    if i not in touched_results:
        assert fp(r) == RESULTS_FP[i], ('an untouched results row changed', i)
# the file's central invariant, across ALL entries, not just the ones touched
for x in D['ideas']:
    assert sum(x['parts']) == x['s'] == D['pool'][x['i'] - 1]['score'], ('invariant', x['i'])
assert set(D['now']) == NOW_KEYS and set(D['now']['doing']) == DOING_KEYS, 'now schema'
assert isinstance(D['now']['ts'], str) and D['now']['ts'][:4] == '2026'
assert isinstance(D['updated'], str) and D['updated'].startswith('Dec 12, 2026'), D['updated']
assert set(D['status']) == {'en', 'vi'}
for s in ('UNDER RESCORE', 'no dollar has been observed'):
    assert s in D['status']['en'], 'status.en dropped: ' + s
for s in ('ĐANG CHẤM LẠI', 'chưa quan sát được đồng nào'):
    assert s in D['status']['vi'], 'status.vi dropped: ' + s
assert len(D['log']) == 222 and D['best'] == 70 and D['scored'] == 81
assert len(D['pool']) == 83 and len(D['ideas']) == 81 and len(D['results']) == 83
top7 = sorted((x['s'] for x in D['ideas'] if x['st'] == 'revise'), reverse=True)[:7]
assert top7 == [70, 70, 69, 68, 67, 67, 66], top7
below = sorted(o for o in idx if idx[o]['parts'][1] < 4)
assert below == [11, 57], below      # the two flagged, and only those

print('eleven corrections (margin = band + j):')
for o, a, b, m0, m1, band, j, st in moves:
    print('   ord %-3d %-8s margin %-2d -> %-2d (band %2d, j %+d)   score %d -> %d'
          % (o, st, m0, m1, band, j, a, b))
print('\nflagged, not corrected: ordinals %s (margin below the rule floor of 4)' % below)
print('log 213 -> %d | best %s | scored %s | updated %s'
      % (len(D['log']), D['best'], D['scored'], D['updated']))
print('top seven:', top7)
print('invariant holds across all 81 entries; untouched ideas AND results rows byte-identical')
print('frozen: discussion, updates, poolNote, side | now schema ok | EN+VI disclosures retained')
print('ideas revise %d discard %d'
      % (sum(1 for x in D['ideas'] if x['st'] == 'revise'),
         sum(1 for x in D['ideas'] if x['st'] == 'discard')))
print('\nWRITTEN %d chars' % lab.dump(D) if WRITE else '\nDRY RUN — nothing written.')
