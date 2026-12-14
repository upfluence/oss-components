import { setModifierManager, capabilities, type ModifierManager } from '@ember/modifier';
import { run } from '@ember/runloop';
import type { htmlSafe } from '@ember/template';
import { isEmpty } from '@ember/utils';
import { isTesting } from '@embroider/macros';

import type { FunctionBasedModifier } from 'ember-modifier';

import { createAnimation } from '../utils/animation-manager';
import Dope, { type Placement } from '../utils/dope';
import { hasOverflow, type OverflowDirection } from '../utils/element';

type TooltipContent = string | ReturnType<typeof htmlSafe>;

type TooltipConfig = {
  title?: TooltipContent;
  placement?: Placement;
  trigger?: string;
  subtitle?: TooltipContent;
  icon?: string;
  html?: boolean;
  displayOnlyOnOverflow?: boolean;
  overflowDirection?: OverflowDirection;
};

type EnableTooltipArgs = {
  named: TooltipConfig;
};

interface EnableTooltipSignature {
  Element: HTMLElement;
  Args: { Named: TooltipConfig };
}

type EnableTooltipState = {
  originElement: HTMLElement;
  tooltipElement: HTMLElement | null;
  tooltipConfig: TooltipConfig;
  animation: Animation;
  setTimeoutId: ReturnType<typeof setTimeout> | null;
  isRendered: boolean;
};

export const ANIMATION_DURATION = 250;
export const RENDERING_DELAY = 300;
const DEFAULT_CONFIGURATION = {
  placement: 'bottom' as Placement,
  trigger: 'hover focus',
  html: false
};

function setElementContent(element: HTMLElement, value?: TooltipContent, htmlSafe?: boolean): void {
  if (htmlSafe) {
    element.innerHTML = value?.toString() || '';
    element.dataset.htmlSafe = 'true';
  } else {
    element.innerText = value?.toString() || '';
  }
}

function generateTitle(container: HTMLElement, title?: TooltipContent, html?: boolean): void {
  if (!title) return;
  const titleSpan = document.createElement('span');
  titleSpan.className = 'title';
  setElementContent(titleSpan, title, html);
  container.append(titleSpan);
}

function generateIcon(container: HTMLElement, icon?: string): void {
  if (!icon) return;
  const iconI = document.createElement('i');
  iconI.className = icon;
  container.append(iconI);
}

function generateSubTitle(container: HTMLElement, subtitle?: TooltipContent, html?: boolean): void {
  if (!subtitle) return;
  const subtitleSpan = document.createElement('span');
  subtitleSpan.className = 'subtitle';
  setElementContent(subtitleSpan, subtitle, html);
  container.append(subtitleSpan);
}

function noopEvent(event: Event): void {
  event.stopPropagation();
}

function generateHTMLStructure(state: EnableTooltipState): void {
  const { title, subtitle, icon, html, placement } = state.tooltipConfig;
  state.tooltipElement = document.createElement('div');
  state.tooltipElement.className = 'upf-tooltip';
  state.tooltipElement.dataset.placement = placement;
  const titleContainer = document.createElement('div');
  titleContainer.className = 'title-container';

  generateIcon(titleContainer, icon);
  generateTitle(titleContainer, title, html);
  state.tooltipElement.append(titleContainer);
  generateSubTitle(state.tooltipElement, subtitle, html);

  state.tooltipElement.addEventListener('click', noopEvent);

  if (isTesting()) {
    document.querySelector('#ember-testing')?.append(state.tooltipElement);
  } else {
    document.body.append(state.tooltipElement);
  }
}

function delayedRender(state: EnableTooltipState): void {
  if (
    state.tooltipConfig.displayOnlyOnOverflow &&
    !hasOverflow(state.originElement, state.tooltipConfig.overflowDirection)
  ) {
    return;
  }

  if (isEmpty(state.tooltipConfig.title) || state.isRendered || state.setTimeoutId) return;
  state.setTimeoutId = setTimeout(() => {
    renderTooltip(state);
  }, RENDERING_DELAY);
}

