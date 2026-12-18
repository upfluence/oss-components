import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSInputGroup, { type OSSInputGroupArgs } from './input-group.ts';

const Template = (args: OSSInputGroupArgs) => ({
  template: hbs`
      <OSS::InputGroup @prefix={{this.prefix}} @disabled={{this.disabled}} @suffix={{this.suffix}} @type={{this.type}} @value={{this.value}}
                       @errorMessage={{this.errorMessage}} @placeholder={{this.placeholder}} @onChange={{this.onChange}} @autocomplete={{this.autocomplete}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSInputGroupArgs> = {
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

const meta = {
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
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-231391&t=4fMFcsVGXOxOKmLh-4'
    }
  }
} satisfies Meta<OSSInputGroupArgs>;

export default meta;
type Story = StoryObj<OSSInputGroupArgs>;

export const BasicUsage: Story = {};
