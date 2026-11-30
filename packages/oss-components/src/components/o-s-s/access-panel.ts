import { action } from '@ember/object';
import { later } from '@ember/runloop';
import { isBlank } from '@ember/utils';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export interface OSSAccessPanelArgs {
  /** The list of elements displayed inside the panel */
  records: unknown[];
  /**
   * Distinguish the initial data loading from subsequent data loads, showing a loading state during the first loading
   */
  initialLoad: boolean;
  /**
   * Displays a loading state when true
   * @default false
   */
  loading?: boolean;
  /** Whether the records displayed are filtered by the parent or not */
  filtered?: boolean;
  /** Function triggered when the user scrolls to the bottom of the panel. */
  onBottomReached(): void;
  /** Function triggered when the user closes the panel */
  onClose(): void;
  /**
   * Function triggered whenever the user types in the search field. If undefined, the searchbar will not be displayed
   */
  onSearch?(keyword: string): void;
}

export interface OSSAccessPanelSignature {
  Args: OSSAccessPanelArgs;
  Blocks: {
    /** Content rendered at the top of the panel */
    header: [];
    /** Column headers rendered above the rows */
    columns: [];
    /** Renders each record */
    row: [record: unknown];
    /** Placeholder row rendered while loading */
    'row-skeleton': [];
    /** Rendered when there are no records */
    'empty-state': [];
    /** Rendered when the filtered records are empty */
    'no-results': [];
  };
  Element: HTMLElement;
}

export default class OSSAccessPanel extends Component<OSSAccessPanelSignature> {
  loadingRows = new Array(12);
  loadingMoreRows = new Array(3);

  @tracked searchKeyword: string = '';

  get filtered(): boolean {
    return this.args.filtered || !isBlank(this.searchKeyword);
  }

  get displayEmptyState(): boolean {
    return (this.args.records || []).length === 0 && !this.args.loading;
  }

  @action
  setupAnimation(element: HTMLDivElement): void {
    later(
      this,
      () => {
        element.classList.add('oss-access-panel-container--visible');
      },
      0
    );
  }

  @action
  onSearch(keyword: string): void {
    this.searchKeyword = keyword;
    this.args.onSearch!(this.searchKeyword);
  }
}
