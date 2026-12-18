import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSToggleSwitch, { type ToggleSwitchArgs } from './toggle-switch.ts';

const DefaultUsageTemplate = (args: ToggleSwitchArgs) => ({
  template: hbs`
      <OSS::ToggleSwitch @value={{this.value}} @disabled={{this.disabled}} @onChange={{this.onChange}} />
  `,
  context: args
});

const defaultArgs: Partial<ToggleSwitchArgs> = {
  value: false,
  disabled: false,
  onChange: fn()
};

const meta = {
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
} satisfies Meta<ToggleSwitchArgs>;

export default meta;
type Story = StoryObj<ToggleSwitchArgs>;

export const BasicUsage: Story = {};
