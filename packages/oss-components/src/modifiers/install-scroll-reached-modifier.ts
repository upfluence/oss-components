export type State = {
  element: Element;
  callback: Callback;
  offset: number;
  handler: (event: Event) => unknown;
};

type Callback = (...args: [Element, Event]) => unknown;
type ShouldTrigger = (...args: [Element, number]) => boolean;

export interface ScrollReachedSignature {
  Element: Element;
  Args: { Positional: [callback: Callback]; Named: { offset?: number } };
}

const TRIGGER_OFFSET = 20;

export function installScrollReachedModifier(
  state: State,
  element: Element,
  positional: [Callback],
  named: { offset?: number },
  shouldTrigger: ShouldTrigger
): void {
  state.element = element;
  updateScrollReachedModifier(state, positional, named);

  state.handler = (event: Event): void => {
    if (shouldTrigger(state.element, state.offset)) {
      state.callback(state.element, event);
    }
  };

  state.element.addEventListener('scroll', state.handler, false);
}

export function updateScrollReachedModifier(state: State, positional: [Callback], named: { offset?: number }): void {
  const [callback] = positional;
  const { offset = TRIGGER_OFFSET } = named;

  state.callback = callback;
  state.offset = offset;
}
