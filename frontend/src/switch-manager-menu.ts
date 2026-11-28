// Lightweight overflow menu — replaces HA's legacy ha-button-menu/mwc-list-item,
// which current HA no longer auto-loads. Trigger uses ha-icon-button + ha-svg-icon
// (both reliably available); the surface and items are our own, so this never
// drifts with HA. Items are provided via the default slot as .menu-item elements.
//
// The surface opens in the browser's top layer (popover API) instead of being
// positioned inside this element. Absolute positioning only works while no
// ancestor clips or stacks above us, which is not true inside ha-data-table:
// its rows each establish their own stacking context, so a menu in a row cell
// was painted underneath the rows below it. The top layer is above all of them
// and ignores ancestor `overflow`, so the menu is also usable in the last row.
import { LitElement, html, css } from "lit";
import { customElement, property, state, query } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";

const mdiDotsVertical =
  "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";

const SUPPORTS_POPOVER =
  typeof HTMLElement !== "undefined" &&
  typeof HTMLElement.prototype.showPopover === "function";

const VIEWPORT_MARGIN = 8;

@customElement("switch-manager-menu")
export class SwitchManagerMenu extends LitElement {
  @property() path: string = mdiDotsVertical;
  @property() label = "Menu";
  /** "left" aligns the surface to the trigger's right edge (default), "right" to the left edge */
  @property() align: "left" | "right" = "left";
  @state() private _open = false;

  @query(".surface") private _surface?: HTMLElement;

  private _onDocClick = (e: MouseEvent) => {
    if (!e.composedPath().includes(this)) this._open = false;
  };

  // A fixed surface does not follow the table scrolling under it, so close it.
  private _onReposition = () => {
    if (this._open) this._open = false;
  };

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener("click", this._onDocClick);
    window.addEventListener("scroll", this._onReposition, true);
    window.addEventListener("resize", this._onReposition);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener("click", this._onDocClick);
    window.removeEventListener("scroll", this._onReposition, true);
    window.removeEventListener("resize", this._onReposition);
  }

  render() {
    return html`
      <ha-icon-button
        .path=${this.path}
        .label=${this.label}
        @click=${this._toggle}
      ></ha-icon-button>
      <div
        class="surface ${this.align}"
        popover=${ifDefined(SUPPORTS_POPOVER ? "manual" : undefined)}
        ?hidden=${!SUPPORTS_POPOVER && !this._open}
        @click=${this._onSurfaceClick}
      >
        <slot></slot>
      </div>
    `;
  }

  protected updated(changedProps: Map<string, unknown>) {
    super.updated(changedProps);
    if (!changedProps.has("_open") || !SUPPORTS_POPOVER) {
      return;
    }
    const surface = this._surface;
    if (!surface) {
      return;
    }
    if (this._open) {
      // Showing it first gives the surface a size to position against.
      if (!surface.matches(":popover-open")) {
        surface.showPopover();
      }
      this._position(surface);
    } else if (surface.matches(":popover-open")) {
      surface.hidePopover();
    }
  }

  private _position(surface: HTMLElement) {
    const trigger = this.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = surface;

    let left =
      this.align === "left" ? trigger.right - width : trigger.left;
    left = Math.max(
      VIEWPORT_MARGIN,
      Math.min(left, window.innerWidth - width - VIEWPORT_MARGIN)
    );

    // Flip above the trigger when there is not enough room below it.
    let top = trigger.bottom;
    if (top + height > window.innerHeight - VIEWPORT_MARGIN) {
      top = Math.max(VIEWPORT_MARGIN, trigger.top - height);
    }

    surface.style.left = `${left}px`;
    surface.style.top = `${top}px`;
  }

  private _toggle(e: Event) {
    e.stopPropagation();
    this._open = !this._open;
  }

  private _onSurfaceClick(e: Event) {
    // Keep the click inside the menu. ha-data-table only skips its row click
    // for a handful of HA elements (ha-checkbox, ha-button, ha-icon-button,
    // ha-assist-chip), so a click on one of our items would otherwise also
    // open the row — choosing "Duplicate" ran the action and navigated away.
    e.stopPropagation();

    // Close after an item is chosen, unless the clicked item is disabled.
    const item = (e.target as HTMLElement).closest(".menu-item");
    if (item && item.hasAttribute("disabled")) {
      return;
    }
    this._open = false;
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
    /* In the top layer the surface is placed by _position(), and the UA's
       default popover box (centered, bordered, inset: 0) has to be undone. */
    .surface[popover] {
      position: fixed;
      inset: auto;
      margin: 0;
      border: none;
      overflow: visible;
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
