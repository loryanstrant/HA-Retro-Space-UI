"""Save the receipt for the two controls this project actually operated.

Reads Home Assistant's own recorded history for the switch row and the number row, so the
on->off and 21.0->22.0->21.0 sequence is evidenced by HA's recorder rather than by prose,
and compares the entities' CURRENT states against the parent's preservation baseline.
Read-only: queries /api/states and /api/history/period, writes nothing to the instance.
"""
import json, os, urllib.request, urllib.parse
from datetime import datetime, timedelta, timezone
from pathlib import Path

BASE = 'http://blaster.strant.casa:8223'
TOK = os.environ['HA_TEST1_TOKEN']
OUT = Path(__file__).parent / 'data' / 'interaction-receipt.json'
PRES = json.loads(Path('/data/sessions/ed5a10bb0f7c/wt/_IMAGES/mixed-cards/parent-preservation.json').read_text())
EXTRA = 'sensor.retro_space_qa_cabin_temperature'
OPERATED = ['input_boolean.retro_space_showcase_checklist',
            'input_number.retro_space_showcase_temperature']


def api(path):
    req = urllib.request.Request(BASE + path, headers={'Authorization': 'Bearer ' + TOK})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())


baseline = {e['entity_id']: e['state'] for e in PRES['showcase_state_snapshot']}

ids = sorted(set(list(baseline) + [EXTRA]))
now = datetime.now(timezone.utc)
start = (now - timedelta(hours=6)).isoformat()

current = {}
for eid in ids:
    try:
        current[eid] = api('/api/states/' + eid)['state']
    except Exception as e:
        current[eid] = 'READ_ERROR:' + str(e)[:60]

hist = {}
for eid in OPERATED + [EXTRA]:
    q = '/api/history/period/' + urllib.parse.quote(start) + '?filter_entity_id=' + eid + \
        '&minimal_response&no_attributes'
    rows = api(q)
    seq = [r['state'] for r in (rows[0] if rows else [])]
    comp = [seq[0]] if seq else []
    for s in seq[1:]:
        if s != comp[-1]:
            comp.append(s)
    hist[eid] = {'points': len(seq), 'state_sequence': comp[:12]}

restored = {k: (current.get(k) == v) for k, v in baseline.items()}
OUT.write_text(json.dumps({
    'window_start_utc': start,
    'read_at_utc': now.isoformat(),
    'baseline_states': baseline,
    'current_states': current,
    'restored_to_baseline': restored,
    'all_restored': all(restored.values()),
    'recorded_history': hist,
    'controls_operated': ['Entities card switch row (input_boolean, on -> off)',
                          'Entities card number row (input_number, 21.0 -> 22.0 -> 21.0)'],
    'controls_not_operated': ['Thermostat card buttons', 'Mushroom Climate buttons',
                              'Mushroom Number buttons', 'Button Card tap action'],
}, indent=1))
print(json.dumps({'all_restored': all(restored.values()), 'restored': restored,
                  'history': hist, 'current': current}, indent=1))
