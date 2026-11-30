import { afterEach, describe, expect, it, vi } from "vitest";
import {
  bulkResult,
  needsEnabledChange,
  parseSorting,
  runForEach,
  toListItems,
} from "../src/switch-list";
import { byId, config, speak } from "./fixtures";

describe("toListItems", () => {
  it("maps a switch to a row", () => {
    const [row] = toListItems(byId(config("3", "Kitchen", false)));
    expect(row).toMatchObject({
      switch_id: "3",
      name: "Kitchen",
      enabled: false,
      state: "Disabled",
      service: "Hue",
      type: "Dimmer",
      blueprint_id: "hue-dimmer",
    });
  });

  it("copes with a missing blueprint, where only its id is sent", () => {
    const [row] = toListItems(
      byId(
        config("1", "Old", true, {
          blueprint: "gone",
          valid_blueprint: false,
          _error: "Blueprint not found",
        })
      )
    );
    expect(row).toMatchObject({
      blueprint_id: "gone",
      service: "",
      type: "",
      error: "Blueprint not found",
    });
  });

  it("makes ids strings, as the table compares them as strings", () => {
    const [row] = toListItems({ 7: config(7 as any, "Seven") });
    expect(row.switch_id).toBe("7");
  });

  it("gives rows the table's worker can clone", () => {
    const rows = toListItems(byId(config("1", "A")));
    expect(structuredClone(rows)).toEqual(rows);
  });
});

describe("parseSorting", () => {
  const fallback = { column: "name", direction: "asc" };

  it.each([
    ["nothing stored", null],
    ["broken JSON", "{"],
    ["JSON null", "null"],
    ["an unknown column", '{"column":"nope","direction":"asc"}'],
    ["no direction", '{"column":"type","direction":null}'],
  ])("falls back to the name for %s", (_what, stored) => {
    expect(parseSorting(stored)).toEqual(fallback);
  });

  it("restores what was stored", () => {
    expect(parseSorting('{"column":"type","direction":"desc"}')).toEqual({
      column: "type",
      direction: "desc",
    });
  });

  it("migrates the old enabled column", () => {
    expect(parseSorting('{"column":"enabled","direction":"desc"}')).toEqual({
      column: "state",
      direction: "desc",
    });
  });
});

describe("needsEnabledChange", () => {
  const rows = toListItems(
    byId(config("1", "A", true), config("2", "B", false), config("3", "C", false))
  );

  it("leaves out switches already in that state and unselected ones", () => {
    const ids = (enabled: boolean) =>
      needsEnabledChange(rows, ["1", "2"], enabled).map((r) => r.switch_id);
    expect(ids(true)).toEqual(["2"]);
    expect(ids(false)).toEqual(["1"]);
  });

  it("ignores selected ids that no longer exist", () => {
    expect(needsEnabledChange(rows, ["99"], true)).toEqual([]);
  });
});

describe("runForEach", () => {
  it("runs one after the other", async () => {
    let running = 0;
    let most = 0;
    await runForEach([1, 2, 3], async () => {
      most = Math.max(most, ++running);
      await new Promise((r) => setTimeout(r));
      running--;
    });
    expect(most).toBe(1);
  });

  it("carries on after a failure and returns what failed", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const seen: number[] = [];
    const failed = await runForEach([1, 2, 3], async (n) => {
      seen.push(n);
      if (n === 2) throw new Error("no");
    });
    expect(seen).toEqual([1, 2, 3]);
    expect(failed).toEqual([2]);
  });
});

describe("bulkResult", () => {
  const rows = toListItems(byId(config("1", "A"), config("2", "B")));

  it("counts", () => {
    expect(bulkResult("enabled", 1, [])).toBe("1 switch enabled");
    expect(bulkResult("deleted", 2, [])).toBe("2 switches deleted");
  });

  it("names what failed", () => {
    expect(bulkResult("deleted", 2, [rows[1]])).toBe(
      "1 of 2 switches could not be deleted: B"
    );
  });
});

describe("in Home Assistant's language", () => {
  afterEach(() => speak("en"));

  it("translates the state the column sorts on", async () => {
    await speak("it");
    expect(toListItems(byId(config("1", "A", false)))[0].state).toBe(
      "Disabilitato"
    );
  });

  it("translates what a bulk action reports", async () => {
    await speak("it");
    const rows = toListItems(byId(config("1", "A"), config("2", "B")));
    expect(bulkResult("deleted", 1, [])).toBe("1 switch eliminato");
    expect(bulkResult("enabled", 2, [])).toBe("2 switch abilitati");
    expect(bulkResult("deleted", 2, [rows[1]])).toBe(
      "Impossibile eliminare 1 switch su 2: B"
    );
  });
});
