import type { SwitchConfig } from "../src/types";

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
