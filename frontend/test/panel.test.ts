import { afterEach, beforeAll, expect, it as test, vi } from "vitest";
import { t } from "../src/localize";
import { panelResources, settle, speak } from "./fixtures";
import "../src/switch-manager-panel";

// loadHaComponents() drives components only the real Home Assistant has. The
// stub makes it give up at once instead of waiting for its timeout; the panel
// logs that and renders anyway.
beforeAll(() => {
  if (!customElements.get("partial-panel-resolver")) {
    customElements.define("partial-panel-resolver", class extends HTMLElement {});
  }
});

let el: any;
afterEach(async () => {
  el?.remove();
  await speak("en");
});

async function mount(language?: string) {
  vi.spyOn(console, "error").mockImplementation(() => {});
  el = document.createElement("switch-manager-panel");
  Object.assign(el, {
    hass: {
      language,
      // The panel's own strings come over the same websocket as its switches
      callWS: vi.fn(async (message: any) =>
        message.type === "frontend/get_translations"
          ? { resources: panelResources(message.language) }
          : { configs: {} }
      ),
      loadFragmentTranslation: vi.fn(),
      loadBackendTranslation: vi.fn(),
      themes: { darkMode: false },
    },
    panel: { config: { version: "9.9.9", _panel_custom: {} } },
    route: { path: "", prefix: "/switch_manager" },
  });
  document.body.append(el);
  await settle(el);
  return el;
}

test("takes its language from Home Assistant", async () => {
  await mount("it-IT");
  expect(t("common.save")).toBe("Salva");
});

test("stays English for a language that has no catalogue", async () => {
  await mount("ja");
  expect(t("common.save")).toBe("Save");
});

test("follows Home Assistant when the language changes", async () => {
  await mount("en");
  expect(t("common.save")).toBe("Save");
  el.hass = { ...el.hass, language: "it" };
  await settle(el);
  expect(t("common.save")).toBe("Salva");
});

test("shows nothing in the wrong language while the strings are on their way", async () => {
  let answer: (value: unknown) => void = () => {};
  el = document.createElement("switch-manager-panel");
  Object.assign(el, {
    hass: {
      language: "it",
      callWS: (message: any) =>
        message.type === "frontend/get_translations"
          ? new Promise((resolve) => {
              answer = resolve;
            })
          : Promise.resolve({ configs: {} }),
      loadFragmentTranslation: vi.fn(),
      loadBackendTranslation: vi.fn(),
      themes: { darkMode: false },
    },
    panel: { config: { version: "9.9.9", _panel_custom: {} } },
    route: { path: "", prefix: "/switch_manager" },
  });
  vi.spyOn(console, "error").mockImplementation(() => {});
  document.body.append(el);
  await settle(el);
  expect(el.shadowRoot.querySelector(".loading")).toBeTruthy();
  expect(el.shadowRoot.querySelector("switch-manager-index")).toBeNull();
  answer({ resources: panelResources("it") });
  await settle(el);
  expect(el.shadowRoot.querySelector("switch-manager-index")).toBeTruthy();
});
