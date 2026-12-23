"""Login error classification: portal outages must not look like bad passwords.

An InvalidAuth becomes ConfigEntryAuthFailed (reauth, polling stops), so a
5xx/429 from the portal has to surface as CannotConnect instead.
"""

import asyncio
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from custom_components.dwellant_packages.api import (
    CannotConnect,
    DwellantClient,
    InvalidAuth,
)
from custom_components.dwellant_packages.const import LOGIN_URL

LOGIN_HTML = (ROOT / "tests" / "fixtures" / "login_page.html").read_text()
ERROR_HTML = "<html><body>502 Bad Gateway</body></html>"


class _FakeResponse:
    def __init__(self, status, body, url=LOGIN_URL):
        self.status = status
        self._body = body
        self.url = url
        self.history = []

    async def text(self):
        return self._body

    async def __aenter__(self):
        return self

    async def __aexit__(self, *exc):
        return False


class _FakeSession:
    """Serves one GET and one POST response; holds no auth cookie."""

    closed = False

    def __init__(self, get_resp, post_resp=None):
        self._get = get_resp
        self._post = post_resp
        self.cookie_jar = []
        self.posted = False

    def get(self, url, **kwargs):
        return self._get

    def post(self, url, **kwargs):
        self.posted = True
        return self._post


def _login(session):
    client = DwellantClient("a@example.com", "pw", session=session)
    asyncio.run(client.async_login())


@pytest.mark.parametrize("status", [500, 502, 503, 429])
def test_login_page_outage_is_cannot_connect(status):
    session = _FakeSession(_FakeResponse(status, ERROR_HTML))
    with pytest.raises(CannotConnect):
        _login(session)
    assert not session.posted


@pytest.mark.parametrize("status", [500, 502, 503, 429])
def test_sign_in_post_outage_is_cannot_connect(status):
    session = _FakeSession(
        _FakeResponse(200, LOGIN_HTML), _FakeResponse(status, ERROR_HTML)
    )
    with pytest.raises(CannotConnect):
        _login(session)


def test_rejected_credentials_still_invalid_auth():
    # Portal re-renders the sign-in form with 200 and sets no auth cookie.
    session = _FakeSession(
        _FakeResponse(200, LOGIN_HTML), _FakeResponse(200, LOGIN_HTML)
    )
    with pytest.raises(InvalidAuth):
        _login(session)
