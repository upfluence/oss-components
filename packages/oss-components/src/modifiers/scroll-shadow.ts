import { setModifierManager, capabilities, type ModifierManager } from '@ember/modifier';

const SCROLL_SHADOW_CLASS = 'scroll-shadow';
const SCROLL_SHADOW_TOP_CLASS = 'scroll-shadow--top';
const SCROLL_SHADOW_BOTTOM_CLASS = 'scroll-shadow--bottom';
const SCROLLBAR_WIDTH_PROPERTY = '--scroll-shadow-scrollbar-width';

type ColorAvailable = 'field' | undefined;
type ScrollShadowNamedArgs = {
  color?: ColorAvailable;
  followScroll?: boolean;
};
type State = {
  element: Element;
  resizeObserver: ResizeObserver;
  mutationObserver?: MutationObserver;
  scrollListener?: () => void;
};

function colorCSSClass(color: ColorAvailable): string {
  return `scroll-shadow--${color || 'default'}`;
}

function installScrollbarShadow(state: State, element: Element, named: ScrollShadowNamedArgs): void {
  state.resizeObserver = new ResizeObserver((entries: ResizeObserverEntry[]) => {
    const observedEntry = entries.find((entry) => {
      return entry.target === element;
    });

    if (observedEntry) {
      const hasScrollbar = observedEntry.target.scrollHeight > observedEntry.target.clientHeight;

      if (hasScrollbar && !element.classList.contains(SCROLL_SHADOW_CLASS)) {
        window.requestAnimationFrame(() => {
          element.classList.add(SCROLL_SHADOW_CLASS, colorCSSClass(named.color));
        });
      } else if (!hasScrollbar && element.classList.contains(SCROLL_SHADOW_CLASS)) {
        window.requestAnimationFrame(() => {
          element.classList.remove(SCROLL_SHADOW_CLASS, colorCSSClass(named.color));
        });
      }
    }
  });

  state.resizeObserver.observe(element);
}

function installScrollPositionShadows(state: State, element: HTMLElement, named: ScrollShadowNamedArgs): void {
  const updateShadows = (): void => {
    window.requestAnimationFrame(() => {
      const canScrollUp = element.scrollTop > 0;
      const canScrollDown = Math.ceil(element.scrollTop) + element.clientHeight < element.scrollHeight - 1;

      element.style.setProperty(SCROLLBAR_WIDTH_PROPERTY, `${element.offsetWidth - element.clientWidth}px`);
      element.classList.add(colorCSSClass(named.color));
      element.classList.toggle(SCROLL_SHADOW_TOP_CLASS, canScrollUp);
      element.classList.toggle(SCROLL_SHADOW_BOTTOM_CLASS, canScrollDown);
    });
  };

  element.classList.add(colorCSSClass(named.color));

  state.scrollListener = updateShadows;
  element.addEventListener('scroll', updateShadows, { passive: true });

  state.resizeObserver = new ResizeObserver(updateShadows);
  state.resizeObserver.observe(element);

  state.mutationObserver = new MutationObserver(updateShadows);
  state.mutationObserver.observe(element, { childList: true, subtree: true, characterData: true });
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

      installModifier(state: State, element: HTMLElement, args: { named: ScrollShadowNamedArgs }): void {
        state.element = element;

        if (args.named.followScroll) {
          installScrollPositionShadows(state, element, args.named);
        } else {
          installScrollbarShadow(state, element, args.named);
        }
      },

      updateModifier(): void {},

      destroyModifier(state: State): void {
        state.resizeObserver.unobserve(state.element);
        state.mutationObserver?.disconnect();

        if (state.scrollListener) {
          state.element.removeEventListener('scroll', state.scrollListener);
        }
      }
    }) as unknown as ModifierManager<unknown>,
  class scrollShadow {}
);
