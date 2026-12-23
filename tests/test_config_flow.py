"""Config/options flow tests for changing a portal password.

No ``hass`` fixture is available, so flows run against a mocked hass/entry
and ``_validate_login`` is patched out (no network).
"""

import asyncio
import copy
import sys
from pathlib import Path
from types import MappingProxyType
from unittest.mock import AsyncMock, MagicMock

from homeassistant.config_entries import ConfigEntryState

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from custom_components.dwellant_packages import config_flow
from custom_components.dwellant_packages.api import CannotConnect, InvalidAuth
from custom_components.dwellant_packages.const import DOMAIN

ALICE = {
    "email": "alice@example.com",
    "password": "old-alice",
    "imap_host": "imap.gmail.com",
    "imap_username": "alice@gmail.com",
    "imap_password": "alice-app-pw",
}
BOB = {"email": "bob@example.com", "password": "old-bob"}
OPTIONS = {"scan_interval": 10, "notify_arrival": False}


def _entry():
    entry = MagicMock()
    entry.entry_id = "entry1"
    entry.data = MappingProxyType(
        {"users": [copy.deepcopy(ALICE), copy.deepcopy(BOB)], "scan_interval": 5}
    )
    entry.options = MappingProxyType(dict(OPTIONS))
    return entry


def _options_flow(entry):
    flow = config_flow.DwellantOptionsFlow(entry)
    flow.hass = MagicMock()
    flow.hass.config_entries.async_reload = AsyncMock()
    flow.handler = "entry1"
    flow.flow_id = "flow1"
    return flow


def _patch_login(monkeypatch, side_effect=None):
    login = AsyncMock(side_effect=side_effect)
    monkeypatch.setattr(config_flow, "_validate_login", login)
    return login


def test_menu_offers_change_password():
    flow = _options_flow(_entry())
    result = asyncio.run(flow.async_step_init())
    assert "change_password" in result["menu_options"]


def test_change_password_shows_form_with_users():
    flow = _options_flow(_entry())
    result = asyncio.run(flow.async_step_change_password())
    assert result["type"] == "form"
    assert result["step_id"] == "change_password"


def test_change_password_updates_only_portal_password(monkeypatch):
    login = _patch_login(monkeypatch)
    entry = _entry()
    flow = _options_flow(entry)

    result = asyncio.run(
        flow.async_step_change_password(
            {"email": ALICE["email"], "password": "new-alice"}
        )
    )

    login.assert_awaited_once_with(flow.hass, ALICE["email"], "new-alice")
    flow.hass.config_entries.async_update_entry.assert_called_once()
    _, kwargs = flow.hass.config_entries.async_update_entry.call_args
    users = kwargs["data"]["users"]
    assert users[0] == {**ALICE, "password": "new-alice"}  # IMAP kept
    assert users[1] == BOB  # other users untouched
    assert kwargs["data"]["scan_interval"] == 5
    # Original entry data is not mutated (otherwise HA sees no change).
    assert entry.data["users"][0]["password"] == "old-alice"
    # Existing options survive instead of being reset to defaults.
    assert result["type"] == "create_entry"
    assert result["data"] == OPTIONS


def test_change_password_reloads_entry_after_failed_setup(monkeypatch):
    _patch_login(monkeypatch)
    entry = _entry()
    entry.state = ConfigEntryState.SETUP_ERROR
    flow = _options_flow(entry)

    asyncio.run(
        flow.async_step_change_password({"email": BOB["email"], "password": "new"})
    )

    flow.hass.config_entries.async_schedule_reload.assert_called_once_with("entry1")


def test_change_password_loaded_entry_leaves_reload_to_listener(monkeypatch):
    _patch_login(monkeypatch)
    entry = _entry()
    entry.state = ConfigEntryState.LOADED
    flow = _options_flow(entry)

    asyncio.run(
        flow.async_step_change_password({"email": BOB["email"], "password": "new"})
    )

    flow.hass.config_entries.async_schedule_reload.assert_not_called()


