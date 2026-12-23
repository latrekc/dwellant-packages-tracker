"""Coordinator setup/unload lifecycle (mocked hass, no network)."""

import asyncio
import sys
from pathlib import Path
from types import MappingProxyType
from unittest.mock import AsyncMock, MagicMock

from homeassistant.helpers.update_coordinator import DataUpdateCoordinator

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from custom_components.dwellant_packages import coordinator as coord_mod


def _coordinator():
    # Skip DataUpdateCoordinator.__init__ (needs a real hass); set only what
    # the methods under test touch.
    coord = object.__new__(coord_mod.DwellantCoordinator)
    entry = MagicMock()
    entry.data = MappingProxyType({"users": [], "scan_interval": 5})
    entry.options = MappingProxyType({})
    coord._entry = entry
    coord._store = MagicMock()
    coord._store.async_load = AsyncMock(return_value={"a@example.com": {}})
    coord._clients = {}
    coord.data = {}
    return coord


def test_initialize_refreshes_once(monkeypatch):
    coord = _coordinator()
    first_refresh = AsyncMock()
    monkeypatch.setattr(coord, "async_config_entry_first_refresh", first_refresh)

    asyncio.run(coord.async_initialize())

    first_refresh.assert_awaited_once()
    assert coord.data == {"a@example.com": {}}


def test_shutdown_stops_refreshes_and_closes_sessions(monkeypatch):
    coord = _coordinator()
    client = MagicMock()
    client.async_close = AsyncMock()
    coord._clients = {"a@example.com": client}
    base_shutdown = AsyncMock()
    monkeypatch.setattr(DataUpdateCoordinator, "async_shutdown", base_shutdown)

    asyncio.run(coord.async_shutdown())

    base_shutdown.assert_awaited_once()
    client.async_close.assert_awaited_once()
