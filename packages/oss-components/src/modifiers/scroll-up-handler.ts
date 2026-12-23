import { modifier } from 'ember-modifier';

/**
 * Used on a "back to top" element: it receives the `visible` class once the container is scrolled,
 * and smoothly scrolls the container back to the top on click.
 * The container must already be in the DOM when the modifier is installed.
 */
export default modifier(
  (element: HTMLElement, _: [], named: { container: string }) => {
    const { container } = named;

    const containerElement = container ? document.querySelector(container) : null;

    if (!containerElement) return;

    function scrollHandler(this: HTMLElement) {
      if (this.scrollTop > 0) element.classList.add('visible');
      else element.classList.remove('visible');
    }

    function scrollUpHandler() {
      containerElement!.scrollTo({ top: 0, behavior: 'smooth' });
    }

    containerElement.addEventListener('scroll', scrollHandler);
    element.addEventListener('click', scrollUpHandler);

    return () => {
      containerElement.removeEventListener('scroll', scrollHandler);
      element.removeEventListener('click', scrollUpHandler);
    };
  },
  { eager: false }
);
