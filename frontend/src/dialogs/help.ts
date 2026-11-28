// Help dialog for the switch list, mirroring the one HA's automation picker
// opens from its toolbar "?" button (ha-automation-picker calls showAlertDialog
// with the page caption and an introduction). We cannot call showAlertDialog
// ourselves: it lives in HA's bundle and lazily imports HA's own dialog-box
// chunk, which our bundle has no path to — so this reuses switch-manager-dialog
// like the component's other dialogs do.
import { LitElement, html, css } from "lit";
import { customElement, state } from "lit/decorators.js";
import "../switch-manager-dialog";
import { notifyDialogClosed } from "../helpers";

export interface HelpDialogParams {
  version?: string;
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
        @closed=${this._close}
        .heading=${"Switch Manager"}
      >
        <div class="help">
          <p>
            Switch Manager handles the button presses of your wireless switches
            in one place — anything that arrives on the event bus or over MQTT.
            Each switch is set up from a blueprint for its model, so the actions
            behind every button are configured here instead of cluttering your
            automations.
          </p>
          ${this._params.documentation
            ? html`<p>
                <a
                  href=${this._params.documentation}
                  target="_blank"
                  rel="noreferrer"
                >
                  Learn more about Switch Manager
                </a>
              </p>`
            : ""}
          ${this._params.version
            ? html`<div class="version">Version ${this._params.version}</div>`
            : ""}
        </div>
        <button slot="actions" @click=${this._close}>Close</button>
      </switch-manager-dialog>
    `;
  }

  private _close() {
    this.closeDialog();
  }

  static styles = css`
    /* switch-manager-dialog only caps the surface at 90vw, which on a desktop
       would stretch these paragraphs across the whole window. */
    .help {
      max-width: 460px;
    }
    p {
      margin: 0 0 16px;
      line-height: var(--ha-line-height-normal, 1.6);
    }
    p:last-of-type {
      margin-bottom: 0;
    }
    a {
      color: var(--primary-color);
    }
    .version {
      margin-top: 24px;
      color: var(--secondary-text-color);
      font-size: 14px;
    }
  `;
}
