import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSToggleSwitch from './toggle-switch.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
      <OSS::ToggleSwitch @value={{this.value}} @disabled={{this.disabled}} @onChange={{this.onChange}} />
  `,
  context: args
});

const defaultArgs = {
  value: false,
  disabled: false,
  onChange: fn()
};

export default {
  title: 'Components/OSS::ToggleSwitch',
  component: OSSToggleSwitch,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A themed toggle switch.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-6001'
    }
  }
};

export const BasicUsage = {};
