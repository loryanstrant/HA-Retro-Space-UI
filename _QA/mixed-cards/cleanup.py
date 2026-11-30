"""Remove exactly what this project created on TEST1, and nothing else.

Validates every target against the recorded setup receipt BEFORE deleting anything,
journals what it is about to do, tolerates an already-absent target, and then compares
the resulting instance against the parent's pre-existing baseline.

Deliberately does NOT use the parent's manage.py cleanup mode, which deletes the
dashboard before validating the resources.

Usage: cleanup.py check | run
"""
import asyncio, json, os, sys, hashlib
from pathlib import Path
import websockets

HERE = Path(__file__).parent
BASE = Path('/data/sessions/ed5a10bb0f7c/wt/_IMAGES/mixed-cards')
SETUP = json.loads((BASE / 'setup.json').read_text())
BEFORE = json.loads((BASE / 'before.json').read_text())
JOURNAL = HERE / 'cleanup-journal.json'

DASH_ID = SETUP['dashboard']['id']
DASH_PATH = SETUP['dashboard']['url_path']
DASH_TITLE = SETUP['dashboard']['title']
RES = {r['id']: r['url'] for r in SETUP['resources']}
assert len(RES) == 3, RES
assert DASH_ID == 'retro_space_mixed_qa_ed5a'

MODE = sys.argv[1]
assert MODE in ('check', 'run')


def h(obj):
    return hashlib.sha256(json.dumps(obj, sort_keys=True, separators=(',', ':')).encode()).hexdigest()


async def main():
    async with websockets.connect('ws://blaster.strant.casa:8223/api/websocket',
                                  max_size=24_000_000) as ws:
        await ws.recv()
        await ws.send(json.dumps({'type': 'auth', 'access_token': os.environ['HA_TEST1_TOKEN']}))
        assert json.loads(await ws.recv())['type'] == 'auth_ok'
        seq = 0

        async def call(t, **data):
            nonlocal seq
            seq += 1
            await ws.send(json.dumps({'id': seq, 'type': t, **data}))
            while True:
                r = json.loads(await ws.recv())
                if r.get('id') == seq:
                    if not r.get('success'):
                        raise RuntimeError(t + ':' + json.dumps(r.get('error')))
                    return r.get('result')

        async def snapshot():
            dash = await call('lovelace/dashboards/list')
            res = await call('lovelace/resources')
            out = {'dashboards': sorted((d['id'], d['url_path'], d['title']) for d in dash),
                   'resources': sorted((r['id'], r['url']) for r in res),
                   'configs': {}, 'read_errors': {}}
            for p in list(BEFORE['dashboard_hashes']) + ['default']:
                try:
                    cfg = await call('lovelace/config', **({} if p == 'default' else {'url_path': p}))
                    out['configs'][p] = h(cfg)
                except RuntimeError as e:
                    out['read_errors'][p] = 'lovelace/config:' + ('config_not_found'
                                                                  if 'config_not_found' in str(e) else str(e)[:60])
            return out

        # --- validate every target before touching anything -------------------
        dash = await call('lovelace/dashboards/list')
        res = await call('lovelace/resources')
        by_id = {d['id']: d for d in dash}
        res_by_id = {r['id']: r for r in res}

        plan = {'dashboard': None, 'resources': [], 'already_absent': []}
        if DASH_ID in by_id:
            d = by_id[DASH_ID]
            assert d['url_path'] == DASH_PATH and d['title'] == DASH_TITLE, \
                'QA dashboard was edited - refusing to delete: ' + json.dumps(d)
            plan['dashboard'] = {'id': DASH_ID, 'url_path': DASH_PATH, 'title': DASH_TITLE}
        else:
            plan['already_absent'].append('dashboard:' + DASH_ID)

        for rid, url in RES.items():
            if rid in res_by_id:
                live = res_by_id[rid]
                assert live['url'] == url, 'resource was edited - refusing to delete: ' + json.dumps(live)
                assert url.startswith('/local/retro-space-mixed-qa-ed5a/'), url
                plan['resources'].append({'id': rid, 'url': url})
            else:
                plan['already_absent'].append('resource:' + rid)

        # never touch anything that was there before this project
        before_res = {r['id'] for r in BEFORE['resources']}
        before_dash = {d['id'] for d in BEFORE['dashboards']}
        assert not (set(RES) & before_res), 'target resource predates this project'
        assert DASH_ID not in before_dash, 'target dashboard predates this project'

        JOURNAL.write_text(json.dumps({'mode': MODE, 'plan': plan}, indent=1))
        if MODE == 'check':
            print(json.dumps({'plan': plan, 'live_dashboards': len(dash),
                              'live_resources': len(res)}, indent=1))
            return

        # --- delete ------------------------------------------------------------
        done = []
        for r in plan['resources']:
            await call('lovelace/resources/delete', resource_id=r['id'])
            done.append('resource:' + r['id'])
        if plan['dashboard']:
            await call('lovelace/dashboards/delete', dashboard_id=DASH_ID)
            done.append('dashboard:' + DASH_ID)

        after = await snapshot()
        gone_d = DASH_ID not in {x[0] for x in after['dashboards']}
        gone_r = not (set(RES) & {x[0] for x in after['resources']})
        assert gone_d and gone_r, 'target still present after delete'

        baseline_d = sorted((d['id'], d['url_path'], d['title']) for d in BEFORE['dashboards'])
        baseline_r = sorted((r['id'], r['url']) for r in BEFORE['resources'])
        cmp = {
            'dashboards_match_baseline': [list(x) for x in after['dashboards']] == [list(x) for x in baseline_d],
            'resources_match_baseline': [list(x) for x in after['resources']] == [list(x) for x in baseline_r],
            'dashboards_extra': [list(x) for x in after['dashboards'] if list(x) not in [list(y) for y in baseline_d]],
            'dashboards_missing': [list(x) for x in baseline_d if list(x) not in [list(y) for y in after['dashboards']]],
            'resources_extra': [list(x) for x in after['resources'] if list(x) not in [list(y) for y in baseline_r]],
            'resources_missing': [list(x) for x in baseline_r if list(x) not in [list(y) for y in after['resources']]],
            'config_hashes_after': after['configs'],
            'config_hashes_before': BEFORE['dashboard_hashes'],
            'read_errors_after': after['read_errors'],
            'read_errors_before': BEFORE['read_errors'],
            'deleted': done, 'already_absent': plan['already_absent'],
        }
        JOURNAL.write_text(json.dumps({'mode': MODE, 'plan': plan, 'result': cmp}, indent=1))
        print(json.dumps(cmp, indent=1))

asyncio.run(main())
