import Controller from '@ember/controller';
import { action } from '@ember/object';
import { service } from '@ember/service';
import { htmlSafe, type SafeString } from '@ember/template';
import { tracked } from '@glimmer/tracking';

import type ToastService from '@upfluence/oss-components/services/toast';

type Item = { name: string };

export default class Overlay extends Controller {
  @service declare toast: ToastService;

  @tracked showPopover: boolean = false;
  @tracked showDialog: boolean = false;
  @tracked showModalDialog: boolean = false;
  @tracked showFullscreenModal: boolean = false;
  @tracked showDiscardDialog: boolean = false;
  @tracked selectedItem: Item | null = null;
  @tracked searchKeyword: string = '';
  @tracked showSplitModal: boolean = false;
  @tracked showSidePanel: boolean = false;

  items: Item[] = [{ name: 'First' }, { name: 'Second' }, { name: 'Third' }];

  get filteredItems(): Item[] {
    return this.items.filter(({ name }) => name.toLowerCase().includes(this.searchKeyword.toLowerCase()));
  }

  get translatedHTMLTitle(): SafeString {
    return htmlSafe('This title can take a <em>string</em> or a <em>safeString</em>');
  }

  @action
  openPopover(event: PointerEvent): void {
    event.stopPropagation();
    this.showPopover = true;
  }

  @action
  openDialog(event: PointerEvent): void {
    event.stopPropagation();
    this.showDialog = true;
  }

  @action
  onDialogMainAction(): void {
    console.log('Discard changes');
    this.showDialog = false;
  }

  @action
  onDialogSecondaryAction(): void {
    console.log('Keep editing');
    this.showDialog = false;
  }

  @action
  openModalDialog(event: PointerEvent): void {
    event.stopPropagation();
    this.showModalDialog = true;
  }

  @action
  closeModalDialog(): void {
    this.showModalDialog = false;
  }

  @action
  saveModalDialog(): void {
    console.log('Changes have been saved');
    this.showModalDialog = false;
  }

  @action
  openFullscreenModal(): void {
    this.showFullscreenModal = true;
  }

  @action
  requestFullscreenModalClose(): void {
    this.showDiscardDialog = true;
  }

  @action
  keepEditing(): void {
    this.showDiscardDialog = false;
  }

  @action
  closeFullscreenModal(): void {
    this.showDiscardDialog = false;
    this.showFullscreenModal = false;
  }

  @action
  onSelect(item: Item): void {
    this.selectedItem = item;
    this.searchKeyword = '';
  }

  @action
  onSearch(keyword: string): void {
    this.searchKeyword = keyword;
  }

  @action
  showToast(): void {
    this.toast.success('It stays clickable above the modal', 'Toast');
  }

  @action
  openSplitModal(event: PointerEvent): void {
    event.stopPropagation();
    this.showSplitModal = true;
  }

  @action
  closeSplitModal(): void {
    this.showSplitModal = false;
  }

  @action
  openSidePanel(event: PointerEvent): void {
    event.stopPropagation();
    this.showSidePanel = true;
  }

  @action
  closeSidePanel(): void {
    this.showSidePanel = false;
  }

  @action
  onReturn(): void {
    console.log('Function onReturn was called');
  }
}
