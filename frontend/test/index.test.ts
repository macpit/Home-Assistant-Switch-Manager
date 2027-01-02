import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render } from "lit";
import { byId, config, settle } from "./fixtures";
import { setLocalize } from "../src/localize";
import "../src/switch-manager-index";

// The table is Home Assistant's, so it is replaced by a stub that has HA's
// property and attribute names. The fallback tests run before it exists.
class TableStub extends HTMLElement {
  clearSelection = vi.fn();
}
const defineTable = () => {
  if (!customElements.get("hass-tabs-subpage-data-table")) {
    customElements.define("hass-tabs-subpage-data-table", TableStub);
  }
};

let el: any;
let callWS: ReturnType<typeof vi.fn>;
let configs: Record<string, any>;
let failing: Set<string>;
let toasts: string[];
let dialogs: any[];

const calls = (type: string) =>
  callWS.mock.calls
    .map(([msg]) => msg)
    .filter((msg) => msg.type === `switch_manager/${type}`);
const table = () => el.shadowRoot.querySelector("hass-tabs-subpage-data-table");

function cell(column: string, id: string): HTMLElement {
  const div = document.createElement("div");
  const row = table().data.find((r: any) => r.switch_id === id);
  render(table().columns[column].template(row), div);
  return div;
}

async function bulk(value: string) {
  el.shadowRoot
    .querySelector("ha-dropdown")
    .dispatchEvent(new CustomEvent("wa-select", { detail: { item: { value } } }));
  await settle(el);
}

async function select(...ids: string[]) {
  table().dispatchEvent(
    new CustomEvent("selection-changed", { detail: { value: ids } })
  );
  await settle(el);
}

async function mount(props: Record<string, unknown> = {}) {
  el = document.createElement("switch-manager-index");
  Object.assign(el, {
    hass: { callWS },
    panel: { config: { version: "9.9.9", documentation: "https://docs" } },
    route: { path: "", prefix: "/switch_manager" },
    ...props,
  });
  el.addEventListener("hass-notification", (e: any) =>
    toasts.push(e.detail.message)
  );
  el.addEventListener("show-dialog", (e: any) => dialogs.push(e.detail));
  document.body.append(el);
  await settle(el);
}

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(console, "error").mockImplementation(() => {});
  toasts = [];
  dialogs = [];
  failing = new Set();
  configs = byId(
    config("1", "Kitchen", true),
    config("2", "Bath", false),
    config("3", "Attic", true)
  );
  callWS = vi.fn(async (msg: any) => {
    if (failing.has(msg.config_id)) throw new Error("Backend says no");
    if (msg.type === "switch_manager/configs") {
      return { configs: structuredClone(configs) };
    }
    if (msg.type === "switch_manager/config/enabled") {
      configs[msg.config_id].enabled = msg.enabled;
      return { enabled: msg.enabled };
    }
    if (msg.type === "switch_manager/config/delete") {
      delete configs[msg.config_id];
    }
    return {};
  });
});

afterEach(() => {
  el?.remove();
  setLocalize(undefined);
});

describe("without Home Assistant's table", () => {
  it("still lists every switch, sorted by name", async () => {
    await mount();
    const names = [...el.shadowRoot.querySelectorAll(".row .name")].map(
      (n: any) => n.textContent.trim()
    );
    expect(names).toEqual(["Attic", "Bath", "Kitchen"]);
    expect(el.shadowRoot.querySelector("switch-manager-fab")).toBeTruthy();
    expect(el.shadowRoot.querySelector("ha-menu-button")).toBeTruthy();
  });
});

