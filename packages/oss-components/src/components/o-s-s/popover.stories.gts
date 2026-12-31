import { hbs } from 'ember-cli-htmlbars';

import OSSPopover from './popover.ts';

const Template = (args) => ({
  template: hbs`
    <OSS::Popover @arrowPlacement={{this.arrowPlacement}} @title={{this.title}} @subtitle={{this.subtitle}} @size={{this.size}}>
      <:content>
        Popover content
      </:content>
    </OSS::Popover>
  `,
  context: args
});

const defaultArgs = {
  arrowPlacement: 'top',
  title: 'Popover Title',
  subtitle: 'Subtitle',
  size: 'sm'
};

export default {
  title: 'Components/OSS::Popover',
  component: OSSPopover,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: `Popover is a non-modal UI surface that displays contextual content and actions.`
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-15157'
    }
  }
};

const WithContextualActionsTemplate = (args) => ({
  template: hbs`
    <OSS::Popover @arrowPlacement={{this.arrowPlacement}} @title={{this.title}} @subtitle={{this.subtitle}} @size={{this.size}}>
      <:contextual-actions>
        Contextual Actions
      </:contextual-actions>

      <:content>
        Popover content
      </:content>
    </OSS::Popover>
  `,
  context: args
});

const WithIllustrationTemplate = (args) => ({
  template: hbs`
    <OSS::Popover @arrowPlacement={{this.arrowPlacement}} @title={{this.title}} @subtitle={{this.subtitle}} @size={{this.size}}>
      <:illustration>
        Illustration
      </:illustration>

      <:content>
        Popover content
      </:content>
    </OSS::Popover>
  `,
  context: args
});

const WithCustomTitleTemplate = (args) => ({
  template: hbs`
    <OSS::Popover @arrowPlacement={{this.arrowPlacement}} @size={{this.size}}>
      <:title>
        Custom Title
      </:title>

      <:content>
        Popover content
      </:content>
    </OSS::Popover>
  `,
  context: args
});

export const Default = {};

export const WithContextualActions = {
  render: WithContextualActionsTemplate
};

export const WithIllustration = {
  render: WithIllustrationTemplate
};

export const WithCustomTitle = {
  render: WithCustomTitleTemplate
};
