/**
 * Keeps the keyboard focus inside a modal while it is open, so that Tab can't reach the page hidden behind it.
 *
 * - `trapFocus(root, returnTo)` starts trapping the focus inside `root`. It returns a function that stops it and gives
 *   the focus back to `returnTo`, by default the element that has it now. The caller moves the initial focus.
 * - Traps stack up, and only the last one is active: a confirmation opened above a modal takes over until it closes.
 * - Dropdowns opened from the modal are rendered after it in the page: Tab goes through them, then back to the modal.
 * - Like the browser, Tab stops only once in a radio group: on its checked option when there is one.
 */
type FocusTrap = {
  readonly root: HTMLElement;
  returnTo: HTMLElement | null;
};

const FOCUSABLE_SELECTOR = '[href], button, input, select, textarea, summary, iframe, [contenteditable], [tabindex]';

const traps: FocusTrap[] = [];

function activeRoot(): HTMLElement | undefined {
  return traps[traps.length - 1]?.root;
}

export function isActiveFocusTrap(root: HTMLElement): boolean {
  return activeRoot() === root;
}

export function focusedElement(): HTMLElement | null {
  return document.activeElement instanceof HTMLElement ? document.activeElement : null;
}

export function trapFocus(root: HTMLElement, returnTo: HTMLElement | null = focusedElement()): () => void {
  const trap: FocusTrap = { root, returnTo };

  if (traps.length === 0) document.addEventListener('keydown', handleTab);
  traps.push(trap);

  return () => {
    const index = traps.indexOf(trap);
    if (index === -1) return;

    const trapAbove = traps[index + 1];
    traps.splice(index, 1);
    if (traps.length === 0) document.removeEventListener('keydown', handleTab);

    if (trapAbove) trapAbove.returnTo = trap.returnTo;
    else trap.returnTo?.focus({ preventScroll: true });
  };
}

function handleTab(event: KeyboardEvent): void {
  const root = activeRoot();
  if (event.key !== 'Tab' || event.defaultPrevented || !root || root.inert) return;

  const active = document.activeElement ?? document.body;
  const scope = focusScope(root, active);
  const direction = event.shiftKey ? Node.DOCUMENT_POSITION_PRECEDING : Node.DOCUMENT_POSITION_FOLLOWING;
  if (scope && focusableElements(scope).some((element) => active.compareDocumentPosition(element) & direction)) return;

  event.preventDefault();
  const elements = focusableElements(root);
  (elements[event.shiftKey ? elements.length - 1 : 0] ?? root).focus();
}

function focusScope(root: HTMLElement, active: Element): Element | null {
  if (root.contains(active)) return root;
  if (!(root.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_FOLLOWING)) return null;

  let scope = active;
  while (scope.parentElement && !scope.parentElement.contains(root)) scope = scope.parentElement;

  return scope;
}

function isTabStop(element: HTMLElement): boolean {
  // Editable elements can be reached with Tab, but some browsers give them a `tabIndex` of -1 by default.
  const isEditable = element.isContentEditable && !element.hasAttribute('tabindex');

  return (element.tabIndex >= 0 || isEditable) && isRadioTabStop(element);
}

function isRadioTabStop(radio: HTMLElement): boolean {
  if (!(radio instanceof HTMLInputElement) || radio.type !== 'radio' || !radio.name) return true;

  const group = Array.from(document.querySelectorAll<HTMLInputElement>('input[type="radio"]:enabled')).filter(
    ({ name, form }) => name === radio.name && form === radio.form
  );
  const current = group.find((option) => option.checked) ?? group.find((option) => option === document.activeElement);

  return !current || current === radio;
}

function focusableElements(scope: Element): HTMLElement[] {
  return Array.from(scope.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (element) =>
      isTabStop(element) &&
      !element.matches(':disabled') &&
      !element.closest('[inert]') &&
      element.getClientRects().length > 0 &&
      getComputedStyle(element).visibility === 'visible'
  );
}
