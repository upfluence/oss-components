import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSSlider from './slider.ts';

const Template = (args) => ({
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

const defaultArgs = {
  value: 30,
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

export default {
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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-9334'
    }
  }
};

export const Default = {};
