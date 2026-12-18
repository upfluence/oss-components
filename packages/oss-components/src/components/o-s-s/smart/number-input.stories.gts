import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSSmartNumberInput, { type OSSSmartNumberInputArgs } from './number-input.ts';

const DefaultTemplate = (args: OSSSmartNumberInputArgs) => ({
  template: hbs`
    <OSS::Smart::NumberInput
      @value={{this.value}}
      @min={{this.min}}
      @max={{this.max}}
      @step={{this.step}}
      @loading={{this.loading}}
      @hasError={{this.hasError}}
      @errorMessage={{this.errorMessage}}
      @feedbackMessage={{this.feedbackMessage}}
      @disabled={{this.disabled}}
      @onChange={{this.onChange}}
    />
  `,
  context: args
});

const meta = {
  title: 'Components/OSS::Smart::NumberInput',
  component: OSSSmartNumberInput,
  render: DefaultTemplate,
  // Docgen doesn't read components that extend another OSS component yet, so the args are documented here.
  argTypes: {
    value: {
      description: '[OPTIONAL] The current value of the input',
      table: {
        type: {
          summary: 'number'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'number' }
    },
    min: {
      description: '[OPTIONAL] The minimum value the number can be',
      table: {
        type: {
          summary: 'number'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'number' }
    },
    max: {
      description: '[OPTIONAL] The maximum value the number can be',
      table: {
        type: {
          summary: 'number'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'number' }
    },
    step: {
      description: '[OPTIONAL] The increase & decrease value of each button press. Defaults to 1',
      table: {
        type: {
          summary: 'number'
        },
        defaultValue: { summary: '1' }
      },
      control: { type: 'number' }
    },
    loading: {
      description: '[OPTIONAL] Shows loading state with animated placeholder',
      table: {
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: 'false' }
      },
      control: { type: 'boolean' }
    },

    hasError: {
      description: '[OPTIONAL] Applies error styling to the component',
      table: {
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: 'false' }
      },
      control: { type: 'boolean' }
    },
    disabled: {
      description: '[OPTIONAL] Disables all interactions with the component',
      table: {
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: 'false' }
      },
      control: { type: 'boolean' }
    },
    onChange: {
      description: '[OPTIONAL] Callback triggered when the value changes',
      table: {
        category: 'Actions',
        type: {
          summary: 'onChange(value: number): void'
        }
      }
    }
  },
  parameters: {
    docs: {
      description: {
        component:
          'A smart number input component with loading states, error handling, and gradient animations. Features decrease & increase buttons with keyboard navigation support.'
      }
    }
  }
} satisfies Meta<OSSSmartNumberInputArgs>;

export default meta;
type Story = StoryObj<OSSSmartNumberInputArgs>;

export const Default: Story = {
  args: {
    value: 10,
    onChange: fn()
  }
};

export const Loading: Story = {
  args: {
    loading: true,
    onChange: fn()
  }
};

export const Filled: Story = {
  args: {
    value: 100,
    onChange: fn()
  }
};

export const Error: Story = {
  args: {
    value: 50,
    hasError: true,
    errorMessage: 'Invalid value',
    onChange: fn()
  }
};

export const Disabled: Story = {
  args: {
    value: 25,
    disabled: true,
    onChange: fn()
  }
};
