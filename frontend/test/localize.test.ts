import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  actionTitle,
  modeTitle,
  setLocalize,
  switchError,
  t,
} from "../src/localize";
import { config } from "./fixtures";

const ROOT = resolve(__dirname, "../../custom_components/switch_manager");
const files = readdirSync(`${ROOT}/translations`);

function flatten(node: any, prefix = ""): Record<string, string> {
  return Object.entries<any>(node).reduce(
    (all, [key, value]) =>
      typeof value === "string"
        ? { ...all, [prefix + key]: value }
        : { ...all, ...flatten(value, `${prefix}${key}.`) },
    {}
  );
}
const read = (file: string) =>
  flatten(JSON.parse(readFileSync(`${ROOT}/translations/${file}`, "utf8")));
const english = read("en.json");

// Stands in for hass.localize, which knows full keys and returns "" otherwise
function use(file: string) {
  const texts = read(file);
  setLocalize((key, values = {}) =>
    (texts[key.replace("component.switch_manager.", "")] ?? "").replace(
      /\{(\w+)\}/g,
      (_match, name) => String(values[name])
    )
  );
}

afterEach(() => setLocalize(undefined));

describe("t", () => {
  it("is English without Home Assistant", () => {
    expect(t("common.save")).toBe("Save");
    expect(t("delete.title_many", { count: 3 })).toBe("Delete 3 switches?");
  });

  it("uses Home Assistant's text", () => {
    use("de.json");
    expect(t("delete.title_many", { count: 3 })).toBe("3 Schalter löschen?");
  });

  it("falls back to English for a missing text", () => {
    setLocalize(() => "");
    expect(t("common.save")).toBe("Save");
  });
});

describe("actionTitle", () => {
  it("leaves English the way the blueprint writes it", () => {
    for (const title of ["press", "press 2x", "press >4x", "hold (released)"]) {
      expect(actionTitle(title)).toBe(title);
    }
  });

  it("translates, also repeated actions", () => {
    use("de.json");
    expect(actionTitle("hold (released)")).toBe("Halten (losgelassen)");
    expect(actionTitle("press >4x")).toBe(">4x Drücken");
    expect(actionTitle("both press 2x")).toBe("2x Beide drücken");
  });

  it("shows unknown names unchanged", () => {
    use("de.json");
    expect(actionTitle("wiggle 2x")).toBe("wiggle 2x");
    expect(actionTitle("Löschen!")).toBe("Löschen!");
  });

  it("knows every name more than one blueprint uses", () => {
    use("de.json");
    const users = new Map<string, number>();
    const dir = `${ROOT}/blueprints`;
    for (const file of readdirSync(dir, { recursive: true }) as string[]) {
      if (!file.endsWith(".yaml")) continue;
      const text = readFileSync(`${dir}/${file}`, "utf8");
      const titles = [...text.matchAll(/^[\s-]*title:\s*(.+?)\s*$/gm)].map((m) =>
        m[1].replace(/^(["'])(.*)\1$/, "$2")
      );
      new Set(titles).forEach((x) => users.set(x, (users.get(x) ?? 0) + 1));
    }
    const shared = [...users].filter(([, n]) => n > 1).map(([title]) => title);
    expect(shared).toContain("press");
    expect(shared.filter((title) => actionTitle(title) === title)).toEqual([]);
  });
});

it("takes script modes from Home Assistant", () => {
  expect(modeTitle("single")).toBe("Single");
  setLocalize((key) => (key.endsWith("modes.single") ? "Einzeln" : ""));
  expect(modeTitle("single")).toBe("Einzeln");
});

describe("switchError", () => {
  it("translates by code", () => {
    use("de.json");
    const broken = config("1", "A", true, {
      _error: "raw",
      _error_code: "buttons_mismatch",
      _error_values: { blueprint: "hue" },
    });
    expect(switchError(broken)).toContain("Blueprint hue");
    expect(switchError(broken)).toContain("Tasten");
  });

  it("shows the raw text for an unknown or missing code", () => {
    expect(switchError(config("1", "A", true, { _error: "raw" }))).toBe("raw");
    expect(
      switchError(config("1", "A", true, { _error: "raw", _error_code: "new" }))
    ).toBe("raw");
    expect(switchError(config("1", "A"))).toBeUndefined();
  });
});

// hassfest only checks the English file of a custom integration
describe.each(files)("translations/%s", (file) => {
  const texts = read(file);
  const placeholders = (text: string) =>
    [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

  it("only has texts that exist in English", () => {
    expect(Object.keys(texts).filter((key) => !(key in english))).toEqual([]);
  });

  // Home Assistant drops a text whose placeholders differ
  it("has the same placeholders", () => {
    for (const [key, text] of Object.entries(texts)) {
      expect(placeholders(text), key).toEqual(placeholders(english[key]));
    }
  });

  // ICU, which Home Assistant formats with, reads '{ as an escape and < as a tag
  it("has nothing ICU would misread", () => {
    expect(Object.values(texts).filter((s) => /'\{|</.test(s))).toEqual([]);
  });
});

it.each(["de", "es", "fr", "it", "nl", "pl"])("%s is complete", (language) => {
  const texts = read(`${language}.json`);
  expect(Object.keys(english).filter((key) => !(key in texts))).toEqual([]);
});
