import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSSmartImmersiveInput, { type OSSSmartImmersiveInputArgs } from './input.ts';

const DefaultUsageTemplate = (args: OSSSmartImmersiveInputArgs) => ({
  template: hbs`
    <OSS::Smart::Immersive::Input @value={{this.value}} @disabled={{this.disabled}} @placeholder={{this.placeholder}} @type={{this.type}}
                              @errorMessage={{this.errorMessage}} @onChange={{this.onChange}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSSmartImmersiveInputArgs> = {
  value: 'John',
  disabled: false,
  type: undefined,
  placeholder: 'this is the placeholder',
  errorMessage: undefined,
  onChange: fn()
};

const meta = {
  title: 'Components/OSS::Smart::Immersive::Input',
  component: OSSSmartImmersiveInput,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  // Docgen doesn't read components that extend another OSS component yet, so the args are documented here.
  argTypes: {
    value: {
      description: 'Value of the input',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    type: {
      description: 'The input type',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'text' }
      },
      control: { type: 'text' }
    },
    disabled: {
      description: 'Disable the default input (when not passing an input named block)',
      table: {
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: 'false' }
      },
      control: { type: 'boolean' }
    },
    placeholder: {
      description: 'Placeholder of the input',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    feedbackMessage: {
      description: 'A success, warning or error message that will be displayed below the input-group.',
      table: {
        type: {
          summary: '{ type: string, value: string }'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'object' }
    },
    hasError: {
      description:
        'Allows setting the error style on the input without showing an error message. Useful for form validation.',
      table: {
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'boolean' }
    },
    onChange: {
      description: 'Method called every time the input is updated',
      table: {
        category: 'Actions',
        type: {
          summary: 'onChange(value: string): void'
        }
      }
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'The smart & immersive version of the input component. Configurable.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=12107-30401&t=YjH2opXU05NndeSa-0'
    }
  }
} satisfies Meta<OSSSmartImmersiveInputArgs>;

export default meta;
type Story = StoryObj<OSSSmartImmersiveInputArgs>;

export const BasicUsage: Story = {};

const PrefixUsageTemplate = (args: OSSSmartImmersiveInputArgs) => ({
  template: hbs`
      <OSS::Smart::Immersive::Input @value={{this.value}} @disabled={{this.disabled}} @placeholder={{this.placeholder}} @type={{this.type}}
                               @errorMessage={{this.errorMessage}} @onChange={{this.onChange}}>
        <:prefix>
          <i class="fas fa-user" />
        </:prefix>
      </OSS::Smart::Immersive::Input>
  `,
  context: args
});

export const PrefixUsage: Story = {
  render: PrefixUsageTemplate
};

const SuffixUsageTemplate = (args: OSSSmartImmersiveInputArgs) => ({
  template: hbs`
      <OSS::Smart::Immersive::Input @value={{this.value}} @disabled={{this.disabled}} @placeholder={{this.placeholder}} @type={{this.type}}
                               @errorMessage={{this.errorMessage}} @onChange={{this.onChange}}>
        <:suffix>
          <i class="fas fa-user" />
        </:suffix>
      </OSS::Smart::Immersive::Input>
  `,
  context: args
});

export const SuffixUsage: Story = {
  render: SuffixUsageTemplate
};
