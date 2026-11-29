"""Explicit DEV-only probes. Credentials stay in the consuming process environment."""

import asyncio
import json
import os
from pathlib import Path

import aiohttp

BASE = "http://blaster.strant.casa:8123"


async def main():
    token = os.environ["HA_DEV_TOKEN"]
    async with aiohttp.ClientSession(
        connector=aiohttp.TCPConnector(resolver=aiohttp.ThreadedResolver()),
        headers={"Authorization": f"Bearer {token}"},
    ) as session:
        async with session.get(BASE + "/api/config") as response:
            response.raise_for_status()
            print("DEV version:", (await response.json())["version"])
        async with session.ws_connect(BASE + "/api/websocket") as ws:
            await ws.receive_json()
            await ws.send_json({"type": "auth", "access_token": token})
            assert (await ws.receive_json())["type"] == "auth_ok"
            evidence = {}
            for index, command in enumerate(
                [
                    {"type": "config_entries/get", "domain": "retro_space_ui"},
                    {"type": "lovelace/resources"},
                    {"type": "frontend/get_themes"},
                    {"type": "auth/current_user"},
                ],
                1,
            ):
                await ws.send_json({"id": index, **command})
                result = await ws.receive_json()
                if not result.get("success"):
                    print(command["type"], result.get("error"))
                    continue
                value = result["result"]
                if index == 1:
                    evidence["entries"] = [
                        {"entry_id": e["entry_id"], "state": e["state"]} for e in value
                    ]
                    print("Retro Space entries:", evidence["entries"])
                elif index == 2:
                    owned = [e for e in value if e["url"].startswith("/retro_space_ui/")]
                    evidence["resources"] = owned
                    print("Retro Space resources:", owned)
                elif index == 3:
                    evidence["themes"] = [
                        n for n in value["themes"] if n.startswith("Retro Space -")
                    ]
                    print("Retro Space themes:", len(evidence["themes"]))
                else:
                    print("DEV credential administrator:", value["is_admin"])
            Path("_IMAGES/dev-probe.json").write_text(json.dumps(evidence, indent=2))


if __name__ == "__main__":
    asyncio.run(main())
