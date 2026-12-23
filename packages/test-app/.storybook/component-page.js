import { Figma } from '@storybook/addon-designs/blocks';
import { Description, useOf } from '@storybook/addon-docs/blocks';
import { parameters } from 'ember-storybook/client/docs/config';
import { Children, createElement, Fragment } from 'react';

const GUIDELINES = "Do's & Don'ts";

function FigmaGuidelines({ url }) {
  const embed = new URL(url);

  ['footer', 'viewport-controls', 'page-selector'].forEach((control) => embed.searchParams.set(control, 'false'));

  return createElement(Figma, { url: embed.href, height: '27%', collapsable: false });
}

// ember-storybook's docs page has no slot for our own blocks, so it is called as a function (it only returns its list of
// blocks) and the guidelines go after the description.
export default function ComponentPage() {
  const { preparedMeta } = useOf('meta', ['meta']);
  const blocks = Children.toArray(parameters.docs.page().props.children);
  const guidelines = [preparedMeta.parameters.design].flat().find((design) => design?.name === GUIDELINES);

  if (guidelines) {
    const position = blocks.findIndex(({ type }) => type === Description) + 1 || blocks.length;

    blocks.splice(position, 0, createElement(FigmaGuidelines, { key: 'guidelines', url: guidelines.url }));
  }

  return createElement(Fragment, null, blocks);
}
