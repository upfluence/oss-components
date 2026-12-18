import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSAttributeText, { type OSSAttributeTextArgs } from './text.ts';

const BasicUsageTemplate = (args: OSSAttributeTextArgs) => ({
  template: hbs`
    <div style="padding: 12px; background: white">
      <OSS::Attribute::Text @value={{this.value}} @label={{this.label}} @tooltip={{this.tooltip}}
                            @copyable={{this.copyable}} />
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSAttributeTextArgs> = {
  label: 'Label',
  value: 'Your copied value',
  copyable: true
};

const meta = {
  title: 'Components/OSS::Attribute::Text',
  component: OSSAttributeText,
  render: BasicUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'Member of the Attribute displays. The OSS::Attribute::Text is a component that displays a label, a value & a copy button when needed.'
      },
      iframeHeight: 150
    }
  }
} satisfies Meta<OSSAttributeTextArgs>;

export default meta;
type Story = StoryObj<OSSAttributeTextArgs>;

export const Default: Story = {};
