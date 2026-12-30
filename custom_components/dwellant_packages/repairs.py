"""Repairs platform: one-click restart-required fix flow.

After a deploy copies new backend files, Home Assistant keeps running the OLD
code until restart. The deploy raises a "Restart required" Repairs issue via the
shared service; clicking it opens a confirm form and restarts HA ONLY on submit.
Any other fixable issue (e.g. ``imap_auth_failed``) gets HA's plain
``ConfirmRepairFlow``. Both the issue and the fix flow come from
``ha_deploy_kit.ha``.
"""

from ha_deploy_kit.ha import async_create_fix_flow

__all__ = ["async_create_fix_flow"]
