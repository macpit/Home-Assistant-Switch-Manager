import { LitElement, html, css } from "lit";
import { customElement, state } from "lit/decorators.js";
import "../switch-manager-dialog";
import { notifyDialogClosed } from "../helpers";
import { t } from "../localize";

interface HelpDialogParams {
  version: string;
  documentation?: string;
}

@customElement("switch-manager-dialog-help")
export class SwitchManagerDialogHelp extends LitElement {
  @state() private _params?: HelpDialogParams;

  public showDialog(params: HelpDialogParams) {
    this._params = params;
  }

  public closeDialog() {
    if (!this._params) return;
    this._params = undefined;
    notifyDialogClosed(this);
  }

  render() {
    if (!this._params) return html``;
    return html`
      <switch-manager-dialog
        @closed=${this.closeDialog}
        .heading=${t("panel.title")}
      >
        <div class="help">
          <p>${t("dialog.help.text")}</p>
          ${this._params.documentation
            ? html`<p>
                <a
                  href=${this._params.documentation}
                  target="_blank"
                  rel="noreferrer"
                  >${t("dialog.help.documentation")}</a
                >
              </p>`
            : ""}
          <p class="version">
            ${t("dialog.help.version", { version: this._params.version })}
          </p>
        </div>
        <button slot="actions" @click=${this.closeDialog}>
          ${t("common.close")}
        </button>
      </switch-manager-dialog>
    `;
  }

  static styles = css`
    .help {
      max-width: 460px;
    }
    a {
      color: var(--primary-color);
    }
    .version {
      color: var(--secondary-text-color);
    }
  `;
}
