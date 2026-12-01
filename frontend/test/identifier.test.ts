// The identifier dialog is where a translated sentence has markup in the middle
// of it, so it goes through `t.parts`. These tests render it for real.
import { afterEach, beforeEach, describe, expect, it as test, vi } from "vitest";
import "../src/dialogs/identifier-auto-discovery";
import { settle, speak } from "./fixtures";

let el: any;
let host: any;

beforeEach(() => {
  host = document.createElement("div");
  host.hass = {
    connection: { subscribeMessage: vi.fn(async () => () => {}) },
    callWS: vi.fn(async () => ({ instances: ["zigbee2mqtt", "z2m-attic"] })),
  };
  document.body.append(host);
});

afterEach(async () => {
  host?.remove();
  await speak("en");
});

async function open(blueprint: any, params: Record<string, unknown> = {}) {
  el = document.createElement("switch-manager-dialog-identifier-auto-discovery");
  host.append(el);
  el.showDialog({ blueprint, ...params });
  await settle(el);
  return el;
}

const text = () => el.shadowRoot.textContent.replace(/\s+/g, " ").trim();
const hint = () =>
  [...el.shadowRoot.querySelectorAll(".identifier-ref")]
    .map((d: any) => d.textContent.replace(/\s+/g, " ").trim())
    .join(" | ");

describe("in English", () => {
  test("names the event type and links the event tool", async () => {
    await open({ id: "hue", event_type: "hue_event" });
    expect(hint()).toContain("Event Type: hue_event");
    expect(el.shadowRoot.querySelector(".identifier-ref b").textContent).toBe(
      "hue_event"
    );
  });
});

describe("in Italian", () => {
  beforeEach(() => speak("it"));

  test("keeps the markup in the middle of a translated sentence", async () => {
    await open({ id: "matter", event_type: "event_entity" });
    expect(hint()).toContain(
      "L'identificativo è il campo ID dispositivo del telecomando in Home Assistant; vengono usate le sue entità event.*"
    );
    expect(el.shadowRoot.querySelector(".identifier-ref b").textContent).toBe(
      "ID dispositivo"
    );
    expect(el.shadowRoot.querySelector(".identifier-ref code").textContent).toBe(
      "event.*"
    );
    expect(hint()).toContain("Dispositivi");
  });

  test("names the ESPHome events", async () => {
    await open({
      id: "sonoff",
      event_type: "esphome",
      esphome_events: ["switch_click", "switch_long_press"],
    });
    expect(hint()).toContain("Eventi ESPHome: switch_click, switch_long_press");
  });

  test("lists the Zigbee2MQTT instances it listens on", async () => {
    await open({
      id: "z2m-switch",
      event_type: "mqtt",
      is_zigbee2mqtt: true,
      mqtt_topic_format: "zigbee2mqtt/+/action",
    });
    expect(text()).toContain("Istanza Zigbee2MQTT");
    expect(text()).toContain("Tutte (2 trovate)");
    expect(text()).toContain("Base topic personalizzato...");
    expect(hint()).toContain(
      "Topic MQTT di discovery: zigbee2mqtt/+/action, z2m-attic/+/action"
    );
  });

  test("explains why a switch cannot be saved without an identifier", async () => {
    await open({ id: "hue", event_type: "hue_event" }, { required: true });
    expect(text()).toContain(
      "Uno switch ha bisogno di un identificativo prima di poter essere salvato"
    );
  });

  test("refuses an empty identifier with a translated reason", async () => {
    await open({ id: "hue", event_type: "hue_event" });
    el._save();
    await settle(el);
    expect(el.shadowRoot.querySelector(".error").textContent.trim()).toBe(
      "Inserisci un identificativo, oppure premi un pulsante sullo switch e selezionalo qui sotto."
    );
  });
});
