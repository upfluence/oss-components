import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSPopover, { type OSSPopoverArgs } from './popover.ts';

const Template = (args: OSSPopoverArgs) => ({
  template: hbs`
    <OSS::Popover @arrowPlacement={{this.arrowPlacement}} @title={{this.title}} @subtitle={{this.subtitle}} @size={{this.size}}>
      <:content>
        Popover content
      </:content>
    </OSS::Popover>
  `,
  context: args
});

const defaultArgs: Partial<OSSPopoverArgs> = {
  arrowPlacement: 'top',
  title: 'Popover Title',
  subtitle: 'Subtitle',
  size: 'sm'
};

const meta = {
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
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=4559-5946&p=f&t=AsdGbaychQPIaGnK-0'
    }
  }
} satisfies Meta<OSSPopoverArgs>;

export default meta;
type Story = StoryObj<OSSPopoverArgs>;

const WithContextualActionsTemplate = (args: OSSPopoverArgs) => ({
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

const WithIllustrationTemplate = (args: OSSPopoverArgs) => ({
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

const WithCustomTitleTemplate = (args: OSSPopoverArgs) => ({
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

export const Default: Story = {};

export const WithContextualActions: Story = {
  render: WithContextualActionsTemplate
};

export const WithIllustration: Story = {
  render: WithIllustrationTemplate
};

export const WithCustomTitle: Story = {
  render: WithCustomTitleTemplate
};
