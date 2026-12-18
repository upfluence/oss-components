import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSSmartInput, { type SmartInputArgs } from './input.ts';

const Template = (args: SmartInputArgs) => ({
  template: hbs`
     <OSS::Smart::Input
          @value={{this.value}} 
          @disabled={{this.disabled}}
          @placeholder={{this.placeholder}}
          @type={{this.type}}
          @errorMessage={{this.errorMessage}}
          @onChange={{this.onChange}}
          @loading={{this.loading}}
        />
  `,
  context: args
});

const defaultArgs: Partial<SmartInputArgs> = {
  value: 'John',
  disabled: false,
  type: undefined,
  placeholder: 'this is the placeholder',
  errorMessage: undefined,
  onChange: fn(),
  loading: false
};

const meta = {
  title: 'Components/OSS::Smart::Input',
  component: OSSSmartInput,
  render: Template,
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
    ariaLabel: {
      description: 'Accessible name of the input, used when no visible label is associated with it',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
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
    errorMessage: {
      description: 'An error message that will be displayed below the input-group.',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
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
    },
    loading: {
      type: { name: 'boolean', required: true },
      control: 'boolean',
      description: 'Flag to display loading state',
      defaultValue: false,
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' }
      }
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'A smart input component'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-473117&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<SmartInputArgs>;

export default meta;
type Story = StoryObj<SmartInputArgs>;

export const Default: Story = {};
