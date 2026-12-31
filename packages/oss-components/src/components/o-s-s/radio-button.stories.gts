import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSRadioButton from './radio-button.ts';

const Template = (args) => ({
  template: hbs`
      <OSS::RadioButton @selected={{this.selected}} @disabled={{this.disabled}} @onChange={{this.onChange}}/>
  `,
  context: args
});

const defaultArgs = {
  selected: false,
  disabled: false,
  onChange: fn()
};

export default {
  title: 'Components/OSS::RadioButton',
  component: OSSRadioButton,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'An OSS version of the radio-button component.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-5979'
    }
  }
};

export const BasicUsage = {};
