import { setModifierManager, capabilities, type ModifierManager } from '@ember/modifier';

import type { FunctionBasedModifier } from 'ember-modifier';

interface EnableInputAutofocusSignature {
  Element: HTMLElement;
}

export default setModifierManager(
  () =>
    ({
      capabilities: capabilities('3.22'),

      createModifier(): object {
        return {
          element: null
        };
      },

      installModifier(state: any, element: HTMLElement): void {
        state.element = element;
        const localElement =
          element.tagName.toLowerCase() === 'input'
            ? (element as HTMLInputElement)
            : (element.querySelector('input:not([disabled])') as HTMLInputElement);

        if (!localElement.disabled) {
          localElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          localElement.focus({ preventScroll: true });
        } else {
          return;
        }
      },

      updateModifier(): void {},

      destroyModifier(): void {} // keep even if empty
    }) as unknown as ModifierManager<unknown>,
  class EnableInputAutofocusModifierManager {}
) as unknown as FunctionBasedModifier<EnableInputAutofocusSignature>;
