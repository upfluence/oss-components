import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSChip, { type OSSChipArgs } from './chip.ts';

const Template = (args: OSSChipArgs) => ({
  template: hbs`
    <OSS::Chip @skin={{this.skin}} @label={{this.label}} @onRemove={{this.onRemove}} @disabled={{this.disabled}} @maxDisplayWidth={{this.maxDisplayWidth}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSChipArgs> = {
  skin: 'default',
  label: 'Label',
  disabled: false,
  maxDisplayWidth: 0,
  onRemove: fn()
};

const meta = {
  title: 'Components/OSS::Chip',
  component: OSSChip,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A rounded and colored chip with a label and possibly a prefix and a cross icon to remove the chip.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1142-1255&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<OSSChipArgs>;

export default meta;
type Story = StoryObj<OSSChipArgs>;

const WithPrefixTemplate = (args: OSSChipArgs) => ({
  template: hbs`
    <OSS::Chip @skin={{this.skin}} @label={{this.label}} @onRemove={{this.onRemove}} @disabled={{this.disabled}} @maxDisplayWidth={{this.maxDisplayWidth}}>
      <:prefix>
        <OSS::Icon @icon="fa-check" />
      </:prefix>
    </OSS::Chip>
  `,
  context: args
});

export const Default: Story = {};

export const UsageWithPrefix: Story = {
  render: WithPrefixTemplate
};
