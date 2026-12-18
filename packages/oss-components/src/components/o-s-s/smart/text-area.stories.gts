import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSSmartTextArea, { type OSSSmartTextAreaArgs } from './text-area.ts';

const ResizeTypes = ['horizontal', 'vertical', 'none', null];

const DefaultUsageTemplate = (args: OSSSmartTextAreaArgs) => ({
  template: hbs`
      <OSS::Smart::TextArea @value={{this.value}} @disabled={{this.disabled}} @placeholder={{this.placeholder}}
                     @hasError={{this.hasError}} @onChange={{this.onChange}} @rows={{this.rows}}
                     @resize={{this.resize}} @loading={{this.loading}}/>
  `,
  context: args
});

const defaultArgs: Partial<OSSSmartTextAreaArgs> = {
  value: 'John',
  rows: 2,
  resize: undefined,
  disabled: false,
  placeholder: 'this is the placeholder',
  hasError: false,
  loading: false,
  onChange: fn()
};

const meta = {
  title: 'Components/OSS::Smart::TextArea',
  component: OSSSmartTextArea,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  // Docgen doesn't read components that extend another OSS component yet, so the args are documented here.
  argTypes: {
    value: {
      description: 'Value of the textarea',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    rows: {
      description: 'Number of rows dispayed in the textarea',
      table: {
        type: {
          summary: 'number'
        },
        defaultValue: { summary: '2' }
      },
      control: { type: 'number' }
    },
    resize: {
      description: 'Define direction in which textarea can be resized (By default the resize is set to Both)',
      table: {
        type: {
          summary: ResizeTypes.join('|')
        },
        defaultValue: { summary: 'both' }
      },
      options: ResizeTypes,
      control: { type: 'select' }
    },
    disabled: {
      description: 'Disable the default textarea',
      table: {
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: 'false' }
      },
      control: { type: 'boolean' }
    },
    placeholder: {
      description: 'Placeholder of the textarea',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    loading: {
      description: 'Indicates if the textarea is in a loading state',
      table: {
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: 'false' }
      },
      control: { type: 'boolean' }
    },
    hasError: {
      description: 'Indicates if the textarea has an error',
      table: {
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: 'false' }
      },
      control: { type: 'boolean' }
    },
    onChange: {
      description: 'Method called every time the textarea is updated',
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
        component: 'The OSS version of the textarea component.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-473117&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<OSSSmartTextAreaArgs>;

export default meta;
type Story = StoryObj<OSSSmartTextAreaArgs>;

export const BasicUsage: Story = {};
