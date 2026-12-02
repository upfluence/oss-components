import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSEmailInput from './email-input.ts';

const Template = (args) => ({
  template: hbs`
      <OSS::EmailInput @value={{this.value}} @placeholder={{this.placeholder}} @validateFormat={{this.validateFormat}}
                       @validates={{this.validates}} @errorMessage={{this.errorMessage}} @feedbackMessage={{this.feedbackMessage}} @autocomplete={{this.autocomplete}} />
  `,
  context: args
});

const defaultArgs = {
  value: 'john.doe@example.com',
  placeholder: 'foo@bar.org',
  errorMessage: undefined,
  feedbackMessage: undefined,
  validateFormat: false,
  autocomplete: 'on',
  validates: fn()
};

export default {
  title: 'Components/OSS::EmailInput',
  component: OSSEmailInput,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A dedicated email input that checks the validity of the inputted text.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-231391&t=4fMFcsVGXOxOKmLh-4'
    }
  }
};

export const BasicUsage = {};
