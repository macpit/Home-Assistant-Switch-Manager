// Lightweight overflow menu — replaces HA's legacy ha-button-menu/mwc-list-item,
// which current HA no longer auto-loads. Trigger uses ha-icon-button + ha-svg-icon
// (both reliably available); the surface and items are our own, so this never
// drifts with HA. Items are provided via the default slot as .menu-item elements.
//
// The surface is a popover, so it is drawn above everything else. Inside
// ha-data-table an absolutely positioned one would end up under the next rows.
// Browsers without the popover API keep the absolute positioning.
import { LitElement, html, css, nothing, type PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { t } from "./localize";

const mdiDotsVertical =
  "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";

const MARGIN = 8;

type Size = { width: number; height: number };

/** Below the trigger, above it when there is no room, always inside the viewport */
export function menuPosition(
  trigger: { left: number; right: number; top: number; bottom: number },
  menu: Size,
  viewport: Size,
  align: "left" | "right"
): { left: number; top: number } {
  const left = align === "left" ? trigger.right - menu.width : trigger.left;
  const fitsBelow = trigger.bottom + menu.height <= viewport.height - MARGIN;
  const top = fitsBelow ? trigger.bottom : trigger.top - menu.height;
  return {
    left: Math.max(
      MARGIN,
      Math.min(left, viewport.width - menu.width - MARGIN)
    ),
    top: Math.max(MARGIN, top),
  };
}

@customElement("switch-manager-menu")
export class SwitchManagerMenu extends LitElement {
  @property() path: string = mdiDotsVertical;
  /** Falls back to the translated "Menu" when the caller names none */
  @property() label = "";
  /** "left" aligns the surface to the trigger's right edge (default), "right" to the left edge */
  @property() align: "left" | "right" = "left";
  @state() private _open = false;

  @query(".surface") private _surface!: HTMLElement;

  // Only one menu is open at a time: the trigger swallows its click, so the
  // document listener of another open menu would not notice it.
  private static _current?: SwitchManagerMenu;

  private _onDocClick = (e: MouseEvent) => {
    if (!e.composedPath().includes(this)) this._close();
  };
  private _onKeydown = (e: KeyboardEvent) => {
    if (e.key === "Escape") this._close();
  };
  // The popover does not move along with the page
  private _onScroll = (e: Event) => {
    if (!e.composedPath().includes(this._surface)) this._close();
  };
  private _close = () => {
    this._open = false;
  };

  disconnectedCallback() {
    super.disconnectedCallback();
    this._close();
    this._unlisten();
  }

  render() {
    return html`
      <ha-icon-button
        .path=${this.path}
        .label=${this.label || t("common.menu")}
        @click=${this._toggle}
      ></ha-icon-button>
      <div
        class="surface ${this.align}"
        popover=${this._hasPopover ? "manual" : nothing}
        ?hidden=${!this._hasPopover && !this._open}
        @click=${this._onSurfaceClick}
      >
        <slot></slot>
      </div>
    `;
  }

  protected updated(changed: PropertyValues) {
    if (!changed.has("_open" as keyof this)) return;
    if (this._open && this.isConnected) {
      if (SwitchManagerMenu._current !== this) {
        SwitchManagerMenu._current?._close();
      }
      SwitchManagerMenu._current = this;
      this._listen();
    } else {
      if (SwitchManagerMenu._current === this) {
        SwitchManagerMenu._current = undefined;
      }
      this._unlisten();
    }
    if (!this._hasPopover || !this.isConnected) return;
    const surface = this._surface;
    if (this._open && !surface.matches(":popover-open")) {
      surface.showPopover();
      this._position(surface);
    } else if (!this._open && surface.matches(":popover-open")) {
      surface.hidePopover();
    }
  }

  private get _hasPopover() {
    return typeof HTMLElement.prototype.showPopover === "function";
  }

  private _listen() {
    document.addEventListener("click", this._onDocClick);
    document.addEventListener("keydown", this._onKeydown);
    window.addEventListener("scroll", this._onScroll, true);
    window.addEventListener("resize", this._close);
  }

  private _unlisten() {
    document.removeEventListener("click", this._onDocClick);
    document.removeEventListener("keydown", this._onKeydown);
    window.removeEventListener("scroll", this._onScroll, true);
    window.removeEventListener("resize", this._close);
  }

  private _position(surface: HTMLElement) {
    const { left, top } = menuPosition(
      this.getBoundingClientRect(),
      { width: surface.offsetWidth, height: surface.offsetHeight },
      { width: window.innerWidth, height: window.innerHeight },
      this.align
    );
    surface.style.left = `${left}px`;
    surface.style.top = `${top}px`;
  }

  private _toggle(e: Event) {
    e.stopPropagation();
    this._open = !this._open;
  }

  private _onSurfaceClick(e: Event) {
    // Keep it from ha-data-table, which would also open the row
    e.stopPropagation();
    // Close after an item is chosen, unless the clicked item is disabled.
    const item = (e.target as HTMLElement).closest(".menu-item");
    if (item && item.hasAttribute("disabled")) return;
    this._close();
  }

  static styles = css`
    :host {
      position: relative;
      display: inline-flex;
    }
    .surface {
      position: absolute;
      top: 100%;
      z-index: 9;
      min-width: 200px;
      padding: 8px 0;
      background: var(--card-background-color, var(--paper-card-background-color, #1c1c1c));
      border-radius: 8px;
      box-shadow: 0 5px 5px -3px rgba(0, 0, 0, 0.2),
        0 8px 10px 1px rgba(0, 0, 0, 0.14), 0 3px 14px 2px rgba(0, 0, 0, 0.12);
      color: var(--primary-text-color);
    }
    .surface.left {
      right: 0;
    }
    .surface.right {
      left: 0;
    }
    .surface[popover] {
      position: fixed;
      inset: auto;
      margin: 0;
      border: none;
    }
    .surface[hidden] {
      display: none;
    }
    ::slotted(.menu-item) {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 0 16px;
      height: 48px;
      cursor: pointer;
      white-space: nowrap;
      box-sizing: border-box;
    }
    ::slotted(.menu-item:hover) {
      background: var(--secondary-background-color, rgba(255, 255, 255, 0.05));
    }
    ::slotted(.menu-item[disabled]) {
      opacity: 0.5;
      pointer-events: none;
    }
    ::slotted(.menu-divider) {
      height: 1px;
      margin: 8px 0;
      background: var(--divider-color, rgba(255, 255, 255, 0.12));
    }
    ::slotted(.menu-item.warning) {
      color: var(--error-color, #db4437);
    }
  `;
}
