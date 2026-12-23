import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSPasswordInput from './password-input.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
      <OSS::PasswordInput @value={{this.value}} @placeholder={{this.placeholder}} @validates={{this.validates}}
                          @autocomplete={{this.autocomplete}} @disabled={{this.disabled}} @validatorSet={{this.validatorSet}} />
  `,
  context: args
});

const defaultArgs = {
  value: 'myPassword',
  disabled: false,
  placeholder: '*****',
  errorMessage: undefined,
  autocomplete: undefined,
  validates: fn(),
  validatorSet: undefined
};

export default {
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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-6848'
    }
  }
};

export const BasicUsage = {};
