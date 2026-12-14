import { action } from '@ember/object';
import type { htmlSafe } from '@ember/template';
import Component from '@glimmer/component';

export const ALERT_SKINS = ['info', 'success', 'error', 'warning'] as const;
type skinType = (typeof ALERT_SKINS)[number];

const DEFAULT_SKIN = 'info';

export interface OSSAlertArgs {
  /**
   * Skin of the alert
   * @default 'info'
   */
  skin?: skinType;
  /** The value of the title */
  title?: string | ReturnType<typeof htmlSafe>;
  /** The value of the subtitle */
  subtitle?: string | ReturnType<typeof htmlSafe>;
  /**
   * When enabled, the alert can be closed by clicking on the cross icon
   * @default false
   */
  closable?: boolean;
  /** Function to be called with the alert is closed */
  onClose?(): void;
}

export interface OSSAlertSignature {
  Args: OSSAlertArgs;
  Blocks: {
    /** Content rendered below the title and subtitle */
    'extra-content': [];
  };
  Element: HTMLElement;
}

export default class OSSAlert extends Component<OSSAlertSignature> {
  declare private _DOMElement: HTMLElement;

  get skinClass(): string {
    return `upf-alert--${this.args.skin || DEFAULT_SKIN}`;
  }

  get iconClass(): string {
    switch (this.args.skin) {
      case 'success':
        return 'fa-check-circle';
      case 'warning':
        return 'fa-exclamation-circle';
      case 'error':
        return 'fa-exclamation-triangle';
      default:
        return 'fa-info-circle';
    }
  }

  @action
  initSelf(element: HTMLElement): void {
    this._DOMElement = element;
  }

  @action
  removeSelf(event: PointerEvent): void {
    event.stopPropagation();
    this.args.onClose?.();
    this._DOMElement?.remove();
  }
}
