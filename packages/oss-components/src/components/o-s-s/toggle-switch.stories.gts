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
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=6118-14594'
    }
  }
};

export const BasicUsage = {};
