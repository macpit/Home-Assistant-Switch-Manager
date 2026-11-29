import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { menuPosition } from "../src/switch-manager-menu";
import { settle } from "./fixtures";

describe("menuPosition", () => {
  const viewport = { width: 1000, height: 600 };
  const menu = { width: 200, height: 150 };
  const trigger = (left: number, top: number) => ({
    left,
    right: left + 48,
    top,
    bottom: top + 48,
  });

  it("opens below, aligned to the trigger", () => {
    expect(menuPosition(trigger(900, 100), menu, viewport, "left")).toEqual({
      left: 748,
      top: 148,
    });
    expect(menuPosition(trigger(100, 100), menu, viewport, "right")).toEqual({
      left: 100,
      top: 148,
    });
  });

  it("opens above when there is no room below", () => {
    expect(menuPosition(trigger(900, 540), menu, viewport, "left").top).toBe(390);
  });

  it("stays inside the viewport", () => {
    expect(menuPosition(trigger(0, 100), menu, viewport, "left").left).toBe(8);
    expect(menuPosition(trigger(990, 100), menu, viewport, "right").left).toBe(792);
    expect(
      menuPosition(trigger(0, 50), menu, { width: 1000, height: 120 }, "left").top
    ).toBe(8);
  });
});

describe("switch-manager-menu", () => {
  let a: any;
  let b: any;

  const menu = () => {
    const el = document.createElement("switch-manager-menu") as any;
    el.innerHTML = `<div class="menu-item" id="one">One</div><div class="menu-item" id="off" disabled>Off</div>`;
    document.body.append(el);
    return el;
  };
  const trigger = (el: any) => {
    el.shadowRoot.querySelector("ha-icon-button").click();
    return settle(el);
  };

  beforeEach(async () => {
    a = menu();
    b = menu();
    await settle(a);
    await settle(b);
  });
  afterEach(() => {
    a.remove();
    b.remove();
  });

  it("opens and closes with the trigger", async () => {
    await trigger(a);
    expect(a._open).toBe(true);
    await trigger(a);
    expect(a._open).toBe(false);
  });

  it("closes when another one opens", async () => {
    await trigger(a);
    await trigger(b);
    expect([a._open, b._open]).toEqual([false, true]);
  });

  it("closes on Escape, outside click, scroll and resize", async () => {
    for (const close of [
      () => document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })),
      () => document.body.click(),
      () => window.dispatchEvent(new Event("scroll")),
      () => window.dispatchEvent(new Event("resize")),
    ]) {
      await trigger(a);
      expect(a._open).toBe(true);
      close();
      await settle(a);
      expect(a._open).toBe(false);
    }
  });

  it("runs an item without the click reaching the row", async () => {
    const item = vi.fn();
    const row = vi.fn();
    a.querySelector("#one").addEventListener("click", item);
    document.body.addEventListener("click", row);
    await trigger(a);
    a.querySelector("#one").click();
    document.body.removeEventListener("click", row);
    expect(item).toHaveBeenCalledOnce();
    expect(row).not.toHaveBeenCalled();
    expect(a._open).toBe(false);
  });

  it("stays open on a disabled item", async () => {
    await trigger(a);
    a.querySelector("#off").click();
    expect(a._open).toBe(true);
  });

  it("leaves no listeners behind when removed while open", async () => {
    const remove = vi.spyOn(document, "removeEventListener");
    await trigger(a);
    a.remove();
    expect(remove.mock.calls.map(([type]) => type)).toEqual(
      expect.arrayContaining(["click", "keydown"])
    );
  });
});
