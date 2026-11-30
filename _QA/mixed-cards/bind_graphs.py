"""Bind both graph cards to the real template sensor as well as the helper.

Keeps the helper series (which has real recorded history) and adds the sensor-domain
series so ordinary sensor coverage is tested on both graph cards.
"""
import asyncio, json, os
from pathlib import Path
import websockets

PATH = 'retro-space-mixed-qa-ed5a'
CUR = Path(__file__).parent / 'dashboard-15.json'
OUT = Path(__file__).parent / 'dashboard-final.json'
SENSOR = 'sensor.retro_space_qa_cabin_temperature'
HELPER = 'input_number.retro_space_showcase_temperature'


async def main():
    base = json.loads(CUR.read_text())
    async with websockets.connect('ws://blaster.strant.casa:8223/api/websocket',
                                  max_size=12_000_000) as ws:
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

        live = await call('lovelace/config', url_path=PATH)
        assert live == base, 'live QA dashboard differs from my recorded 15-card config'
        new = json.loads(json.dumps(base))
        touched = 0
        for v in new['views']:
            for c in v['cards']:
                if c.get('type') == 'history-graph':
                    assert c['entities'] == [HELPER]
                    c['entities'] = [HELPER, SENSOR]
                    touched += 1
                elif c.get('type') == 'custom:mini-graph-card':
                    assert c['entities'] == [HELPER]
                    c['entities'] = [HELPER, SENSOR]
                    touched += 1
        assert touched == 20, touched
        OUT.write_text(json.dumps(new, indent=2))
        await call('lovelace/config/save', url_path=PATH, config=new)
        assert await call('lovelace/config', url_path=PATH) == new
        print(json.dumps({'graph_cards_rebound': touched}))

asyncio.run(main())