def test_change_password_rejected_keeps_entry(monkeypatch):
    _patch_login(monkeypatch, InvalidAuth("nope"))
    flow = _options_flow(_entry())

    result = asyncio.run(
        flow.async_step_change_password({"email": BOB["email"], "password": "bad"})
    )

    assert result["type"] == "form"
    assert result["errors"] == {"base": "invalid_auth"}
    flow.hass.config_entries.async_update_entry.assert_not_called()


def test_change_password_portal_down_keeps_entry(monkeypatch):
    _patch_login(monkeypatch, CannotConnect("down"))
    flow = _options_flow(_entry())

    result = asyncio.run(
        flow.async_step_change_password({"email": BOB["email"], "password": "x"})
    )

    assert result["errors"] == {"base": "cannot_connect"}
    flow.hass.config_entries.async_update_entry.assert_not_called()


def test_remove_user_keeps_options():
    flow = _options_flow(_entry())

    result = asyncio.run(flow.async_step_remove_user({"email": BOB["email"]}))

    _, kwargs = flow.hass.config_entries.async_update_entry.call_args
    assert [u["email"] for u in kwargs["data"]["users"]] == [ALICE["email"]]
    assert result["data"] == OPTIONS


def test_imap_update_keeps_options():
    flow = _options_flow(_entry())

    # Blank app password = disable enrichment; no live IMAP check.
    result = asyncio.run(
        flow.async_step_imap({"email": ALICE["email"], "imap_password": ""})
    )

    _, kwargs = flow.hass.config_entries.async_update_entry.call_args
    assert "imap_password" not in kwargs["data"]["users"][0]
    assert result["data"] == OPTIONS


def test_add_user_keeps_options(monkeypatch):
    _patch_login(monkeypatch)
    flow = _options_flow(_entry())

    asyncio.run(
        flow.async_step_add_user({"email": "carol@example.com", "password": "pw"})
    )
    result = asyncio.run(flow.async_step_add_imap({"imap_password": ""}))

    _, kwargs = flow.hass.config_entries.async_update_entry.call_args
    assert kwargs["data"]["users"][-1]["email"] == "carol@example.com"
    assert result["data"] == OPTIONS


def test_reauth_start_shows_form_not_entry_data(monkeypatch):
    # HA calls async_step_reauth(entry_data) with the entry's stored data
    # ({"users": [...], ...}), which must not be treated as form input.
    login = _patch_login(monkeypatch)
    entry = _entry()
    flow = config_flow.DwellantConfigFlow()
    flow.hass = MagicMock()
    flow.handler = DOMAIN
    flow.flow_id = "flow1"
    flow.context = {"entry_id": entry.entry_id, "source": "reauth"}

    result = asyncio.run(flow.async_step_reauth(dict(entry.data)))

    assert result["type"] == "form"
    assert result["step_id"] == "reauth_confirm"
    login.assert_not_awaited()


def test_reauth_persists_new_password_without_mutating_entry(monkeypatch):
    _patch_login(monkeypatch)
    entry = _entry()
    flow = config_flow.DwellantConfigFlow()
    flow.hass = MagicMock()
    flow.hass.config_entries.async_get_entry.return_value = entry
    flow.hass.config_entries.async_reload = AsyncMock()
    flow.handler = DOMAIN
    flow.flow_id = "flow1"
    flow.context = {"entry_id": entry.entry_id}

    result = asyncio.run(
        flow.async_step_reauth_confirm(
            {"email": ALICE["email"], "password": "new-alice"}
        )
    )

    assert result["reason"] == "reauth_successful"
    _, kwargs = flow.hass.config_entries.async_update_entry.call_args
    new_users = kwargs["data"]["users"]
    assert new_users[0] == {**ALICE, "password": "new-alice"}
    # In-place mutation would make old == new and HA would skip the save.
    assert entry.data["users"][0]["password"] == "old-alice"
    assert dict(entry.data) != kwargs["data"]
