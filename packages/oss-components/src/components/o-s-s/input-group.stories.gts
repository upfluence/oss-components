import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSInputGroup from './input-group.ts';

const Template = (args) => ({
  template: hbs`
      <OSS::InputGroup @prefix={{this.prefix}} @disabled={{this.disabled}} @suffix={{this.suffix}} @type={{this.type}} @value={{this.value}}
                       @errorMessage={{this.errorMessage}} @placeholder={{this.placeholder}} @onChange={{this.onChange}} @autocomplete={{this.autocomplete}} />
  `,
  context: args
});

const defaultArgs = {
  value: 'John',
  disabled: false,
  type: undefined,
  prefix: 'email',
  suffix: '@domain.com',
  errorMessage: undefined,
  placeholder: 'My placeholder',
  autocomplete: undefined,
  onChange: fn()
};

export default {
  title: 'Components/OSS::InputGroup',
  component: OSSInputGroup,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'The OSS version of the input-group component. This component exposes the same arguments as the input-container as well as a suffix & a prefix.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-6934'
    }
  }
};

export const BasicUsage = {};
