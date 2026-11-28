import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state, query } from "lit/decorators.js";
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

import "./dialogs/blueprint-selector";
import "./switch-manager-menu";
import "./switch-manager-fab";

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
const mdiDotsVertical =
  "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";
const mdiMenuDown = "M7,10L12,15L17,10H7Z";
const mdiHelpCircleOutline =
  "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z";
const mdiToggleSwitch =
  "M17,7H7A5,5 0 0,0 2,12A5,5 0 0,0 7,17H17A5,5 0 0,0 22,12A5,5 0 0,0 17,7M17,15A3,3 0 0,1 14,12A3,3 0 0,1 17,9A3,3 0 0,1 20,12A3,3 0 0,1 17,15Z";
const mdiToggleSwitchOff =
  "M17,7H7A5,5 0 0,0 2,12A5,5 0 0,0 7,17H17A5,5 0 0,0 22,12A5,5 0 0,0 17,7M7,15A3,3 0 0,1 4,12A3,3 0 0,1 7,9A3,3 0 0,1 10,12A3,3 0 0,1 7,15Z";

const stopPropagation = (ev: Event) => ev.stopPropagation();

type SortDirection = "asc" | "desc" | null;

// A single page makes hass-tabs-subpage render its name as the toolbar title
// (<h1> inside .main-title), with HA's own spacing. Do NOT pass the title
// through slot="header" instead: on hass-tabs-subpage-data-table that slot is
// the table header, whose default content is the search field, the "enter
// selection mode" button and the group/sort/settings menus.
const TABS = [{ name: "Switch Manager", path: "/switch_manager" }];

// Row templates render inside ha-data-table's shadow root, so this component's
// stylesheet does not reach them — they carry their own inline styles.
const IMAGE_CELL_STYLE =
  "display:flex;align-items:center;justify-content:center;width:100%;";
// width/height stay auto so a non-square picture keeps its aspect ratio
const IMAGE_STYLE =
  "max-width:72px;max-height:48px;object-fit:contain;display:block;";
const PLACEHOLDER_STYLE =
  "color:var(--primary-color);width:40px;height:40px;";
const BADGE_STYLE =
  "font-size:0.75rem;padding:2px 8px;border-radius:12px;border:1px solid var(--divider-color);color:var(--secondary-text-color);white-space:nowrap;";
const ERROR_STYLE = "color:var(--error-color);";
const MENU_ICON_STYLE = "color:var(--secondary-text-color);";

