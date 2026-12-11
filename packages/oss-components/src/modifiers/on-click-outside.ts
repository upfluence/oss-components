import { setModifierManager, capabilities, type ModifierManager } from '@ember/modifier';

import type { FunctionBasedModifier } from 'ember-modifier';

type Callback = (element: Element, event: MouseEvent) => unknown;
type Args = {
  positional: [Callback];
  named: { useCapture?: boolean };
};
type State = {
  element: Element;
  callback: Callback;
  useCapture: boolean;
  handler: (event: MouseEvent) => void;
};

interface OnClickOutsideSignature {
  Element: Element;
  Args: { Positional: [callback: Callback]; Named: { useCapture?: boolean } };
}

/**
 * Used to detect clicks occuring _outside_ of the modified element.
 * This is useful especially for dropdowns to toggle content visibility
 * when the user clicks away.
 */
export default setModifierManager(
  () =>
    ({
      capabilities: capabilities('3.22'),

      createModifier() {
        return {
          element: null,
          callback: null,
          useCapture: false,
          handler: null
        };
      },

      installModifier(state: State, element: Element, { positional: [callback], named: { useCapture } }: Args) {
        state.element = element;
        state.callback = callback;
        state.useCapture = useCapture ?? false;

        state.handler = (event: MouseEvent) => {
          if (!element.contains(event.target as Node)) {
            state.callback(state.element, event);
          }
        };

        document.addEventListener('click', state.handler, state.useCapture);
      },

      updateModifier(state: State, { positional: [callback], named: { useCapture } }: Args) {
        state.callback = callback;

        const nextUseCapture = useCapture ?? false;
        if (nextUseCapture === state.useCapture) return;

        document.removeEventListener('click', state.handler, state.useCapture);
        state.useCapture = nextUseCapture;
        document.addEventListener('click', state.handler, state.useCapture);
      },

      destroyModifier(state: State) {
        document.removeEventListener('click', state.handler, state.useCapture);
      }
    }) as unknown as ModifierManager<unknown>,
  class OnClickOutsideModifierManager {}
) as unknown as FunctionBasedModifier<OnClickOutsideSignature>;
