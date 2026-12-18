import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSPasswordInput, { type OSSPasswordInputArgs } from './password-input.ts';

const DefaultUsageTemplate = (args: OSSPasswordInputArgs) => ({
  template: hbs`
      <OSS::PasswordInput @value={{this.value}} @placeholder={{this.placeholder}} @validates={{this.validates}}
                          @autocomplete={{this.autocomplete}} @disabled={{this.disabled}} @validatorSet={{this.validatorSet}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSPasswordInputArgs> = {
  value: 'myPassword',
  disabled: false,
  placeholder: '*****',
  errorMessage: undefined,
  autocomplete: undefined,
  validates: fn(),
  validatorSet: undefined
};

const meta = {
  title: 'Components/OSS::PasswordInput',
  component: OSSPasswordInput,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A dedicated password input that checks the validity of the text entered.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1142-1256&p=f&t=MXQv8vcSqK6Jaxfy-0'
    }
  }
} satisfies Meta<OSSPasswordInputArgs>;

export default meta;
type Story = StoryObj<OSSPasswordInputArgs>;

export const BasicUsage: Story = {};
