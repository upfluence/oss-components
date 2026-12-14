import Component from '@glimmer/component';

export const SMART_BLOB_SIZES = ['xs', 'sm', 'md', 'xl'] as const;
type Size = (typeof SMART_BLOB_SIZES)[number];

export interface SmartBlobArgs {
  /**
   * Displays the loading state when true
   * @default false
   */
  loading?: boolean;
  /**
   * Sets the blob size
   * @default 'md'
   */
  size?: Size;
}

export interface SmartBlobSignature {
  Args: SmartBlobArgs;
  Element: HTMLElement;
}

export default class SmartBlob extends Component<SmartBlobSignature> {
  get size(): Size {
    return this.args.size ?? 'md';
  }

  get loadingClass(): string {
    return this.args.loading ? 'fade-in' : 'fade-out';
  }

  get inactiveClass(): string {
    return this.args.loading ? 'fade-out' : 'fade-in';
  }

  get computedClass(): string {
    const classes = ['smart-blob-container'];

    if (this.args.loading) {
      classes.push('smart-blob-container--active');
    }

    classes.push(`smart-blob-container--${this.size}`);

    return classes.join(' ');
  }
}
