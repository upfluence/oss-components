import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSTextArea from './text-area.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
      <OSS::TextArea @value={{this.value}} @disabled={{this.disabled}} @placeholder={{this.placeholder}}
                     @errorMessage={{this.errorMessage}} @hasError={{this.hasError}} @onChange={{this.onChange}} @rows={{this.rows}}
                     @resize={{this.resize}} @maxLength={{this.maxLength}} />
  `,
  context: args
});

const defaultArgs = {
  value: 'John',
  rows: 2,
  maxLength: undefined,
  resize: null,
  disabled: false,
  placeholder: 'this is the placeholder',
  errorMessage: undefined,
  hasError: false,
  onChange: fn()
};

export default {
  title: 'Components/OSS::TextArea',
  component: OSSTextArea,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  argTypes: {
    // The type can't say it's a positive integer.
    maxLength: { control: { type: 'number', min: 0, step: 1 } }
  },
  parameters: {
    docs: {
      description: {
        component: 'The OSS version of the textarea component.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-231391&t=4fMFcsVGXOxOKmLh-4'
    }
  }
};

export const BasicUsage = {};

export const WithError = {
  args: {
    hasError: true
  }
};

export const WithErrorMessage = {
  args: {
    errorMessage: 'This field is required'
  }
};
