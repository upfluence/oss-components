import { setModifierManager, capabilities } from '@ember/modifier';

/**
 * Used to detect clicks occuring _outside_ of the modified element.
 * This is useful especially for dropdowns to toggle content visibility
 * when the user clicks away.
 */
export default setModifierManager(
  () => ({
    capabilities: capabilities('3.22'),

    createModifier() {
      return {
        element: null,
        callback: null,
        useCapture: false,
        handler: null
      };
    },

    installModifier(state, element, { positional: [callback], named: { useCapture } }) {
      state.element = element;
      state.callback = callback;
      state.useCapture = useCapture ?? false;

      state.handler = (event) => {
        if (!element.contains(event.target)) {
          state.callback(state.element, event);
        }
      };

      document.addEventListener('click', state.handler, state.useCapture);
    },

    updateModifier(state, { positional: [callback], named: { useCapture } }) {
      state.callback = callback;

      const nextUseCapture = useCapture ?? false;
      if (nextUseCapture === state.useCapture) return;

      document.removeEventListener('click', state.handler, state.useCapture);
      state.useCapture = nextUseCapture;
      document.addEventListener('click', state.handler, state.useCapture);
    },

    destroyModifier(state) {
      document.removeEventListener('click', state.handler, state.useCapture);
    }
  }),
  class OnClickOutsideModifierManager {}
);
