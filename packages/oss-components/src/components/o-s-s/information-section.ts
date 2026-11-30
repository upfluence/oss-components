import Component from '@glimmer/component';

export interface InformationSectionArgs {
  /** The title of the section */
  title: string;
  /** The icon for the badge (SVG or FontAwesome class) */
  badgeIcon?: string;
  /** The image url for the badge */
  imageUrl?: string;
  /** The subtitle of the section (optional) */
  subtitle?: string;
  /** Sets the header background to plain gray or white based on context */
  plain?: boolean;
}

export interface InformationSectionSignature {
  Args: InformationSectionArgs;
  Blocks: {
    /** Replaces the badge built from `@icon` or `@image` */
    badge: [];
    /** Content rendered at the end of the header */
    action: [];
    /** Content rendered below the header */
    content: [];
  };
  Element: HTMLElement;
}

export default class OSSInformationSection extends Component<InformationSectionSignature> {
  get headerComputedClasses(): string {
    const plainClass = this.args.plain === false ? 'background-color-gray-50' : 'background-color-white';
    return 'fx-row fx-malign-space-between fx-xalign-center padding-px-18 ' + plainClass;
  }
}
