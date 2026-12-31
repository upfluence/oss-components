// Several modals can disable the same element: it is only enabled again once they all have released it.
const holds = new WeakMap<HTMLElement, number>();

export function disableElement(element: HTMLElement): void {
  holds.set(element, (holds.get(element) ?? 0) + 1);
  element.inert = true;
}

export function enableElement(element: HTMLElement): void {
  const remaining = (holds.get(element) ?? 0) - 1;

  if (remaining > 0) {
    holds.set(element, remaining);
    return;
  }

  holds.delete(element);
  element.inert = false;
}

/**
 * What a modal makes `inert` while it is open, and the element that gets the focus back when it closes.
 *
 * Create it before the modal renders: what the modal's own content appends to the page or focuses is then left out.
 */
export default class ModalBackground {
  private returnFocusTo = document.activeElement;
  private modal: HTMLElement | null = null;
  private disabled: HTMLElement[] = [];
  private elements: HTMLElement[];

  constructor(elements: Iterable<Element>) {
    this.elements = Array.from(elements).filter(
      (element): element is HTMLElement => element instanceof HTMLElement && (!element.inert || holds.has(element))
    );
  }

  disable(modal: HTMLElement): void {
    this.modal = modal;
    this.disabled = this.elements.filter((element) => !element.contains(modal));
    this.disabled.forEach(disableElement);
  }

  restore(): void {
    this.disabled.forEach(enableElement);
    this.disabled = [];

    // The user may have moved on to another part of the page, such as a chat.
    const focused = document.activeElement;
    const isFocusElsewhere = focused && focused !== document.body && !this.modal?.contains(focused);
    if (!isFocusElsewhere && this.returnFocusTo instanceof HTMLElement)
      this.returnFocusTo.focus({ preventScroll: true });
  }
}
