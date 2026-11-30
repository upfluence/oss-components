import Component from '@glimmer/component';

export interface OSSContentPanelSignature {
  Blocks: {
    /** Content of the panel */
    default: [];
  };
  Element: HTMLElement;
}

export default class OSSContentPanel extends Component<OSSContentPanelSignature> {}
