import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSEmptyState, { type OSSEmptyStateArgs } from './empty-state.ts';

const Template = (args: OSSEmptyStateArgs) => ({
  template: hbs`<OSS::EmptyState @badgeIcon={{this.badgeIcon}} @title={{this.title}} @subtitle={{this.subtitle}} @size={{this.size}} />`,
  context: args
});

const defaultArgs: Partial<OSSEmptyStateArgs> = {
  badgeIcon: 'fa-thumbs-up',
  title: 'Empty State Title',
  subtitle: 'Additional information here',
  size: 'md'
};

const meta = {
  title: 'Components/OSS::EmptyState',
  component: OSSEmptyState,
  argTypes: {
    // Docgen reads intl and SafeString args as `any`, which gets an object control.
    title: { control: 'text', table: { type: { summary: 'string | SafeString' } } },
    subtitle: { control: 'text', table: { type: { summary: 'string | SafeString' } } }
  },
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A component used when there is nothing to display on a page'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=4110-3753&t=JuSMzlMX9VPAFjWU-4'
    }
  }
} satisfies Meta<OSSEmptyStateArgs>;

export default meta;
type Story = StoryObj<OSSEmptyStateArgs>;

const ImageTemplate = (args: OSSEmptyStateArgs) => ({
  template: hbs`<OSS::EmptyState @badgeIcon={{this.badgeIcon}} @title={{this.title}} @subtitle={{this.subtitle}} @size={{this.size}}>
    <:image>
      <OSS::Illustration @src="/@upfluence/oss-components/assets/images/no-records.svg" />
    </:image>
  </OSS::EmptyState>`,
  context: args
});

const ActionTemplate = (args: OSSEmptyStateArgs) => ({
  template: hbs`<OSS::EmptyState @badgeIcon={{this.badgeIcon}} @title={{this.title}} @subtitle={{this.subtitle}} @size={{this.size}}>
    <:actions>
      <OSS::Button @label="Click me" />
    </:actions>
  </OSS::EmptyState>`,
  context: args
});

const TitleTemplate = (args: OSSEmptyStateArgs) => ({
  template: hbs`<OSS::EmptyState @badgeIcon={{this.badgeIcon}} @subtitle={{this.subtitle}} @size={{this.size}}>
    <:title>
      <span>{{this.title}}</span>
    </:title>
  </OSS::EmptyState>`,
  context: args
});

export const Default: Story = {};

export const UsageWithImage: Story = {
  render: ImageTemplate
};

export const UsageWithActions: Story = {
  render: ActionTemplate
};

export const UsageWithTitleBlock: Story = {
  render: TitleTemplate
};
