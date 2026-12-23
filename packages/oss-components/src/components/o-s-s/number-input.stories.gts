import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSNumberInput from './number-input.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
    <OSS::NumberInput @value={{this.value}} @min={{this.min}} @max={{this.max}} @step={{this.step}} @onChange={{this.onChange}}
                      @minReachedTooltip={{this.minReachedTooltip}} @maxReachedTooltip={{this.maxReachedTooltip}} @disabled={{this.disabled}} />
  `,
  context: args
});

export default {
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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-6891'
    }
  }
};

export const BasicUsage = {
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
