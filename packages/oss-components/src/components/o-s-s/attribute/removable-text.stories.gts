import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSAttributeRemovableText, { type OSSAttributeRemovableTextArgs } from './removable-text.ts';

const Template = (args: OSSAttributeRemovableTextArgs) => ({
  template: hbs`
    <div style="padding: 12px; background: white">
      <OSS::Attribute::RemovableText @label={{this.label}} @value={{this.value}}
                                    @removeTooltip={{this.lockTooltip}} @onRemove={{this.onRemove}} />
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSAttributeRemovableTextArgs> = {
  label: 'City',
  value: 'Paris',
  removeTooltip: undefined,
  onRemove: fn()
};

const meta = {
  title: 'Components/OSS::Attribute::RemovableText',
  component: OSSAttributeRemovableText,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'Member of the Attribute displays. The OSS::Attribute::RemovableText displays a label, a value and a remove icon on hover.'
      }
    }
  }
} satisfies Meta<OSSAttributeRemovableTextArgs>;

export default meta;
type Story = StoryObj<OSSAttributeRemovableTextArgs>;

export const Default: Story = {};
