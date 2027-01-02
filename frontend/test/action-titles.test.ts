// What a blueprint calls a button action is data, in English, and templates
// match on it (`data.button_last_state[0].title == 'hold'`), so it is only
// translated for display. These tests read the blueprints that ship with the
// integration, so the Italian table cannot drift away from the vocabulary the
// README's title naming convention describes.
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it as test } from "vitest";
import { actionSlug, localize } from "../src/localize";
import { INTEGRATION, panelStrings, settle, speak } from "./fixtures";

const italian = panelStrings("it");
const it_ = localize("it", italian);

// The vocabulary the Italian file carries, by the slug each title is under
const VOCABULARY = new Set(
  Object.keys(italian)
    .filter((key) => key.startsWith("action."))
    .map((key) => key.slice("action.".length))
);

const BLUEPRINTS = `${INTEGRATION}/blueprints`;

/** Every action title in the shipped blueprints, with the files that use it */
function shippedTitles(): Map<string, Set<string>> {
  const found = new Map<string, Set<string>>();
  for (const file of readdirSync(BLUEPRINTS).filter((f) => f.endsWith(".yaml"))) {
    const yaml = readFileSync(`${BLUEPRINTS}/${file}`, "utf8");
    for (const line of yaml.split("\n")) {
      const match = /^\s*-?\s*title:\s*(.+?)\s*$/.exec(line);
      if (!match) continue;
      const title = match[1].replace(/^["']|["']$/g, "").toLowerCase();
      (found.get(title) ?? found.set(title, new Set()).get(title)!).add(file);
    }
  }
  return found;
}

describe("the table", () => {
  test.each([
    ["press", "pressione"],
    ["hold", "pressione lunga"],
    ["hold (released)", "pressione lunga (rilascio)"],
    ["init", "init"],
    ["rotate left", "rotazione a sinistra"],
  ])("translates %s", (title, expected) => {
    expect(it_.action(title)).toBe(expected);
  });

  test("does not mind the case or stray spaces", () => {
    expect(it_.action("  Hold (Released) ")).toBe("pressione lunga (rilascio)");
  });
});

describe("the repeat count", () => {
  test.each([
    ["press 2x", "pressione 2x"],
    ["press 5x", "pressione 5x"],
    // The count is the one open-ended part of the convention
    ["press 9x", "pressione 9x"],
    ["press >4x", "pressione >4x"],
  ])("%s keeps its count", (title, expected) => {
    expect(it_.action(title)).toBe(expected);
  });
});

describe("the both / either prefix", () => {
  test.each([
    ["both press", "pressione (entrambi)"],
    ["both press 3x", "pressione 3x (entrambi)"],
    ["both hold", "pressione lunga (entrambi)"],
    ["both init", "init (entrambi)"],
    ["either hold", "pressione lunga (uno dei due)"],
  ])("%s becomes %s", (title, expected) => {
    expect(it_.action(title)).toBe(expected);
  });
});

describe("a title no table knows", () => {
  test("is shown exactly as the blueprint wrote it", () => {
    expect(it_.action("squeeze twice")).toBe("squeeze twice");
    expect(it_.action("Squeeze")).toBe("Squeeze");
    expect(it_.action("both squeeze")).toBe("both squeeze");
    expect(it_.action("squeeze 2x")).toBe("squeeze 2x");
  });

  test("is every title, in a language with no table of its own", () => {
    expect(localize("en").action("hold")).toBe("hold");
    expect(localize("de").action("press 2x")).toBe("press 2x");
  });
});

describe("against the blueprints that ship with the integration", () => {
  const titles = shippedTitles();

  test("finds the vocabulary where it is expected", () => {
    expect(titles.size).toBeGreaterThan(50);
    expect(titles.get("press")!.size).toBeGreaterThan(100);
  });

  // A word only one blueprint uses is not yet vocabulary: it falls back to
  // English, so a new blueprint never has to wait for a translation.
  test("translates every title more than one blueprint uses", () => {
    // "init" is a keyword the convention keeps as it is, so a translation that
    // reads the same as the English counts as covered when the table names it
    const covered = (title: string) =>
      VOCABULARY.has(actionSlug(title)) || it_.action(title) !== title;
    const shared = [...titles]
      .filter(([, files]) => files.size > 1)
      .map(([title]) => title);
    expect(shared.filter((title) => !covered(title))).toEqual([]);
  });

  test("has no entry for a title no blueprint uses any more", () => {
    const affixes = ["both", "either"];
    const shipped = new Set([...titles.keys()].map(actionSlug));
    const dead = [...VOCABULARY].filter(
      (slug) => !affixes.includes(slug) && !shipped.has(slug)
    );
    expect(dead).toEqual([]);
  });
});

describe("the tab strip", () => {
  test("shows the translated titles, not the blueprint's own", async () => {
    await import("../src/switch-manager-button-actions");
    await speak("it");
    const el: any = document.createElement("switch-manager-button-actions");
    el.blueprint_actions = [
      { title: "press", conditions: [] },
      { title: "press 2x", conditions: [] },
      { title: "hold", conditions: [] },
      { title: "hold (released)", conditions: [] },
      { title: "init", conditions: [] },
    ];
    el.config_actions = [];
    document.body.append(el);
    await settle(el);
    const tabs = [...el.shadowRoot.querySelectorAll(".tab .title")].map(
      (t: any) => t.textContent.trim()
    );
    expect(tabs).toEqual([
      "pressione",
      "pressione 2x",
      "pressione lunga",
      "pressione lunga (rilascio)",
      "init",
    ]);
    // The init marker still keys off the blueprint's own wording
    expect(el.shadowRoot.querySelector(".init-icon")).toBeTruthy();
    el.remove();
    await speak("en");
  });
});
