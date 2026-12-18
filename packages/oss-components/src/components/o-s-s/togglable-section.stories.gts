import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSTogglableSection, { type TogglableSectionArgs } from './togglable-section.ts';

const Template = (args: TogglableSectionArgs) => ({
  template: hbs`
    <OSS::TogglableSection
      @title={{this.title}} @subtitle={{this.subtitle}} @toggled={{this.toggled}} @iconUrl={{this.iconUrl}}
      @badgeIcon={{this.badgeIcon}} @icon={{this.icon}} @onChange={{this.onChange}}
      @disabled={{this.disabled}} @size={{this.size}} @switchable={{this.switchable}}>
      <:contents>
        Setting content
      </:contents>
    </OSS::TogglableSection>
  `,
  context: args
});

const defaultArgs: Partial<TogglableSectionArgs> = {
  title: 'Settings',
  subtitle: 'Subtitle string',
  toggled: false,
  iconUrl: '',
  badgeIcon: 'fa-search',
  icon: '',
  size: undefined,
  disabled: undefined,
  switchable: undefined,
  onChange: fn()
};

const meta = {
  title: 'Components/OSS::TogglableSection',
  component: OSSTogglableSection,
  argTypes: {
    // Docgen reads intl and SafeString args as `any`, which gets an object control.
    title: { control: 'text', table: { type: { summary: 'string | SafeString' } } }
  },
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A component that allows to toggle the visibility of a section. Useful for settings.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=7951-6682&p=f&t=AsdGbaychQPIaGnK-0'
    }
  }
} satisfies Meta<TogglableSectionArgs>;

export default meta;
type Story = StoryObj<TogglableSectionArgs>;

const WithActionsNamedBlockTemplate = (args: TogglableSectionArgs) => ({
  template: hbs`
    <OSS::TogglableSection
      @title={{this.title}} @subtitle={{this.subtitle}} @toggled={{this.toggled}} @iconUrl={{this.iconUrl}}
      @badgeIcon={{this.badgeIcon}} @icon={{this.icon}} @onChange={{this.onChange}}
      @disabled={{this.disabled}} @size={{this.size}} @switchable={{this.switchable}}>
      <:contents>
        Setting content
      </:contents>
      <:header-actions>
        actions ...
      </:header-actions>
    </OSS::TogglableSection>
  `,
  context: args
});

const WithoutToggleTemplate = (args: TogglableSectionArgs) => ({
  template: hbs`
    <OSS::TogglableSection
      @title={{this.title}} @subtitle={{this.subtitle}} @toggled={{this.toggled}} @iconUrl={{this.iconUrl}}
      @badgeIcon={{this.badgeIcon}} @icon={{this.icon}} @onChange={{this.onChange}}
      @disabled={{this.disabled}} @size={{this.size}} @switchable={{false}}>
      <:contents>
        Setting content
      </:contents>
    </OSS::TogglableSection>
  `,
  context: args
});

export const Default: Story = {};

export const WithActionsNamedBlock: Story = {
  render: WithActionsNamedBlockTemplate
};

export const WithoutToggle: Story = {
  render: WithoutToggleTemplate
};
