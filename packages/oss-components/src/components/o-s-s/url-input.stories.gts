import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSUrlInput, { type OSSUrlInputArgs } from './url-input.ts';

const DefaultUsageTemplate = (args: OSSUrlInputArgs) => ({
  template: hbs`
      <OSS::UrlInput @prefix={{this.prefix}} @suffix={{this.suffix}} @value={{this.value}}
                     @placeholder={{this.placeholder}}
                     @disabled={{this.disabled}} @validationRegex={{this.validationRegex}}
                     @errorMessage={{this.errorMessage}} @onChange={{this.onChange}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSUrlInputArgs> = {
  value: '',
  prefix: 'https://',
  suffix: '@shopify.com',
  placeholder: 'subdomain',
  disabled: false,
  errorMessage: '',
  validationRegex: /^[a-zA-Z0-9]+[a-zA-Z0-9-._]*[a-zA-Z0-9]+$/,
  onChange: fn()
};

const meta = {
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
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-231391&t=4fMFcsVGXOxOKmLh-4'
    }
  }
} satisfies Meta<OSSUrlInputArgs>;

export default meta;
type Story = StoryObj<OSSUrlInputArgs>;

export const BasicUsage: Story = {};
