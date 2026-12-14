import { setModifierManager, capabilities, type ModifierManager } from '@ember/modifier';

import type { FunctionBasedModifier } from 'ember-modifier';

import {
  installScrollReachedModifier,
  updateScrollReachedModifier,
  type ScrollReachedSignature,
  type State
} from './install-scroll-reached-modifier';

/**
 * Used to trigger an action a user reaches the bottom of the modified element.
 * This is useful especially for infinite scrolls.
 */
export default setModifierManager(
  () =>
    ({
      capabilities: capabilities('3.22'),

      createModifier() {
        return {
          element: null,
          handler: null
        };
      },

      installModifier(state: State, element: Element, { positional, named }: any) {
        installScrollReachedModifier(state, element, positional, named, (targetElement, offset) => {
          return Math.ceil(targetElement.scrollTop) + targetElement.clientHeight >= targetElement.scrollHeight - offset;
        });
      },

      updateModifier(state: State, { positional, named }: any) {
        updateScrollReachedModifier(state, positional, named);
      },

      destroyModifier(state: State) {
        state.element.removeEventListener('scroll', state.handler, false);
      }
    }) as unknown as ModifierManager<unknown>,
  class OnClickOutsideModifierManager {}
) as unknown as FunctionBasedModifier<ScrollReachedSignature>;
