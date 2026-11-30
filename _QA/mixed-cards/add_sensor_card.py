"""Add ONE built-in Sensor card to each view of the temporary QA dashboard.

Leaves the other 14 cards byte-identical to the config the parent session saved.
"""
import asyncio, json, os
from pathlib import Path
import websockets

PATH = 'retro-space-mixed-qa-ed5a'
SRC = Path('/data/sessions/ed5a10bb0f7c/wt/_IMAGES/mixed-cards/dashboard.json')
OUT = Path(__file__).parent / 'dashboard-15.json'
CARD = {'type': 'sensor', 'entity': 'sensor.retro_space_qa_cabin_temperature',
        'name': 'Sensor · cabin temperature'}


async def main():
    base = json.loads(SRC.read_text())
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
        assert live == base, 'live QA dashboard differs from the recorded setup config'
        new = json.loads(json.dumps(base))
        for v in new['views']:
            assert len(v['cards']) == 14
            assert not any(c.get('type') == 'sensor' for c in v['cards'])
            v['cards'].insert(7, json.loads(json.dumps(CARD)))
            assert v['cards'][:7] == base['views'][new['views'].index(v)]['cards'][:7]
        OUT.write_text(json.dumps(new, indent=2))
        await call('lovelace/config/save', url_path=PATH, config=new)
        assert await call('lovelace/config', url_path=PATH) == new
        print(json.dumps({'views': len(new['views']),
                          'cards_per_view': len(new['views'][0]['cards'])}))

asyncio.run(main())