function computePosition(state: EnableTooltipState) {
  const { placement } = state.tooltipConfig;
  new Dope().computePosition(
    state.tooltipElement!,
    state.originElement,
    {
      placement: placement,
      cssVariableName: 'modifier-tooltip',
      targetOffset: 9,
      viewportOffset: 6
    },
    { defaultRotation: 0, height: 4, width: 8 }
  );
}

function renderTooltip(state: EnableTooltipState): void {
  generateHTMLStructure(state);
  computePosition(state);

  state.animation = createAnimation(state.tooltipElement!, [{ opacity: 0 }, { opacity: 1 }], {
    duration: ANIMATION_DURATION,
    fill: 'forwards'
  });
  state.animation.play();
  state.isRendered = true;
  state.setTimeoutId = null;
}

function destroyWithEvent(state: EnableTooltipState, event?: Event) {
  const relatedTarget = (<MouseEvent>event)?.relatedTarget;
  if (relatedTarget instanceof Node && state.originElement.contains(relatedTarget)) return;

  destroy(state);
}

function destroy(state: EnableTooltipState): void {
  if (state.setTimeoutId) {
    clearTimeout(state.setTimeoutId);
    state.setTimeoutId = null;
  }

  if (!state.isRendered) return;

  state.animation.reverse();
  state.animation.finished.then(() => {
    run(() => {
      state.tooltipElement?.removeEventListener('click', noopEvent);
      state.tooltipElement?.remove();
      state.isRendered = false;
      state.tooltipElement = null;
    });
  });
}

function setDefaultConfiguration(state: EnableTooltipState, args: EnableTooltipArgs): void {
  state.tooltipConfig = {
    ...args.named,
    ...{
      placement: args.named.placement || DEFAULT_CONFIGURATION.placement,
      trigger: args.named.trigger || DEFAULT_CONFIGURATION.trigger,
      html: args.named.html || DEFAULT_CONFIGURATION.html
    }
  };
}

export function initEventListener(state: EnableTooltipState, element: HTMLElement): void {
  const { trigger } = state.tooltipConfig;
  const triggerEvents = trigger?.split(' ') || [];

  if (triggerEvents.includes('hover')) {
    element.addEventListener('mouseover', () => {
      delayedRender(state);
    });

    element.addEventListener('mouseout', (event) => {
      destroyWithEvent(state, event);
    });
  }

  if (triggerEvents.length === 1 && triggerEvents[0] === 'hover') {
    element.addEventListener('click', (event) => {
      destroyWithEvent(state, event);
    });
  }

  if (triggerEvents.includes('focus')) {
    element.addEventListener('focusin', () => {
      delayedRender(state);
    });

    element.addEventListener('focusout', (event) => {
      destroyWithEvent(state, event);
    });
  }
}

export default setModifierManager(
  () =>
    ({
      capabilities: capabilities('3.22'),

      createModifier() {
        return {
          element: null,
          tooltip: null,
          attrs: null,
          animation: null,
          setTimeoutId: null,
          isRendered: false
        };
      },

      installModifier(state: EnableTooltipState, element: HTMLElement, args: EnableTooltipArgs) {
        state.originElement = element;
        setDefaultConfiguration(state, args);
        initEventListener(state, element);
      },

      updateModifier(state: EnableTooltipState, args: EnableTooltipArgs) {
        setDefaultConfiguration(state, args);

        if (!state.tooltipElement) return;
        const { title, subtitle, icon, html } = state.tooltipConfig;

        const titleSpan = state.tooltipElement.querySelector('.title-container .title');
        if (titleSpan) {
          setElementContent(<HTMLElement>titleSpan, title, html);
        }
        const subtitleSpan = state.tooltipElement.querySelector('.subtitle');
        if (subtitleSpan) {
          setElementContent(<HTMLElement>subtitleSpan, subtitle, html);
        }
        const iconI = state.tooltipElement.querySelector('.title-container i');
        if (iconI && icon) {
          iconI.className = icon;
        }

        computePosition(state);
      },

      destroyModifier(state: EnableTooltipState) {
        destroy(state);
      }
    }) as unknown as ModifierManager<unknown>,
  class EnableTooltipModifierNewManager {}
) as unknown as FunctionBasedModifier<EnableTooltipSignature>;
