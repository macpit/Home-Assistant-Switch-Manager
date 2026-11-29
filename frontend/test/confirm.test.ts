import { afterEach, expect, it } from "vitest";
import "../src/dialogs/confirm";
import { settle } from "./fixtures";

let el: any;
afterEach(() => el.remove());

it("lists the affected items as text, never as markup", async () => {
  el = document.createElement("switch-manager-dialog-confirm");
  document.body.append(el);
  el.showDialog({ title: "T", items: ["A", "<b>B</b>"] });
  await settle(el);
  const items = [...el.shadowRoot.querySelectorAll("li")] as HTMLElement[];
  expect(items.map((i) => i.textContent)).toEqual(["A", "<b>B</b>"]);
  expect(el.shadowRoot.querySelector("li b")).toBeNull();
});

it("shows no list without items", async () => {
  el = document.createElement("switch-manager-dialog-confirm");
  document.body.append(el);
  el.showDialog({ title: "T", text: "Sure?" });
  await settle(el);
  expect(el.shadowRoot.querySelector("ul")).toBeNull();
});
