// The panel's own texts. They live in translations/<language>.json under
// "config_panel", where Home Assistant loads them like those of any other
// integration and fills gaps with English. English is also compiled in, for
// when Home Assistant cannot deliver them and for the unit tests.
import type { HomeAssistant, SwitchConfig } from "./types";
import translations from "../../custom_components/switch_manager/translations/en.json";

type Keys<T> = {
  [K in keyof T & string]: T[K] extends string ? K : `${K}.${Keys<T[K]>}`;
}[keyof T & string];
export type TranslationKey = Keys<typeof translations.config_panel>;
export type Values = Record<string, string | number>;
type Localize = HomeAssistant["localize"];

const PREFIX = "component.switch_manager.config_panel.";

let localize: Localize | undefined;

export function setLocalize(func: Localize | undefined): void {
  localize = func;
}

function english(key: string): string | undefined {
  const text = key
    .split(".")
    .reduce((node: any, part) => node?.[part], translations.config_panel);
  return typeof text === "string" ? text : undefined;
}

function lookup(key: string, values: Values = {}): string | undefined {
  return (
    localize?.(PREFIX + key, values) ||
    english(key)?.replace(/\{(\w+)\}/g, (match, name) =>
      name in values ? String(values[name]) : match
    )
  );
}

export function t(key: TranslationKey, values?: Values): string {
  return lookup(key, values) ?? key;
}

// The name a blueprint gives an action, for display only: events, templates and
// the release detection all rely on the original. Names without a translation
// are shown the way the blueprint writes them.
export function actionTitle(title: string): string {
  const translate = (name: string) =>
    lookup(
      `action.${name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_|_$/g, "")}`
    );
  const direct = translate(title);
  if (direct) return direct;
  // "press 2x" is made from "press", so not every count needs its own text
  const [, name, times] = /^(.+) (>?\d+)x$/.exec(title) ?? [];
  const action = name && translate(name);
  return action ? t("action_repeated", { action, times }) : title;
}

// Home Assistant's own words for the script modes, as in its automation editor
export function modeTitle(mode: string): string {
  return (
    localize?.(`ui.panel.config.automation.editor.modes.${mode}`) ||
    mode.charAt(0).toUpperCase() + mode.slice(1)
  );
}

// Why a switch does not work. The backend sends a code next to its English text.
export function switchError(config: SwitchConfig): string | undefined {
  const text =
    config._error_code &&
    lookup(`error.${config._error_code}`, config._error_values);
  return text || config._error;
}
