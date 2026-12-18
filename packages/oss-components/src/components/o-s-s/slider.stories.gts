import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSSlider, { type SliderComponentArgs } from './slider.ts';

const Template = (args: SliderComponentArgs) => ({
  template: hbs`
    <OSS::Slider @value={{this.value}}
                 @min={{this.min}}
                 @max={{this.max}}
                 @step={{this.step}}
                 @tooltipLabel={{this.tooltipLabel}}
                 @defaultValue={{this.defaultValue}}
                 @displayInputValue={{this.displayInputValue}}
                 @unit={{this.unit}}
                 @disabled={{this.disabled}}
                 @inputOptions={{this.inputOptions}}
                 @autocomplete={{this.autocomplete}}
                 @onChange={{this.onChange}}
    />
  `,
  context: args
});

const defaultArgs: Partial<SliderComponentArgs> = {
  value: '30',
  min: 0,
  max: 100,
  step: 1,
  defaultValue: undefined,
  displayInputValue: false,
  tooltipLabel: undefined,
  unit: 'percentage',
  disabled: false,
  inputOptions: { min: 0, max: 100 },
  autocomplete: undefined,
  onChange: fn()
};

const meta = {
  title: 'Components/OSS::Slider',
  component: OSSSlider,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Displays a slider.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=4584-11977&p=f&t=AsdGbaychQPIaGnK-0'
    }
  }
} satisfies Meta<SliderComponentArgs>;

export default meta;
type Story = StoryObj<SliderComponentArgs>;

export const Default: Story = {};
