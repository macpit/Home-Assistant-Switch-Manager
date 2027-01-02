import { afterEach, describe, expect, it as test, vi } from "vitest";
import {
  loadTranslations,
  localize,
  t,
  type TranslationKey,
} from "../src/localize";
import { panelResources, panelStrings, speak } from "./fixtures";

// The strings Home Assistant would serve, read from the files it reads
const italian = panelStrings("it");
const it_ = localize("it", italian);
const en_ = localize("en");

// `t` is module state, so every test puts the panel back to English
afterEach(() => speak("en"));

describe("a key the language does not have", () => {
  test("falls back to the English compiled into the panel", () => {
    expect(localize("it", { "common.cancel": "Annulla" })("common.save")).toBe(
      "Save"
    );
  });

  test("answers with the key itself when nothing has it, never blank", () => {
    expect(it_("nope.not.a.key" as TranslationKey)).toBe("nope.not.a.key");
  });
});

describe("placeholders", () => {
  test("are filled in", () => {
    expect(it_("list.delete_one.text", { name: "Cucina" })).toBe(
      "Cucina verrà eliminato definitivamente."
    );
  });

  test("are left alone when no value is given", () => {
    expect(en_("dialog.help.version")).toBe("Version {version}");
  });

  test("do not mind a value that is a number", () => {
    expect(en_("dialog.blueprint.all", { count: 7 })).toBe("All (7)");
  });
});

describe("plurals", () => {
  test("take the singular only for exactly one", () => {
    expect(it_.plural("bulk.deleted", 1)).toBe("1 switch eliminato");
    expect(it_.plural("bulk.deleted", 2)).toBe("2 switch eliminati");
    expect(it_.plural("bulk.deleted", 0)).toBe("0 switch eliminati");
  });

  test("follow the language's own CLDR categories", () => {
    // Polish puts 3 in "few", which no file has a key for, so the plural falls
    // back to "other" — and Polish has no file, so that is English
    expect(localize("pl").plural("bulk.deleted", 3)).toBe("3 switches deleted");
    // English and Italian put everything but 1 in "other", zero included
    expect(en_.plural("bulk.deleted", 0)).toBe("0 switches deleted");
  });

  test("do not throw on a language tag the runtime does not know", () => {
    expect(localize("zz-ZZ").plural("bulk.deleted", 2)).toBe(
      "2 switches deleted"
    );
  });

  test("still take the other placeholders", () => {
    expect(en_.plural("bulk.failed.deleted", 3, { failed: 1, names: "Bath" })).toBe(
      "1 of 3 switches could not be deleted: Bath"
    );
  });
});

describe("parts", () => {
  test("splits a sentence around its placeholders", () => {
    expect(en_.parts("identifier.hint.event_type", { type: { tag: 1 } })).toEqual(
      ["Event Type: ", { tag: 1 }, ""]
    );
  });

  test("keeps a placeholder nothing was passed for", () => {
    expect(en_.parts("identifier.hint.esphome", {})).toEqual([
      "ESPHome Events: ",
      "{events}",
      "",
    ]);
  });
});

describe("loading the strings from Home Assistant", () => {
  test("asks for its own category and domain", async () => {
    const callWS = vi.fn(async () => ({ resources: {} }));
    await loadTranslations({ language: "it", callWS });
    expect(callWS).toHaveBeenCalledWith({
      type: "frontend/get_translations",
      language: "it",
      category: "config_panel",
      integration: "switch_manager",
    });
  });

  test("switches what t answers", async () => {
    expect(t("common.save")).toBe("Save");
    await speak("it");
    expect(t("common.save")).toBe("Salva");
    expect(t.plural("bulk.enabled", 2)).toBe("2 switch abilitati");
    expect(t.parts("identifier.hint.event_type", { type: "x" })).toEqual([
      "Tipo di evento: ",
      "x",
      "",
    ]);
  });

  test("reads nothing that is not its own", async () => {
    await loadTranslations({
      language: "it",
      callWS: async () => ({
        resources: {
          "component.other_thing.config_panel.common.save": "Nope",
          "component.switch_manager.issues.mismatch.title": "Nope",
          "common.save": "Nope",
        },
      }),
    });
    expect(t("common.save")).toBe("Save");
  });

  test("stays in English when the answer never comes", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    await loadTranslations({
      language: "it",
      callWS: async () => {
        throw new Error("offline");
      },
    });
    expect(t("common.save")).toBe("Save");
    expect(warn).toHaveBeenCalled();
  });

  test("still counts in the language that failed to load", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    // Polish has three forms; with no strings the words are English, but 3 is
    // still not the plural a Polish speaker would read as "many"
    await loadTranslations({
      language: "pl",
      callWS: async () => {
        throw new Error("offline");
      },
    });
    expect(t.plural("bulk.enabled", 3)).toBe("3 switches enabled");
  });

  test("ignores an older answer that arrives late", async () => {
    const answers: ((value: unknown) => void)[] = [];
    const callWS = () => new Promise<any>((r) => answers.push(r));
    const stale = loadTranslations({ language: "it", callWS });
    const current = loadTranslations({ language: "en", callWS });
    answers[1]({ resources: {} });
    answers[0]({ resources: panelResources("it") });
    await Promise.all([stale, current]);
    expect(t("common.save")).toBe("Save");
  });
});
