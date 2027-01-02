import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { loadTranslations } from "../src/localize";
import type { SwitchConfig } from "../src/types";

// Run from frontend/ by `npm test`, from the repo root by a CI that does not
export const INTEGRATION = [
  "../custom_components/switch_manager",
  "custom_components/switch_manager",
]
  .map((path) => resolve(process.cwd(), path))
  .find(existsSync)!;

function flattenStrings(
  node: Record<string, unknown>,
  prefix = ""
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(node)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") out[path] = value;
    else Object.assign(out, flattenStrings(value as Record<string, unknown>, path));
  }
  return out;
}

/** A shipped translation file, read whole */
export function translationFile(language: string): Record<string, any> {
  return JSON.parse(
    readFileSync(`${INTEGRATION}/translations/${language}.json`, "utf8")
  );
}

/** Its `config_panel` section, flattened the way Home Assistant flattens it */
export function panelStrings(language: string): Record<string, string> {
  return flattenStrings(translationFile(language).config_panel ?? {});
}

const PREFIX = "component.switch_manager.config_panel.";

/**
 * What `frontend/get_translations` answers: English with the language laid over
 * it. As in Home Assistant, a region falls back to its language and a language
 * with no file of its own to English.
 */
export function panelResources(language?: string): Record<string, string> {
  const tag = (language || "en").toLowerCase().replace(/_/g, "-");
  const file = [tag, tag.split("-")[0]].find((name) =>
    existsSync(`${INTEGRATION}/translations/${name}.json`)
  );
  const merged = { ...panelStrings("en"), ...(file ? panelStrings(file) : {}) };
  return Object.fromEntries(
    Object.entries(merged).map(([key, value]) => [PREFIX + key, value])
  );
}

/** Puts the panel into `language`, by the load Home Assistant's answer drives */
export function speak(language: string): Promise<void> {
  // English is compiled in, so it needs no answer at all
  return loadTranslations(
    language === "en"
      ? { language }
      : { language, callWS: async () => ({ resources: panelResources(language) }) }
  );
}

export function config(
  id: string,
  name: string,
  enabled = true,
  extra: Record<string, unknown> = {}
): SwitchConfig {
  return {
    id,
    name,
    enabled,
    identifier: "x",
    blueprint: {
      id: "hue-dimmer",
      name: "Dimmer",
      service: "Hue",
      has_image: true,
    },
    valid_blueprint: true,
    is_mismatch: false,
    rotate: 0,
    buttons: [],
    ...extra,
  } as unknown as SwitchConfig;
}

export function byId(...configs: SwitchConfig[]) {
  return Object.fromEntries(configs.map((c) => [String(c.id), c]));
}

// Lets pending promises and Lit updates finish
export async function settle(el?: { updateComplete: Promise<unknown> }) {
  for (let i = 0; i < 5; i++) {
    await new Promise((r) => setTimeout(r));
    await el?.updateComplete;
  }
}
