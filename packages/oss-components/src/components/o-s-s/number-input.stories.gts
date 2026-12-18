import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSNumberInput, { type OSSNumberInputArgs } from './number-input.ts';

const DefaultUsageTemplate = (args: OSSNumberInputArgs) => ({
  template: hbs`
    <OSS::NumberInput @value={{this.value}} @min={{this.min}} @max={{this.max}} @step={{this.step}} @onChange={{this.onChange}}
                      @minReachedTooltip={{this.minReachedTooltip}} @maxReachedTooltip={{this.maxReachedTooltip}} @disabled={{this.disabled}} />
  `,
  context: args
});

const meta = {
  title: 'Components/OSS::NumberInput',
  component: OSSNumberInput,
  render: DefaultUsageTemplate,
  parameters: {
    docs: {
      description: {
        component:
          'A number input wrapper with decrease & increase buttons. (Up & Right arrow increase, Down & Left arrow decrease)'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-231391&t=4fMFcsVGXOxOKmLh-4'
    }
  }
} satisfies Meta<OSSNumberInputArgs>;

export default meta;
type Story = StoryObj<OSSNumberInputArgs>;

export const BasicUsage: Story = {
  args: {
    value: 0,
    min: 0,
    max: 15,
    step: 3,
    minReachedTooltip: '',
    maxReachedTooltip: '',
    disabled: false,
    onChange: fn()
  }
};
