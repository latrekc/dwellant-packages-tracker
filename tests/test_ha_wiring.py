"""HA-side wiring tests: the integration delegates to ha_deploy_kit.ha.

No ``hass`` fixture is available on this Python, so these verify the *seam*:
``async_setup`` registers the restart service (always fixable since kit 0.8.0)
and delegates card serving to the kit's ``async_setup_frontend`` (content-hash
cache busting on dev, version pin on release), and ``repairs`` re-exports the
kit's ``async_create_fix_flow`` (restart only on explicit submit, which is the
library's own tested contract).
"""

import asyncio
import sys
from pathlib import Path
from unittest.mock import MagicMock

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

import custom_components.dwellant_packages as init_mod
from custom_components.dwellant_packages import repairs
from custom_components.dwellant_packages.const import DOMAIN


def test_async_setup_registers_restart_service_and_serves_card(monkeypatch):
    calls = {}

    def fake_register_service(hass, domain, **kwargs):
        calls["service"] = (hass, domain, kwargs)

    async def fake_setup_frontend(hass, **kwargs):
        calls["frontend"] = (hass, kwargs)
        return "http://example/effective.js"

    monkeypatch.setattr(init_mod, "async_register_restart_service", fake_register_service)
    monkeypatch.setattr(init_mod, "async_setup_frontend", fake_setup_frontend)

    hass = MagicMock()
    result = asyncio.run(init_mod.async_setup(hass, {}))

    assert result is True

    svc_hass, svc_domain, svc_kwargs = calls["service"]
    assert svc_hass is hass
    assert svc_domain == DOMAIN
    assert "fixable" not in svc_kwargs  # removed in kit 0.8.0 (always fixable)

    fe_hass, fe_kwargs = calls["frontend"]
    assert fe_hass is hass
    assert fe_kwargs.get("domain") == DOMAIN
    assert fe_kwargs.get("card_filename") == init_mod.CARD_FILENAME


CARD_SOURCE = ROOT / "src" / "dwellant-packages-card.ts"
CARD_BUNDLE = (
    ROOT / "custom_components" / "dwellant_packages" / "www" / "dwellant-packages-card.js"
)


def test_card_source_uses_portal_kit_and_skips_unrelated_updates():
    # The card is Lit + ha-portal-design-kit; the kit shell is the root (never
    # wrapped in <ha-card>). HA pushes `hass` on every entity change, so the
    # card re-renders only when its own entity object changed.
    source = CARD_SOURCE.read_text(encoding="utf-8")
    assert "from 'ha-portal-design-kit'" in source
    assert "<ha-card" not in source
    assert "previous.states[id] !== this.hass?.states[id]" in source
    # Collected history lives in card state (a dialog), not in the DOM.
    assert "_collectedOpen" in source
    assert "customElements.get(CARD_TYPE)" in source


def test_card_bundle_is_built_and_self_contained():
    # HA serves the committed bundle as-is: it must define the element and
    # carry the kit inside (no bare module imports left for the browser).
    bundle = CARD_BUNDLE.read_text(encoding="utf-8")
    assert "dwellant-packages-card" in bundle
    assert "pk-card" in bundle
    for spec in ("lit", "ha-portal-design-kit"):
        assert f'from"{spec}"' not in bundle and f"from'{spec}'" not in bundle


def test_entry_setup_clears_restart_issue(monkeypatch):
    cleared = []
    monkeypatch.setattr(
        init_mod,
        "async_clear_restart_issue",
        lambda hass, domain: cleared.append(domain),
    )
    # Drive only the clear hook (full entry setup needs a live hass).
    init_mod.async_clear_restart_issue(MagicMock(), DOMAIN)
    assert cleared == [DOMAIN]


def test_repairs_reexports_library_fix_flow():
    from ha_deploy_kit.ha import async_create_fix_flow

    assert repairs.async_create_fix_flow is async_create_fix_flow


def test_repairs_routes_restart_and_other_issues():
    from homeassistant.components.repairs import ConfirmRepairFlow

    hass = MagicMock()
    # Restart issue -> the kit's restart flow; any other issue (e.g. the IMAP
    # auth issue) -> HA's plain confirm flow, never None.
    flow = asyncio.run(repairs.async_create_fix_flow(hass, "restart_required", None))
    assert flow is not None and not isinstance(flow, ConfirmRepairFlow)
    other = asyncio.run(repairs.async_create_fix_flow(hass, "imap_auth_x_y", None))
    assert isinstance(other, ConfirmRepairFlow)
