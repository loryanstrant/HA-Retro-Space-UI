"""Create ONE isolated template sensor on TEST1 for the built-in Sensor card test.

Records a receipt the moment the config entry exists, so the removal at the end can
target that exact entry id and nothing else.
Usage: sensor_helper.py probe | create | remove
"""
import json, os, sys, urllib.request
from pathlib import Path

BASE = 'http://blaster.strant.casa:8223'
TOK = os.environ['HA_TEST1_TOKEN']
REC = Path(__file__).parent / 'sensor-helper.json'
NAME = 'Retro Space QA Cabin Temperature'
SRC = 'input_number.retro_space_showcase_temperature'


def api(method, path, payload=None):
    req = urllib.request.Request(
        BASE + path, method=method,
        data=None if payload is None else json.dumps(payload).encode(),
        headers={'Authorization': 'Bearer ' + TOK, 'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode() or 'null')


def start():
    flow = api('POST', '/api/config/config_entries/flow',
               {'handler': 'template', 'show_advanced_options': False})
    step = api('POST', '/api/config/config_entries/flow/' + flow['flow_id'],
               {'next_step_id': 'sensor'})
    return flow, step


mode = sys.argv[1]
if mode == 'probe':
    flow, step = start()
    api('DELETE', '/api/config/config_entries/flow/' + flow['flow_id'])
    print(json.dumps({'menu': flow.get('menu_options'), 'step': step.get('step_id'),
                      'schema': step.get('data_schema')}, indent=1)[:4000])
elif mode == 'create':
    assert not REC.exists(), 'receipt already exists - inspect before retrying'
    before = {e['entry_id'] for e in api('GET', '/api/config/config_entries/entry')}
    flow, step = start()
    res = api('POST', '/api/config/config_entries/flow/' + flow['flow_id'], {
        'name': NAME,
        'state': "{{ states('%s') }}" % SRC,
        'unit_of_measurement': '°C',
        'device_class': 'temperature',
        'state_class': 'measurement',
    })
    assert res.get('type') == 'create_entry', json.dumps(res)[:1500]
    entry = res['result']
    after = [e for e in api('GET', '/api/config/config_entries/entry')
             if e['entry_id'] not in before]
    REC.write_text(json.dumps({'entry_id': entry['entry_id'], 'title': entry['title'],
                               'domain': entry['domain'], 'new_entries': after}, indent=1))
    print(json.dumps({'entry_id': entry['entry_id'], 'new_entry_count': len(after)}))
elif mode == 'remove':
    rec = json.loads(REC.read_text())
    live = [e for e in api('GET', '/api/config/config_entries/entry')
            if e['entry_id'] == rec['entry_id']]
    if not live:
        print(json.dumps({'already_absent': True, 'entry_id': rec['entry_id']}))
    else:
        assert len(live) == 1 and live[0]['title'] == rec['title'] \
            and live[0]['domain'] == 'template', 'entry changed - refusing to delete'
        out = api('DELETE', '/api/config/config_entries/entry/' + rec['entry_id'])
        still = [e for e in api('GET', '/api/config/config_entries/entry')
                 if e['entry_id'] == rec['entry_id']]
        assert not still, 'entry still present after delete'
        print(json.dumps({'removed': rec['entry_id'], 'result': out}))
else:
    raise SystemExit('probe|create|remove')
