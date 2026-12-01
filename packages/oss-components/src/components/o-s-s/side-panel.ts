import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { run } from '@ember/runloop';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export interface OssSidePanelArgs {
  /** The side panel visibility state. True displays the side panel, false closes it. */
  visible: boolean;
  /** Whether or not to display a backdrop behind the side-panel. */
  backdrop: boolean;
  /**
   * The width of the side panel: sm (480px) or md (540px).
   * @default 'sm'
   */
  size?: 'sm' | 'md';
  /** A callback triggered when the backdrop has been clicked. */
  onClose(): void;
  /**
   * Remove the default padding on each section.
   * @default false
   */
  noPadding?: boolean;
}

export interface OssSidePanelSignature {
  Args: OssSidePanelArgs;
  Blocks: {
    /** Replaces the header, main and footer sections */
    global: [];
    /** Content of the header section */
    header: [];
    /** Content of the main section */
    main: [];
    /** Content of the footer section */
    footer: [];
  };
  Element: HTMLElement;
}

export default class OssSidePanel extends Component<OssSidePanelSignature> {
  @tracked showReturnButton: boolean = false;
  declare initialTarget: HTMLElement | null;

  constructor(owner: Owner, args: OssSidePanelArgs) {
    super(owner, args);

    assert('[component][OSS::SidePanel] The onClose function is mandatory', args.onClose);
  }

  get sidePanelSize(): string {
    if (this.args.size && ['sm', 'md'].includes(this.args.size)) {
      return `oss-side-panel__content--${this.args.size}`;
    }
    return 'oss-side-panel__content--sm';
  }

  @action
  onDestroy(): void {
    run(() => {
      document.removeEventListener('mousedown', this.trackInitialTarget);
    });
  }

  @action
  initialize(enableListeners: boolean = true): void {
    if (enableListeners) {
      run(() => {
        document.addEventListener('mousedown', this.trackInitialTarget);
      });
    }
  }

  @action
  onClickOutside(backdrop: HTMLElement, event: Event): void {
    const sidePanelElement = backdrop.closest('.oss-side-panel');
    if (sidePanelElement?.contains(event.target as Node)) return;

    if (event.target === this.initialTarget) {
      this.args.onClose();
    }
  }

  @action
  private trackInitialTarget(event: MouseEvent): void {
    this.initialTarget = event.target as HTMLElement;
  }
}
