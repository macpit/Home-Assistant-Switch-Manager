import { LitElement, html, css } from "lit";
import { customElement, state } from "lit/decorators.js";
import "../switch-manager-dialog";
import { notifyDialogClosed } from "../helpers";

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
        .heading=${"Switch Manager"}
      >
        <div class="help">
          <p>
            Configure what the buttons of your remotes and wall switches do.
            Each switch is based on a blueprint for its model, so all of its
            actions live in one place instead of in separate automations.
          </p>
          ${this._params.documentation
            ? html`<p>
                <a
                  href=${this._params.documentation}
                  target="_blank"
                  rel="noreferrer"
                  >Documentation</a
                >
              </p>`
            : ""}
          <p class="version">Version ${this._params.version}</p>
        </div>
        <button slot="actions" @click=${this.closeDialog}>Close</button>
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
