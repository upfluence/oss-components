import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSUrlInput from './url-input.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
      <OSS::UrlInput @prefix={{this.prefix}} @suffix={{this.suffix}} @value={{this.value}}
                     @placeholder={{this.placeholder}}
                     @disabled={{this.disabled}} @validationRegex={{this.validationRegex}}
                     @errorMessage={{this.errorMessage}} @onChange={{this.onChange}} />
  `,
  context: args
});

const defaultArgs = {
  value: '',
  prefix: 'https://',
  suffix: '@shopify.com',
  placeholder: 'subdomain',
  disabled: false,
  errorMessage: '',
  validationRegex: /^[a-zA-Z0-9]+[a-zA-Z0-9-._]*[a-zA-Z0-9]+$/,
  onChange: fn()
};

export default {
  title: 'Components/OSS::UrlInput',
  component: OSSUrlInput,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  argTypes: {
    // A RegExp, which the object control can't edit.
    validationRegex: { control: false }
  },
  parameters: {
    docs: {
      description: {
        component:
          'A URL input component where prefix/suffix can be set and where a Regex parameter can be specified to test against the input value.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-6978'
    }
  }
};

export const BasicUsage = {};
