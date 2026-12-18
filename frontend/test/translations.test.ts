// The integration's translation files, against the rules Home Assistant holds
// them to: hassfest validates `translations/en.json` of a custom integration,
// and at runtime the core drops a translated string whose placeholders do not
// match the English one. Both are checked here so neither waits for CI or for
// a user to notice a string that silently went missing.
import { readdirSync } from "node:fs";
import { describe, expect, it as test } from "vitest";
import { actionSlug } from "../src/localize";
import { INTEGRATION, panelStrings, translationFile } from "./fixtures";

const LANGUAGES = readdirSync(`${INTEGRATION}/translations`)
  .filter((file) => file.endsWith(".json"))
  .map((file) => file.replace(/\.json$/, ""));

// script/hassfest/translations.py
const KEY = /^(?!.+[_-]{2})(?![_-])[a-z0-9-_]+(?<![_-])$/;
const URL = /(((ftp|ftps|scp|http|https|mqtt|mqtts|socket|socks5):\/\/|www\.)[a-z0-9]+([\-.]{1}[a-z0-9]+)*\.[a-z]{2,5}(:[0-9]{1,5})?(\/.*)?)/i;
const SINGLE_QUOTED = /'\{\w+\}'/;
const HTML = /<[a-z][\s\S]*?>/i;
const TOKEN = /\{([^{}]*)\}/g;

const tokens = (value: string) =>
  [...value.matchAll(TOKEN)].map((match) => match[1]).sort();

/** Every string in a file, by its dotted path */
function strings(language: string): Record<string, string> {
  const out: Record<string, string> = {};
  const walk = (node: Record<string, unknown>, prefix: string) => {
    for (const [key, value] of Object.entries(node)) {
      const path = prefix ? `${prefix}.${key}` : key;
      if (typeof value === "string") out[path] = value;
      else walk(value as Record<string, unknown>, path);
    }
  };
  walk(translationFile(language), "");
  return out;
}

test("there is a file for English and one for Italian", () => {
  expect(LANGUAGES.sort()).toEqual(["en", "it"]);
});

describe.each(LANGUAGES)("%s.json", (language) => {
  const all = Object.entries(strings(language));

  test("has keys Home Assistant accepts", () => {
    const bad = all
      .flatMap(([path]) => path.split(".").map((segment) => [path, segment]))
      .filter(([, segment]) => !KEY.test(segment))
      .map(([path, segment]) => `${path}: ${segment}`);
    expect(bad).toEqual([]);
  });

  test("has values Home Assistant accepts", () => {
    const problems: string[] = [];
    for (const [path, value] of all) {
      if (HTML.test(value)) problems.push(`${path}: HTML`);
      if (SINGLE_QUOTED.test(value)) problems.push(`${path}: single-quoted placeholder`);
      if (URL.test(value)) problems.push(`${path}: URL`);
      if (value !== value.trim()) problems.push(`${path}: padded with spaces`);
      for (const name of tokens(value)) {
        if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) {
          problems.push(`${path}: {${name}} is not an identifier`);
        }
      }
      // ICU MessageFormat, which hass.localize runs every value through, reads
      // an apostrophe before a brace as an escape and would print the
      // placeholder instead of filling it in.
      if (/'\s*\{/.test(value)) problems.push(`${path}: apostrophe before a placeholder`);
    }
    expect(problems).toEqual([]);
  });

  test("keeps the panel's strings under config_panel", () => {
    expect(Object.keys(panelStrings(language)).length).toBeGreaterThan(100);
  });

  test("still carries the repair issue", () => {
    expect(tokens(translationFile(language).issues.mismatch.title)).toEqual([
      "name",
    ]);
  });
});

describe("Italian", () => {
  const english = panelStrings("en");
  const italian = panelStrings("it");

  test("translates every English string", () => {
    const missing = Object.keys(english).filter((key) => !italian[key]);
    expect(missing).toEqual([]);
  });

  test("keeps the placeholders of every string, which the core checks too", () => {
    const wrong = Object.keys(english).filter(
      (key) => String(tokens(italian[key])) !== String(tokens(english[key]))
    );
    expect(wrong).toEqual([]);
  });

  test("adds only the blueprint action vocabulary of its own", () => {
    const extra = Object.keys(italian).filter(
      (key) => !(key in english) && !key.startsWith("action.")
    );
    expect(extra).toEqual([]);
    expect(
      Object.keys(italian).filter((key) => key.startsWith("action."))
    ).not.toEqual([]);
  });

  test("names each action by the slug of the title a blueprint writes", () => {
    expect(actionSlug("hold (released)")).toBe("hold_released");
    expect(actionSlug("rotate anti-clockwise start")).toBe(
      "rotate_anti_clockwise_start"
    );
    expect(italian[`action.${actionSlug("hold (released)")}`]).toBe(
      "pressione lunga (rilascio)"
    );
  });
});

test("English leaves the action titles to the blueprints", () => {
  // A blueprint writes them in English already, so there is nothing to say
  expect(
    Object.keys(panelStrings("en")).filter((key) => key.startsWith("action."))
  ).toEqual([]);
});
