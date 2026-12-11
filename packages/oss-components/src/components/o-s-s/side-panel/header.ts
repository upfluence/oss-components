import Component from '@glimmer/component';

export interface OssSidePanelHeaderArgs {
  /** The callback called when the cross button is pressed. */
  onClose(event: MouseEvent): void;
  /** The callback triggered when the return button is pressed. */
  onReturn?(event: MouseEvent): void;
  /** The side panel header title */
  title: string;
}

export interface OssSidePanelHeaderSignature {
  Args: OssSidePanelHeaderArgs;
  Element: HTMLElement;
}

export default class OssSidePanelHeader extends Component<OssSidePanelHeaderSignature> {}
