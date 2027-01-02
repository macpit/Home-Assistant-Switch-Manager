import { LitElement, html, css, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import type {
  HomeAssistant,
  Panel,
  Route,
  SwitchListItem,
  ConfigsResponse,
} from "./types";
import {
  wsType,
  navigateTo,
  navigate,
  showToast,
  showDialog,
  assetUrl,
} from "./helpers";
import {
  bulkResult,
  needsEnabledChange,
  parseSorting,
  runForEach,
  toListItems,
  type ListSorting,
} from "./switch-list";

import "./dialogs/blueprint-selector";
import "./switch-manager-menu";
import "./switch-manager-fab";
import { t } from "./localize";

// MDI icon paths
const mdiPlus = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";
const mdiStop =
  "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4M9,9V15H15V9";
const mdiPlay =
  "M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M10,16.5L16,12L10,7.5V16.5Z";
const mdiDelete =
  "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";
const mdiGestureTapButton =
  "M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z";
const mdiContentCopy =
  "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z";

const mdiHelpCircleOutline =
  "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z";
const mdiDotsVertical =
  "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";

const TABLE_TAG = "hass-tabs-subpage-data-table";
const SORT_STORAGE_KEY = "switchManagerSort";

// A single tab makes HA show its name as the page title
const TABS = [{ name: "Switch Manager", path: "/switch_manager" }];

// Cell templates render inside ha-data-table's shadow root, out of reach of our
// stylesheet, so they bring their own styles.
const IMAGE_CELL_STYLE =
  "display:flex;align-items:center;justify-content:center;width:100%;";
const IMAGE_STYLE =
  "max-width:72px;max-height:48px;object-fit:contain;display:block;";
const PLACEHOLDER_STYLE = "color:var(--primary-color);width:40px;height:40px;";
const ERROR_STYLE = "color:var(--error-color, red);";
const SECONDARY_STYLE =
  "color:var(--secondary-text-color);font-size:0.85em;overflow:hidden;text-overflow:ellipsis;";
const MENU_ICON_STYLE = "color:var(--secondary-text-color);";

const stopPropagation = (ev: Event) => ev.stopPropagation();

@customElement("switch-manager-index")
export class SwitchManagerIndex extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ type: Boolean }) narrow = false;
  @property({ attribute: false }) panel!: Panel;
  @property({ attribute: false }) route?: Route;

  @state() private _data: SwitchListItem[] = [];
  @state() private _loaded = false;
  @state() private _selected: string[] = [];

  @query(TABLE_TAG) private _table?: HTMLElement & {
    clearSelection: () => void;
  };

  private _sorting!: ListSorting;
  private _configs: ConfigsResponse["configs"] = {};
  private _columns!: Record<string, unknown>;
  private _localize?: HomeAssistant["localize"] | null = null;
  private _request = 0;

  connectedCallback() {
    super.connectedCallback();
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(SORT_STORAGE_KEY);
    } catch {
      // Storage is blocked, use the default
    }
    this._sorting = parseSorting(stored);
    this._populateSwitches();
  }

  // Columns and rows carry translated text, but must stay the same objects
  // between renders, so they are only rebuilt when the translations change.
  protected willUpdate() {
    if (this._localize === this.hass.localize) return;
    this._localize = this.hass.localize;
    this._columns = this._createColumns();
    this._data = toListItems(this._configs);
  }

  // On narrow screens ha-data-table shows only `main` and `showNarrow` columns
  private _createColumns(): Record<string, unknown> {
    return {
      icon: {
        title: "",
        label: t("list.image"),
        // "icon" would squash the pictures into 24x24
        type: "flex",
        showNarrow: true,
        moveable: false,
        hideable: false,
        minWidth: "90px",
        maxWidth: "90px",
        template: (item: SwitchListItem) => this._renderImage(item),
      },
      name: {
        title: t("common.name"),
        main: true,
        sortable: true,
        filterable: true,
        flex: 2,
        template: (item: SwitchListItem) => this._renderName(item),
      },
      service: {
        title: t("list.service"),
        sortable: true,
        filterable: true,
        groupable: true,
      },
      type: {
        title: t("list.type"),
        sortable: true,
        filterable: true,
        groupable: true,
      },
      state: {
        title: t("list.state"),
        sortable: true,
        groupable: true,
        type: "overflow",
        minWidth: "82px",
        maxWidth: "82px",
        template: (item: SwitchListItem) =>
          html`<ha-switch
            .checked=${item.enabled}
            @click=${stopPropagation}
            @change=${(ev: Event) => this._handleToggle(ev, item)}
          ></ha-switch>`,
      },
      actions: {
        title: "",
        label: t("common.actions"),
        type: "overflow-menu",
        showNarrow: true,
        lastFixed: true,
        moveable: false,
        hideable: false,
        template: (item: SwitchListItem) => this._renderMenu(item),
      },
    };
  }

  private _renderImage(item: SwitchListItem) {
    return html`<div style=${IMAGE_CELL_STYLE}>
      ${item.switch.valid_blueprint && item.switch.blueprint.has_image
        ? html`<img
            alt=""
            src=${assetUrl(item.blueprint_id + ".png")}
            style=${IMAGE_STYLE}
          />`
        : html`<ha-svg-icon
            .path=${mdiGestureTapButton}
            style=${PLACEHOLDER_STYLE}
          ></ha-svg-icon>`}
    </div>`;
  }

  private _renderName(item: SwitchListItem) {
    const name = item.error
      ? html`<span style=${ERROR_STYLE}>${item.name} (${item.error})</span>`
      : item.name;
    if (!this.narrow) return name;
    // ha-data-table leaves out its own secondary line for columns with a
    // template
    const details = [
      item.service,
      item.type,
      item.enabled ? "" : item.state,
    ].filter(Boolean);
    return html`<div>${name}</div>
      <div style=${SECONDARY_STYLE}>${details.join(" · ")}</div>`;
  }

  private _renderMenu(item: SwitchListItem) {
    return html`<switch-manager-menu align="left">
      ${this._getOverflowItems(item).map(
        (mi) => html`
          <div
            class="menu-item ${mi.warning ? "warning" : ""}"
            @click=${mi.action}
          >
            <ha-svg-icon
              .path=${mi.path}
              style=${mi.warning ? "" : MENU_ICON_STYLE}
            ></ha-svg-icon>
            ${mi.label}
          </div>
        `
      )}
    </switch-manager-menu>`;
  }

  private _getOverflowItems(
    item: SwitchListItem
  ): { path: string; label: string; action: () => void; warning?: boolean }[] {
    return [
      {
        path: item.enabled ? mdiStop : mdiPlay,
        label: item.enabled ? t("common.disable") : t("common.enable"),
        action: () => this._setEnabled(item, !item.enabled),
      },
      {
        path: mdiContentCopy,
        label: t("list.duplicate"),
        action: () => this._duplicate(item.switch_id),
      },
      {
        path: mdiDelete,
        label: t("common.delete"),
        action: () => this._confirmDelete([item]),
        warning: true,
      },
    ];
  }

  render() {
    // The table is Home Assistant's. If a future version no longer provides it
    // the switches must stay reachable, so fall back to a plain list.
    return customElements.get(TABLE_TAG)
      ? this._renderTable()
      : this._renderFallback();
  }

  private get _emptyText() {
    if (!this._loaded) return t("common.loading");
    return this._data.length ? t("list.no_matches") : t("list.empty");
  }

  private _renderTable() {
    // Booleans are set as properties on purpose: HA's attribute names differ
    // (main-page, has-fab), so a plain `mainPage` attribute does nothing.
    return html`
      <hass-tabs-subpage-data-table
        .hass=${this.hass}
        .narrow=${this.narrow}
        .route=${this.route}
        .tabs=${TABS}
        .mainPage=${true}
        .hasFab=${true}
        .clickable=${true}
        .selectable=${true}
        .columns=${this._columns}
        .data=${this._data}
        .id=${"switch_id"}
        .initialSorting=${this._sorting}
        .selected=${this._selected.length}
        .noDataText=${this._emptyText}
        .searchLabel=${t("list.search")}
        @row-click=${(ev: CustomEvent) => this._editSwitch(ev.detail.id)}
        @selection-changed=${(ev: CustomEvent) => {
          this._selected = [...ev.detail.value];
        }}
        @sorting-changed=${this._handleSortingChanged}
      >
        <div slot="toolbar-icon" class="toolbar-actions">
          ${this.narrow
            ? nothing
            : html`<span class="version">v${this.panel.config.version}</span>`}
          ${this._renderHelpButton()}
        </div>
        <ha-dropdown slot="selection-bar" @wa-select=${this._handleBulkAction}>
          <ha-icon-button
            slot="trigger"
            .path=${mdiDotsVertical}
            .label=${t("common.actions")}
          ></ha-icon-button>
          <ha-dropdown-item value="enable">
            <ha-svg-icon slot="icon" .path=${mdiPlay}></ha-svg-icon>
            ${t("common.enable")}
          </ha-dropdown-item>
          <ha-dropdown-item value="disable">
            <ha-svg-icon slot="icon" .path=${mdiStop}></ha-svg-icon>
            ${t("common.disable")}
          </ha-dropdown-item>
          <ha-dropdown-item value="delete" variant="danger">
            <ha-svg-icon slot="icon" .path=${mdiDelete}></ha-svg-icon>
            ${t("common.delete")}
          </ha-dropdown-item>
        </ha-dropdown>
        ${this._renderFab("fab")}
      </hass-tabs-subpage-data-table>
    `;
  }

  private _renderFallback() {
    return html`
      <div class="toolbar">
        <ha-menu-button
          .hass=${this.hass}
          .narrow=${this.narrow}
        ></ha-menu-button>
        <div class="main-title">Switch Manager</div>
        ${this._renderHelpButton()}
      </div>
      <div class="list">
        ${this._data.length
          ? [...this._data]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map(
                (item) => html`
                  <div
                    class="row ${item.enabled ? "" : "disabled"}"
                    @click=${() => this._editSwitch(item.switch_id)}
                  >
                    <div class="image">${this._renderImage(item)}</div>
                    <div class="name">${this._renderName(item)}</div>
                    ${item.enabled || this.narrow
                      ? nothing
                      : html`<span>${t("common.disabled")}</span>`}
                    <div @click=${stopPropagation}>
                      ${this._renderMenu(item)}
                    </div>
                  </div>
                `
              )
          : html`<div class="empty">${this._emptyText}</div>`}
      </div>
      <div class="fab-container">${this._renderFab()}</div>
    `;
  }

  private _renderHelpButton() {
    return html`<ha-icon-button
      .path=${mdiHelpCircleOutline}
      .label=${t("common.help")}
      @click=${this._showHelp}
    ></ha-icon-button>`;
  }

  private _renderFab(slot?: string) {
    return html`<switch-manager-fab
      slot=${slot ?? nothing}
      label=${t("list.add")}
      .path=${mdiPlus}
      @click=${this._showBlueprintDialog}
    ></switch-manager-fab>`;
  }

  private _handleSortingChanged(ev: CustomEvent) {
    try {
      localStorage.setItem(
        SORT_STORAGE_KEY,
        JSON.stringify({
          column: ev.detail.column,
          direction: ev.detail.direction,
        })
      );
    } catch {
      // Storage is blocked, the sorting just is not remembered
    }
  }

  private async _populateSwitches() {
    // Only the latest answer counts, an earlier one may arrive after it
    const request = ++this._request;
    try {
      const res = await this.hass.callWS<ConfigsResponse>({
        type: wsType("configs"),
      });
      if (request !== this._request) return;
      this._configs = res.configs;
      this._data = toListItems(res.configs);
      this._loaded = true;
    } catch (e: any) {
      if (request === this._request) showToast(this, e.message);
    }
  }

  private _editSwitch(id: string) {
    navigate(navigateTo(`edit/${id}`));
  }

  private async _handleToggle(ev: Event, item: SwitchListItem) {
    const toggle = ev.currentTarget as HTMLElement & {
      checked: boolean;
      disabled: boolean;
    };
    toggle.disabled = true;
    const done = await this._setEnabled(item, toggle.checked);
    toggle.disabled = false;
    // The control has already flipped itself. Nothing re-renders it when the
    // change failed, so put it back by hand.
    if (!done) toggle.checked = item.enabled;
  }

  private async _setEnabled(
    item: SwitchListItem,
    enabled: boolean
  ): Promise<boolean> {
    try {
      await this._callEnabled(item, enabled);
    } catch (e: any) {
      showToast(this, e.message);
      return false;
    }
    showToast(this, t(enabled ? "list.switch_enabled" : "list.switch_disabled"));
    await this._populateSwitches();
    return true;
  }

  private _callEnabled(item: SwitchListItem, enabled: boolean) {
    return this.hass.callWS({
      type: wsType("config/enabled"),
      enabled,
      config_id: item.switch_id,
    });
  }

  private _handleBulkAction(ev: CustomEvent) {
    switch (ev.detail?.item?.value) {
      case "enable":
        this._bulkSetEnabled(true);
        break;
      case "disable":
        this._bulkSetEnabled(false);
        break;
      case "delete":
        this._confirmDelete(
          this._data.filter((item) => this._selected.includes(item.switch_id))
        );
        break;
    }
  }

  private async _bulkSetEnabled(enabled: boolean) {
    const items = needsEnabledChange(this._data, this._selected, enabled);
    const failed = await runForEach(items, (item) =>
      this._callEnabled(item, enabled)
    );
    this._finishBulk(
      bulkResult(enabled ? "enabled" : "disabled", items.length, failed)
    );
  }

  private _finishBulk(message: string) {
    this._table?.clearSelection();
    this._selected = [];
    showToast(this, message);
    return this._populateSwitches();
  }

  private async _duplicate(switchId: string) {
    try {
      const res = await this.hass.callWS<{ config_id: string }>({
        type: wsType("config/duplicate"),
        config_id: switchId,
      });
      showToast(this, t("list.duplicated"));
      navigate(navigateTo(`edit/${res.config_id}`));
    } catch (e: any) {
      showToast(this, e.message);
    }
  }

  // Names every switch and deletes exactly those, whatever happens to the
  // selection while the dialog is open.
  private _confirmDelete(items: SwitchListItem[]) {
    if (!items.length) return;
    const single = items.length === 1;
    showDialog(
      this,
      "switch-manager-dialog-confirm",
      () => import("./dialogs/confirm"),
      {
        title: single
          ? t("delete.title")
          : t("delete.title_many", { count: items.length }),
        text: single
          ? t("delete.text", { name: items[0].name })
          : t("delete.text_many"),
        items: single ? undefined : items.map((item) => item.name),
        confirmText: t("common.delete"),
        dismissText: t("common.cancel"),
        confirm: () => this._delete(items),
        confirmation: true,
        destructive: true,
      }
    );
  }

  private async _delete(items: SwitchListItem[]) {
    const failed = await runForEach(items, (item) =>
      this.hass.callWS({
        type: wsType("config/delete"),
        config_id: item.switch_id,
      })
    );
    this._finishBulk(bulkResult("deleted", items.length, failed));
  }

  private _showHelp() {
    showDialog(
      this,
      "switch-manager-dialog-help",
      () => import("./dialogs/help"),
      {
        version: this.panel.config.version,
        documentation: this.panel.config.documentation,
      }
    );
  }

  private _showBlueprintDialog() {
    showDialog(
      this,
      "switch-manager-dialog-blueprint-selector",
      () => import("./dialogs/blueprint-selector"),
      {}
    );
  }

  static styles = css`
    :host {
      display: block;
      height: 100%;
    }
    hass-tabs-subpage-data-table {
      --data-table-row-height: 64px;
    }
    .toolbar-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .version {
      font-size: 14px;
      opacity: 0.8;
      white-space: nowrap;
    }

    /* Plain list, only used when HA's table is not available */
    .toolbar {
      display: flex;
      align-items: center;
      height: var(--header-height, 56px);
      box-sizing: border-box;
      padding: 0 12px;
      background-color: var(
        --app-header-background-color,
        var(--primary-color)
      );
      color: var(--app-header-text-color, var(--text-primary-color, #fff));
      font-size: 20px;
    }
    .toolbar .main-title {
      flex: 1;
      margin: 0 16px;
    }
    .list {
      height: calc(100% - var(--header-height, 56px));
      overflow-y: auto;
    }
    .row {
      display: flex;
      align-items: center;
      min-height: 64px;
      padding-right: 8px;
      border-bottom: 1px solid var(--divider-color);
      cursor: pointer;
    }
    .row.disabled .name {
      color: var(--secondary-text-color);
    }
    .image {
      width: 90px;
      flex-shrink: 0;
    }
    .name {
      flex: 1;
      min-width: 0;
      padding: 0 16px;
    }
    .empty {
      text-align: center;
      padding: 32px;
      color: var(--secondary-text-color);
    }
    .fab-container {
      position: fixed;
      right: 0;
      bottom: 0;
      padding: 1.2em;
      z-index: 1;
    }
  `;
}
