import { isDestroying, registerDestructor, unregisterDestructor } from '@ember/destroyable';
import type Owner from '@ember/owner';
import type RouterService from '@ember/routing/router-service';

export type Dialog = {
  readonly context: object;
  readonly owner: Owner;
  readonly router: RouterService;
  readonly state: { loading: boolean };
  readonly action: (() => unknown) | undefined;
  readonly resolve: (confirmed: boolean) => void;
  readonly reject: (error: unknown) => void;
  readonly dismiss: () => void;
  rendered?: { destroy(): void };
  closed: boolean;
};

let activeDialog: Dialog | undefined;

export function createDialog(fields: Omit<Dialog, 'dismiss' | 'closed' | 'rendered'>): Dialog {
  const dialog: Dialog = {
    ...fields,
    closed: false,
    // Bound once: router.off and unregisterDestructor need the reference that was registered.
    dismiss: () => dismissDialog(dialog)
  };

  return dialog;
}

export function openDialog(dialog: Dialog, rendered: { destroy(): void }): void {
  dialog.rendered = rendered;
  dialog.router.on('routeWillChange', dialog.dismiss);
  registerDestructor(dialog.context, dialog.dismiss);
  // A context that its owner never destroys (a plain object, a handler) must not keep the dialog past the owner.
  registerDestructor(dialog.owner, dialog.dismiss);
  activeDialog = dialog;
}

export function hasLoadingDialog(): boolean {
  return activeDialog?.state.loading ?? false;
}

export function dismissActiveDialog(): void {
  if (activeDialog) dismissDialog(activeDialog);
}

export function dismissDialog(dialog: Dialog): void {
  if (dialog.closed) return;
  closeDialog(dialog);
  if (!dialog.state.loading) dialog.resolve(false);
}

export function cancelDialog(dialog: Dialog, event?: Event): void {
  event?.stopPropagation();
  if (!dialog.state.loading) dismissDialog(dialog);
}

export function confirmDialog(dialog: Dialog, event?: Event): void {
  event?.stopPropagation();
  if (dialog.closed || dialog.state.loading) return;

  let outcome: unknown;
  try {
    outcome = dialog.action?.();
  } catch (error) {
    closeDialog(dialog);
    dialog.reject(error);
    return;
  }

  if (!isThenable(outcome)) {
    closeDialog(dialog);
    dialog.resolve(true);
    return;
  }

  dialog.state.loading = true;
  outcome.then(
    () => settleDialog(dialog, () => dialog.resolve(true)),
    (error: unknown) => settleDialog(dialog, () => dialog.reject(error))
  );
}

function closeDialog(dialog: Dialog): void {
  dialog.closed = true;
  dialog.router.off('routeWillChange', dialog.dismiss);
  if (!isDestroying(dialog.context)) unregisterDestructor(dialog.context, dialog.dismiss);
  if (!isDestroying(dialog.owner)) unregisterDestructor(dialog.owner, dialog.dismiss);
  if (activeDialog === dialog) activeDialog = undefined;
  dialog.rendered?.destroy();
}

function settleDialog(dialog: Dialog, finish: () => void): void {
  if (!dialog.closed) closeDialog(dialog);
  finish();
}

function isThenable(value: unknown): value is PromiseLike<unknown> {
  return typeof (value as PromiseLike<unknown> | undefined)?.then === 'function';
}
