import { setComponentTemplate } from '@ember/component';
import templateOnly from '@ember/component/template-only';
import { assert } from '@ember/debug';
import { fn, hash } from '@ember/helper';
import { getOwner } from '@ember/owner';
import type Owner from '@ember/owner';
import { renderComponent } from '@ember/renderer';
import type RouterService from '@ember/routing/router-service';
import { precompileTemplate } from '@ember/template-compilation';
import { isTesting } from '@embroider/macros';
import { tracked } from '@glimmer/tracking';

import type { IntlService } from 'ember-intl';

import OSSDialog, { type Skin as DialogSkin } from '../components/o-s-s/dialog';
import {
  cancelDialog,
  confirmDialog,
  createDialog,
  dismissActiveDialog,
  hasLoadingDialog,
  openDialog
} from './private/confirmation-utils';

type Content = ReturnType<IntlService['t']>;
type Texts = {
  title?: Content;
  subtitle?: Content;
  confirmLabel?: Content;
  cancelLabel?: Content;
};
type Text<T, A extends unknown[]> = Content | ((self: T, ...args: A) => Content);
type ConfirmOptions = Texts & {
  baseTranslationKey?: string;
  skin?: DialogSkin;
  icon?: string;
  dataControlName?: string;
  onConfirm?: () => unknown;
};

export type ConfirmableOptions<T, A extends unknown[]> = {
  baseTranslationKey?: string;
  title?: Text<T, A>;
  subtitle?: Text<T, A>;
  confirmLabel?: Text<T, A>;
  cancelLabel?: Text<T, A>;
  skin?: DialogSkin;
  icon?: string;
  dataControlName?: string;
  when?: (self: T, ...args: A) => boolean;
};

const DEFAULT_DATA_CONTROL_NAME = 'confirmable-dialog';

class ConfirmationState {
  @tracked loading: boolean = false;

  constructor(
    readonly texts: Texts,
    readonly skin: DialogSkin | undefined,
    readonly icon: string | undefined,
    readonly dataControlName: string
  ) {}
}

const ConfirmationDialog = setComponentTemplate(
  precompileTemplate(
    `<div class="confirmable-dialog">
      <OSSDialog
        @title={{@state.texts.title}}
        @subtitle={{@state.texts.subtitle}}
        @skin={{@state.skin}}
        @icon={{@state.icon}}
        @mainAction={{hash
          label=@state.texts.confirmLabel
          action=(fn confirmDialog @dialog)
          loading=@state.loading
        }}
        @secondaryAction={{hash label=@state.texts.cancelLabel action=(fn cancelDialog @dialog)}}
        data-control-name={{@state.dataControlName}}
      />
    </div>`,
    { strictMode: true, scope: () => ({ OSSDialog, hash, fn, confirmDialog, cancelDialog }) }
  ),
  templateOnly()
);

const HOST_ID = 'confirmable-dialog-host';

function hostElement(): HTMLElement {
  let host = document.getElementById(HOST_ID);

  if (!host) {
    host = document.createElement('div');
    host.id = HOST_ID;
    ((isTesting() && document.getElementById('ember-testing')) || document.body).append(host);
  }

  return host;
}

function translate(owner: Owner, baseTranslationKey: string | undefined, suffix: string): Content | undefined {
  if (!baseTranslationKey) return undefined;

  const intl = owner.lookup('service:intl') as IntlService;
  const key = `${baseTranslationKey}.${suffix}`;

  assert(`[pattern][confirmation] Missing translation "${key}"`, intl.exists(key));

  return intl.t(key);
}

export function confirm(context: object, options: ConfirmOptions): Promise<boolean> {
  const owner = getOwner(context);

  assert('[pattern][confirmation] The context must have an owner (component, controller, route or service)', owner);

  const texts: Texts = {
    title: options.title ?? translate(owner, options.baseTranslationKey, 'title'),
    subtitle: options.subtitle ?? translate(owner, options.baseTranslationKey, 'subtitle'),
    confirmLabel: options.confirmLabel ?? translate(owner, options.baseTranslationKey, 'confirm'),
    cancelLabel: options.cancelLabel ?? translate(owner, options.baseTranslationKey, 'cancel')
  };
  assert(
    '[pattern][confirmation] A title, a confirmLabel and a cancelLabel are mandatory, either directly or through a baseTranslationKey',
    texts.title && texts.confirmLabel && texts.cancelLabel
  );

  if (hasLoadingDialog()) return Promise.resolve(false);
  dismissActiveDialog();

  const router = owner.lookup('service:router') as RouterService;
  const state = new ConfirmationState(
    texts,
    options.skin,
    options.icon,
    options.dataControlName ?? DEFAULT_DATA_CONTROL_NAME
  );

  return new Promise<boolean>((resolve, reject) => {
    const dialog = createDialog({ context, owner, router, state, action: options.onConfirm, resolve, reject });

    openDialog(dialog, renderComponent(ConfirmationDialog, { into: hostElement(), owner, args: { state, dialog } }));
  });
}

function resolveText<T, A extends unknown[]>(text: Text<T, A> | undefined, self: T, args: A): Content | undefined {
  return typeof text === 'function' ? text(self, ...args) : text;
}

export function confirmable<T extends object, A extends unknown[] = unknown[]>(options: ConfirmableOptions<T, A>) {
  return function <M extends (this: T, ...args: A) => unknown>(
    _target: T,
    key: string,
    descriptor: TypedPropertyDescriptor<M>
  ): TypedPropertyDescriptor<M> {
    const original = descriptor.value;

    assert(
      `[pattern][confirmation] \`${key}\` must be a method. If it is also an \`@action\`, put \`@action\` above \`@confirmable\`.`,
      typeof original === 'function'
    );

    const openDialogs = new WeakMap<T, Promise<boolean>>();

    descriptor.value = function (this: T, ...args: A): unknown {
      if (options.when && !options.when(this, ...args)) {
        return original.apply(this, args);
      }

      let dialog = openDialogs.get(this);

      if (!dialog) {
        dialog = confirm(this, {
          baseTranslationKey: options.baseTranslationKey,
          title: resolveText(options.title, this, args),
          subtitle: resolveText(options.subtitle, this, args),
          confirmLabel: resolveText(options.confirmLabel, this, args),
          cancelLabel: resolveText(options.cancelLabel, this, args),
          skin: options.skin,
          icon: options.icon,
          dataControlName: options.dataControlName,
          onConfirm: () => original.apply(this, args)
        }).finally(() => openDialogs.delete(this));

        openDialogs.set(this, dialog);
      }

      return dialog.then(() => undefined);
    } as M;

    return descriptor;
  };
}
