import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSRadioButton, { type OSSRadioButtonArgs } from './radio-button.ts';

const Template = (args: OSSRadioButtonArgs) => ({
  template: hbs`
      <OSS::RadioButton @selected={{this.selected}} @disabled={{this.disabled}} @onChange={{this.onChange}}/>
  `,
  context: args
});

const defaultArgs: Partial<OSSRadioButtonArgs> = {
  selected: false,
  disabled: false,
  onChange: fn()
};

const meta = {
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
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-473116&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<OSSRadioButtonArgs>;

export default meta;
type Story = StoryObj<OSSRadioButtonArgs>;

export const BasicUsage: Story = {};
