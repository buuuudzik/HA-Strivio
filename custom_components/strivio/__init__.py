"""Personal training plans for Home Assistant."""
import asyncio
import json
from pathlib import Path

import voluptuous as vol
from homeassistant.components import panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.helpers.storage import Store


async def async_setup(hass, config):
    return True


async def async_setup_entry(hass, entry):
    store = Store(hass, 1, "strivio")
    state = await store.async_load() or {"private": False, "users": {}}
    lock = asyncio.Lock()

    @websocket_api.websocket_command({
        vol.Required("type"): "strivio/plan",
        vol.Optional("data"): dict,
        vol.Optional("revision"): int,
        vol.Optional("private"): bool,
        vol.Optional("card"): vol.In(["system", "zone"]),
    })
    @websocket_api.async_response
    async def handle(hass, connection, msg):
        nonlocal state
        user = connection.user
        uid = user.id
        async with lock:
            current = state["users"].get(uid, {"revision": 0, "data": None})
            if "card" in msg:
                if state["private"] and not user.is_admin:
                    connection.send_error(msg["id"], "unauthorized", "Admin only")
                    return
                data = current["data"] or {}
                result = {"total": sum(
                    1 for entry in data.get("log", {}).values()
                    if isinstance(entry, dict) and not any(
                        "0" in str(row.get("results", ""))
                        for row in (entry.get("sets") or []) if isinstance(row, dict)
                    )
                )}
                if msg["card"] == "zone":
                    result = {"days": data.get("days"), "names": {
                        k: v["name"] for k, v in data.get("items", {}).items()
                        if isinstance(v, dict) and isinstance(v.get("name"), str)
                    }}
                connection.send_result(msg["id"], result)
                return
            if "private" in msg and not user.is_admin:
                connection.send_error(msg["id"], "unauthorized", "Admin only")
                return
            if "data" in msg:
                if current["revision"] != msg.get("revision"):
                    connection.send_error(msg["id"], "conflict", "Reload")
                    return
                data = msg["data"]
                if (len(json.dumps(data)) > 4000000
                        or not isinstance(data.get("items"), dict)
                        or not isinstance(data.get("log"), dict)
                        or not isinstance(data.get("days"), list)):
                    connection.send_error(msg["id"], "invalid", "Invalid plan")
                    return
                current = {"data": data, "revision": current["revision"] + 1}
                updated = {"private": msg.get("private", state["private"]),
                           "users": {**state["users"], uid: current}}
                await store.async_save(updated)
                state = updated
            connection.send_result(msg["id"], {**current, "private": state["private"]})

    websocket_api.async_register_command(hass, handle)
    url = "/strivio-assets/app.js"
    await hass.http.async_register_static_paths([
        StaticPathConfig(url, str(Path(__file__).with_name("app.js")), False)
    ])
    await panel_custom.async_register_panel(
        hass, webcomponent_name="strivio-panel", frontend_url_path="strivio",
        sidebar_title="Strivio", sidebar_icon="mdi:weight-lifter",
        module_url=url, require_admin=False)
    return True