describe("with Home Assistant's table", () => {
  beforeEach(async () => {
    defineTable();
    await mount();
  });

  it("sets the properties the table really has", () => {
    expect(table()).toMatchObject({
      mainPage: true,
      hasFab: true,
      selectable: true,
      clickable: true,
      id: "switch_id",
    });
    expect(table().data).toHaveLength(3);
  });

  it("keeps the columns stable between renders", async () => {
    const before = table().columns;
    el.narrow = true;
    await settle(el);
    expect(table().columns).toBe(before);
  });

  it("rebuilds the texts when the translations change", async () => {
    const german: Record<string, string> = {
      "component.switch_manager.config_panel.common.disabled": "Deaktiviert",
      "component.switch_manager.config_panel.list.type": "Typ",
    };
    const localize = (key: string) => german[key] ?? "";
    setLocalize(localize);
    el.hass = { callWS, localize };
    await settle(el);
    expect(table().columns.type.title).toBe("Typ");
    expect(table().data.find((r: any) => r.switch_id === "2").state).toBe(
      "Deaktiviert"
    );
  });

  it("opens a switch on row click", () => {
    const push = vi.spyOn(history, "pushState");
    table().dispatchEvent(new CustomEvent("row-click", { detail: { id: "2" } }));
    expect(push).toHaveBeenCalledWith(null, "", "/switch_manager/edit/2");
  });

  it("remembers the sorting", () => {
    table().dispatchEvent(
      new CustomEvent("sorting-changed", {
        detail: { column: "type", direction: "desc" },
      })
    );
    expect(JSON.parse(localStorage.getItem("switchManagerSort")!)).toEqual({
      column: "type",
      direction: "desc",
    });
  });

  describe("state toggle", () => {
    const flip = async (id: string, checked: boolean) => {
      const toggle = cell("state", id).querySelector("ha-switch") as any;
      toggle.checked = checked;
      toggle.dispatchEvent(new Event("change"));
      return toggle;
    };

    it("sends the state the control shows", async () => {
      await flip("2", true);
      await settle(el);
      expect(calls("config/enabled")).toEqual([
        { type: "switch_manager/config/enabled", enabled: true, config_id: "2" },
      ]);
      expect(toasts).toEqual(["Switch Enabled"]);
    });

    it("is locked while the request runs", async () => {
      const toggle = await flip("2", true);
      expect(toggle.disabled).toBe(true);
      await settle(el);
      expect(toggle.disabled).toBe(false);
    });

    it("goes back when the change fails", async () => {
      failing.add("2");
      const toggle = await flip("2", true);
      await settle(el);
      expect(toggle.checked).toBe(false);
      expect(toggle.disabled).toBe(false);
      expect(toasts).toEqual(["Backend says no"]);
    });

    it("does not open the row", () => {
      const host = cell("state", "1");
      const onClick = vi.fn();
      host.addEventListener("click", onClick);
      host
        .querySelector("ha-switch")!
        .dispatchEvent(new Event("click", { bubbles: true }));
      expect(onClick).not.toHaveBeenCalled();
    });
  });

  describe("bulk actions", () => {
    it("disables only what is enabled", async () => {
      await select("1", "2", "3");
      await bulk("disable");
      expect(calls("config/enabled").map((c) => c.config_id)).toEqual(["1", "3"]);
      expect(toasts).toEqual(["Switches disabled: 2"]);
    });

    it("clears the selection and reloads", async () => {
      await select("1");
      await bulk("disable");
      expect(table().clearSelection).toHaveBeenCalled();
      expect(table().selected).toBe(0);
      expect(
        table().data.find((r: any) => r.switch_id === "1").enabled
      ).toBe(false);
    });

    it("names the ones that failed and does the others", async () => {
      failing.add("1");
      await select("1", "3");
      await bulk("disable");
      expect(configs["3"].enabled).toBe(false);
      expect(toasts).toEqual([
        "1 of 2 could not be disabled: Kitchen",
      ]);
    });

    it("asks before deleting and names the switches", async () => {
      await select("1", "2");
      await bulk("delete");
      expect(calls("config/delete")).toEqual([]);
      expect(dialogs[0].dialogParams).toMatchObject({
        title: "Delete 2 switches?",
        items: ["Kitchen", "Bath"],
        destructive: true,
      });
    });

    it("deletes what was confirmed, even if the selection changed", async () => {
      await select("1", "2");
      await bulk("delete");
      await select("3");
      dialogs[0].dialogParams.confirm();
      await settle(el);
      expect(Object.keys(configs)).toEqual(["3"]);
      expect(toasts).toEqual(["Switches deleted: 2"]);
    });

    it("does nothing without a selection", async () => {
      await bulk("delete");
      expect(dialogs).toEqual([]);
    });
  });

  it("ignores an older answer that arrives late", async () => {
    const answers: ((v: unknown) => void)[] = [];
    callWS.mockImplementation(() => new Promise((r) => answers.push(r)));
    el._populateSwitches();
    el._populateSwitches();
    answers[1]({ configs: byId(config("8", "New")) });
    answers[0]({ configs: byId(config("9", "Stale")) });
    await settle(el);
    expect(table().data.map((r: any) => r.name)).toEqual(["New"]);
  });

  it("shows service, type and state below the name when narrow", async () => {
    el.narrow = true;
    await settle(el);
    expect(cell("name", "2").textContent).toContain("Hue · Dimmer · Disabled");
    expect(cell("name", "1").textContent).not.toContain("Disabled");
  });

  it("shows no second line when wide", () => {
    expect(cell("name", "2").textContent!.trim()).toBe("Bath");
  });

  it("passes version and documentation to the help dialog", async () => {
    el.shadowRoot.querySelector(".toolbar-actions ha-icon-button").click();
    expect(dialogs[0].dialogParams).toEqual({
      version: "9.9.9",
      documentation: "https://docs",
    });
  });
});

it("reports when the switches cannot be loaded", async () => {
  defineTable();
  callWS.mockRejectedValue(new Error("offline"));
  await mount();
  expect(toasts).toEqual(["offline"]);
});
