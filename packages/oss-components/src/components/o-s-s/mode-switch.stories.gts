import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSModeSwitch, { type ModeSwitchComponentArgs } from './mode-switch.ts';

const Template = (args: ModeSwitchComponentArgs) => ({
  template: hbs`<OSS::ModeSwitch @options={{this.options}} @selected={{this.selected}} @plain={{this.plain}} @size={{this.size}} @disabled={{this.disabled}} @onSelect={{this.onSelect}} />`,
  context: args
});

const meta = {
  title: 'Components/OSS::ModeSwitch',
  component: OSSModeSwitch,
  render: Template,
  argTypes: {
    // Docgen gives a text control for a single-value type: keep the select, with an unset option.
    size: { options: ['xs', null], control: { type: 'select' } }
  },
  parameters: {
    docs: {
      description: {
        component: 'A themed toggle switch.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=6118-15017&t=pVIlyZlo6oyvIQxs-4'
    }
  }
} satisfies Meta<ModeSwitchComponentArgs>;

export default meta;
type Story = StoryObj<ModeSwitchComponentArgs>;

export const Default: Story = {
  args: {
    options: [
      { key: 'option1', label: 'Option 1', icon: 'check', skin: 'primary' },
      { key: 'option2', label: 'Option 2', tag: { label: 'New', skin: 'primary' }, skin: 'xtd-blue' }
    ],
    selected: 'option1',
    plain: false,
    disabled: false,
    size: undefined,
    onSelect: fn()
  }
};
