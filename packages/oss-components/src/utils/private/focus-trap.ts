type FocusTrap = {
  readonly root: HTMLElement;
  returnTo: HTMLElement | null;
};

const FOCUSABLE_SELECTOR = '[href], button, input, select, textarea, [tabindex]';

// Only the last trap is active: a dialog opened above a modal suspends the modal's trap until it closes.
const traps: FocusTrap[] = [];

function activeRoot(): HTMLElement | undefined {
  return traps[traps.length - 1]?.root;
}

export function isActiveFocusTrap(root: HTMLElement): boolean {
  return activeRoot() === root;
}

/**
 * Keeps the keyboard focus inside `root` until the returned function is called, which gives the focus back to the
 * element that had it. The caller moves the initial focus.
 */
export function trapFocus(root: HTMLElement): () => void {
  const trap: FocusTrap = {
    root,
    returnTo: document.activeElement instanceof HTMLElement ? document.activeElement : null
  };

  if (traps.length === 0) document.addEventListener('keydown', handleTab);
  traps.push(trap);

  return () => {
    const index = traps.indexOf(trap);
    if (index === -1) return;

    const trapAbove = traps[index + 1];
    traps.splice(index, 1);
    if (traps.length === 0) document.removeEventListener('keydown', handleTab);

    // Closed from below: the trap above keeps the focus, and gives it back to where this one would have.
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

// Dropdowns opened from `root` are portaled after it: Tab moves through them before coming back to `root`.
function focusScope(root: HTMLElement, active: Element): Element | null {
  if (root.contains(active)) return root;
  if (!(root.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_FOLLOWING)) return null;

  let scope = active;
  while (scope.parentElement && !scope.parentElement.contains(root)) scope = scope.parentElement;

  return scope;
}

function focusableElements(scope: Element): HTMLElement[] {
  return Array.from(scope.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (element) =>
      element.tabIndex >= 0 &&
      !element.matches(':disabled') &&
      !element.closest('[inert]') &&
      element.getClientRects().length > 0
  );
}
