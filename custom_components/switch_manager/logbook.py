"""Describe Switch Manager events for the logbook."""

from collections.abc import Callable
from typing import Any

from homeassistant.components.logbook import (
    LOGBOOK_ENTRY_CONTEXT_ID,
    LOGBOOK_ENTRY_MESSAGE,
    LOGBOOK_ENTRY_NAME,
)
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN, EVENT_ACTION_TRIGGERED, NAME


def describe_action_triggered(data: dict[str, Any]) -> tuple[str, str]:
    """Name and message for an action_triggered event."""
    switch = data.get('name') or data.get('switch_id') or ''
    message = f"button {data.get('button', '?')} {data.get('action') or 'action'}"
    return f"{NAME}: {switch}".rstrip(': '), message


@callback
def async_describe_events(
    hass: HomeAssistant,
    async_describe_event: Callable[[str, str, Callable[[Any], dict[str, Any]]], None],
) -> None:
    """Describe logbook events."""

    @callback
    def async_describe_logbook_event(event) -> dict[str, Any]:
        name, message = describe_action_triggered(event.data)
        return {
            LOGBOOK_ENTRY_NAME: name,
            LOGBOOK_ENTRY_MESSAGE: message,
            LOGBOOK_ENTRY_CONTEXT_ID: event.context_id,
        }

    async_describe_event(DOMAIN, EVENT_ACTION_TRIGGERED, async_describe_logbook_event)