@customElement("switch-manager-index")
export class SwitchManagerIndex extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ type: Boolean }) narrow = false;
  @property({ attribute: false }) panel!: Panel;
  @property({ attribute: false }) route?: Route;

  @state() private _data: SwitchListItem[] = [];
  @state() private _selected: string[] = [];
  @state() private _sortColumn = "name";
  @state() private _sortDirection: SortDirection = "asc";

  @query("hass-tabs-subpage-data-table") private _table?: {
    clearSelection: () => void;
  };

  private _columns?: Record<string, unknown>;

  connectedCallback() {
    super.connectedCallback();
    try {
      const saved = JSON.parse(
        localStorage.getItem("switchManagerSort") || "{}"
      );
      if (saved.column) this._sortColumn = saved.column;
      if (saved.direction) this._sortDirection = saved.direction;
    } catch {}
    this._populateSwitches();
  }

  private _getColumns(): Record<string, unknown> {
    // Columns are independent of `narrow`: ha-data-table hides every column
    // that is neither `main` nor `showNarrow` on small screens by itself.
    if (this._columns) {
      return this._columns;
    }
    this._columns = {
      icon: {
        title: "",
        label: "Image",
        // Not `type: "icon"`: that forces `width/height: 24px` on an `img` and
        // locks the column at `flex: 0 0 64px !important`, which squashes the
        // device pictures (they are up to 800x500 and rarely square). `flex`
        // only gives us `display: flex` and no clipping.
        type: "flex",
        showNarrow: true,
        moveable: false,
        hideable: false,
        minWidth: "90px",
        maxWidth: "90px",
        flex: 0,
        template: (item: SwitchListItem) => html`
          <div style=${IMAGE_CELL_STYLE}>
            ${item.switch.valid_blueprint && item.switch.blueprint.has_image
              ? html`<img
                  src=${assetUrl(item.blueprint_id + ".png")}
                  alt=""
                  style=${IMAGE_STYLE}
                />`
              : html`<ha-svg-icon
                  .path=${mdiGestureTapButton}
                  style=${PLACEHOLDER_STYLE}
                ></ha-svg-icon>`}
          </div>
        `,
      },
      name: {
        title: "Name",
        main: true,
        sortable: true,
        filterable: true,
        flex: 2,
        // No extraTemplate here: ha-data-table ignores it as soon as a column
        // has a template. The enabled state is the `state` column instead,
        // which also reaches the secondary line of this cell when narrow.
        template: (item: SwitchListItem) =>
          item.error
            ? html`<span style=${ERROR_STYLE}
                >${item.name} (${item.error})</span
              >`
            : item.name,
      },
      service: {
        title: "Service",
        sortable: true,
        filterable: true,
        groupable: true,
      },
      type: {
        title: "Type",
        sortable: true,
        filterable: true,
        groupable: true,
      },
      state: {
        title: "State",
        sortable: true,
        groupable: true,
        type: "overflow",
        minWidth: "82px",
        maxWidth: "82px",
        // Same shape as the automation list: a toggle when there is room, and
        // plain text on narrow screens, where this lands in the name cell's
        // secondary line next to service and type.
        template: (item: SwitchListItem) =>
          this.narrow
            ? item.enabled
              ? nothing
              : html`<span style=${BADGE_STYLE}>Disabled</span>`
            : html`
                <ha-switch
                  @click=${stopPropagation}
                  @change=${this._handleSwitchToggle}
                  .item=${item}
                  .checked=${item.enabled}
                ></ha-switch>
              `,
      },
      actions: {
        title: "",
        label: "Actions",
        type: "overflow-menu",
        showNarrow: true,
        lastFixed: true,
        moveable: false,
        hideable: false,
        template: (item: SwitchListItem) => html`
          <switch-manager-menu align="left">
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
          </switch-manager-menu>
        `,
      },
    };
    return this._columns;
  }

  private _getOverflowItems(
    item: SwitchListItem
  ): { path: string; label: string; action: () => void; warning?: boolean }[] {
    return [
      {
        path: item.enabled ? mdiStop : mdiPlay,
        label: item.enabled ? "Disable" : "Enable",
        action: () => this._toggleEnabled(item.switch_id, item.enabled),
      },
      {
        path: mdiContentCopy,
        label: "Duplicate",
        action: () => this._duplicate(item.switch_id),
      },
      {
        path: mdiDelete,
        label: "Delete",
        action: () => this._deleteConfirm(item),
        warning: true,
      },
    ];
  }

  render() {
    return html`
      <hass-tabs-subpage-data-table
        .hass=${this.hass}
        .narrow=${this.narrow}
        .route=${this.route}
        .tabs=${TABS}
        mainPage
        .columns=${this._getColumns()}
        .data=${this._data}
        .id=${"switch_id"}
        .initialSorting=${{
          column: this._sortColumn,
          direction: this._sortDirection,
        }}
        .noDataText=${this._data.length === 0
          ? "No Switches configured"
          : "No matches found"}
        .searchLabel=${"Search switches"}
        clickable
        selectable
        .selected=${this._selected.length}
        hasFab
        @row-click=${this._handleRowClick}
        @selection-changed=${this._handleSelectionChanged}
        @sorting-changed=${this._handleSortingChanged}
      >
        <div slot="toolbar-icon" class="toolbar-actions">
          ${this.narrow
            ? // On a narrow screen HA hands the toolbar's title slot to the
              // search field, which leaves no room beside it: the page title is
              // dropped by HA itself (it keeps only a visually-hidden <h1>) and
              // the version would sit pressed against the search box. Both are
              // in the help dialog, which the button below opens.
              nothing
            : html`<span class="version">v${this.panel.config.version}</span>`}
          <ha-icon-button
            .path=${mdiHelpCircleOutline}
            .label=${"Help"}
            @click=${this._showHelp}
          ></ha-icon-button>
        </div>

        <ha-dropdown slot="selection-bar" @wa-select=${this._handleBulkAction}>
          ${this.narrow
            ? html`<ha-assist-chip slot="trigger" .label=${"Actions"}>
                <ha-svg-icon
                  slot="trailing-icon"
                  .path=${mdiMenuDown}
                ></ha-svg-icon>
              </ha-assist-chip>`
            : html`<ha-icon-button
                slot="trigger"
                .path=${mdiDotsVertical}
                .label=${"Actions"}
              ></ha-icon-button>`}
          <ha-dropdown-item value="enable">
            <ha-svg-icon slot="icon" .path=${mdiToggleSwitch}></ha-svg-icon>
            Enable
          </ha-dropdown-item>
          <ha-dropdown-item value="disable">
            <ha-svg-icon slot="icon" .path=${mdiToggleSwitchOff}></ha-svg-icon>
            Disable
          </ha-dropdown-item>
          <ha-dropdown-item value="delete" variant="danger">
            <ha-svg-icon slot="icon" .path=${mdiDelete}></ha-svg-icon>
            Delete selected
          </ha-dropdown-item>
        </ha-dropdown>

        <switch-manager-fab
          slot="fab"
          label="Add Switch"
          .path=${mdiPlus}
          @click=${this._showBlueprintDialog}
        ></switch-manager-fab>
      </hass-tabs-subpage-data-table>
    `;
  }

  private _handleRowClick(ev: CustomEvent) {
    this._editSwitch(ev.detail.id);
  }

  private _handleSelectionChanged(ev: CustomEvent) {
    this._selected = ev.detail.value;
  }

  private _handleSortingChanged(ev: CustomEvent) {
    this._sortColumn = ev.detail.column;
    this._sortDirection = ev.detail.direction;
    localStorage.setItem(
      "switchManagerSort",
      JSON.stringify({
        column: this._sortColumn,
        direction: this._sortDirection,
      })
    );
  }

  private _clearSelection() {
    this._table?.clearSelection();
    this._selected = [];
  }

  private _populateSwitches() {
    this.hass
      .callWS<ConfigsResponse>({ type: wsType("configs") })
      .then((res) => {
        const items: SwitchListItem[] = [];
        Object.values(res.configs).forEach((sw: any) => {
          const bp = sw.valid_blueprint
            ? sw.blueprint
            : { id: sw.blueprint, service: "", name: "" };
          items.push({
            switch: sw,
            blueprint_id: bp.id,
            switch_id: sw.id,
            error: sw._error,
            enabled: sw.enabled,
            name: sw.name,
            service: bp.service || "",
            type: bp.name || "",
            // Sorted and grouped on, so it has to be a value, not just a cell
            state: sw.enabled ? "Enabled" : "Disabled",
            actions: sw.id,
          });
        });
        this._data = items;
      });
  }

  private _editSwitch(id: string) {
    navigate(navigateTo(`edit/${id}`));
  }

  private _handleSwitchToggle = (ev: Event) => {
    const item = (ev.currentTarget as HTMLElement & { item: SwitchListItem })
      .item;
    this._toggleEnabled(item.switch_id, item.enabled);
  };

  private async _toggleEnabled(switchId: string, currentEnabled: boolean) {
    try {
      const res = await this.hass.callWS<{ enabled: boolean }>({
        type: wsType("config/enabled"),
        enabled: !currentEnabled,
        config_id: switchId,
      });
      this._populateSwitches();
      showToast(this, `Switch ${res.enabled ? "Enabled" : "Disabled"}`);
    } catch (e: any) {
      showToast(this, e.message);
    }
  }

  private _handleBulkAction = (ev: CustomEvent) => {
    const value = ev.detail?.item?.value;
    if (value === "enable") {
      this._bulkSetEnabled(true);
    } else if (value === "disable") {
      this._bulkSetEnabled(false);
    } else if (value === "delete") {
      this._bulkDeleteConfirm();
    }
  };

  private async _bulkSetEnabled(enabled: boolean) {
    const ids = [...this._selected];
    if (!ids.length) {
      return;
    }
    let failed = 0;
    for (const id of ids) {
      try {
        await this.hass.callWS({
          type: wsType("config/enabled"),
          enabled,
          config_id: id,
        });
      } catch (e) {
        failed++;
      }
    }
    this._populateSwitches();
    this._clearSelection();
    const verb = enabled ? "enabled" : "disabled";
    showToast(
      this,
      failed
        ? `${failed} of ${ids.length} switches could not be ${verb}`
        : `${ids.length} ${ids.length === 1 ? "switch" : "switches"} ${verb}`
    );
  }

  private _bulkDeleteConfirm() {
    const count = this._selected.length;
    if (!count) {
      return;
    }
    showDialog(
      this,
      "switch-manager-dialog-confirm",
      () => import("./dialogs/confirm"),
      {
        title: count === 1 ? "Delete selected switch?" : "Delete selected switches?",
        text:
          count === 1
            ? "The selected switch will be permanently deleted."
            : `The ${count} selected switches will be permanently deleted.`,
        confirmText: "Delete",
        dismissText: "Cancel",
        confirm: () => this._bulkDelete(),
        confirmation: true,
        destructive: true,
      }
    );
  }

  private async _bulkDelete() {
    const ids = [...this._selected];
    let failed = 0;
    for (const id of ids) {
      try {
        await this.hass.callWS({
          type: wsType("config/delete"),
          config_id: id.toString(),
        });
      } catch (e) {
        failed++;
      }
    }
    this._populateSwitches();
    this._clearSelection();
    showToast(
      this,
      failed
        ? `${failed} of ${ids.length} switches could not be deleted`
        : `${ids.length} ${ids.length === 1 ? "switch" : "switches"} deleted`
    );
  }

  private async _duplicate(switchId: string) {
    try {
      const res = await this.hass.callWS<{ config_id: string }>({
        type: wsType("config/duplicate"),
        config_id: switchId,
      });
      showToast(this, "Switch Duplicated");
      navigate(navigateTo(`edit/${res.config_id}`));
    } catch (e: any) {
      showToast(this, e.message);
    }
  }

  private async _deleteConfirm(item: SwitchListItem) {
    showDialog(
      this,
      "switch-manager-dialog-confirm",
      () => import("./dialogs/confirm"),
      {
        title: "Delete switch?",
        text: `${item.name} will be permanently deleted.`,
        confirmText: "Delete",
        dismissText: "Cancel",
        confirm: () => this._delete(item.switch_id),
        confirmation: true,
        destructive: true,
      }
    );
  }

  private async _delete(switchId: string) {
    try {
      await this.hass.callWS({
        type: wsType("config/delete"),
        config_id: switchId.toString(),
      });
      this._populateSwitches();
      showToast(this, "Switch Deleted");
    } catch (e: any) {
      showToast(this, e.message);
    }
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
    /* hass-tabs-subpage gives slot="toolbar-icon" children display:flex, which
       makes them block-level, so the version and the help button need one flex
       wrapper between them or they stack vertically. */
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
  `;
}
