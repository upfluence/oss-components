import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSSmartPill, { type OSSSmartPillArgs } from './pill.ts';

const DefaultUsageTemplate = (args: OSSSmartPillArgs) => ({
  template: hbs`
      <OSS::Smart::Pill @label={{this.label}} @icon={{this.icon}} @selected={{this.selected}} @disabled={{this.disabled}} @loading={{this.loading}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSSmartPillArgs> = {
  label: 'Pill',
  selected: false,
  disabled: false,
  loading: false
};

const meta = {
  title: 'Components/OSS::Smart::Pill',
  component: OSSSmartPill,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  // Docgen doesn't read components that extend another OSS component yet, so the args are documented here.
  argTypes: {
    label: {
      description: 'Content of the smart pill',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    selected: {
      description: 'Displays the selected version of the smart pill',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' }
      },
      control: {
        type: 'boolean'
      }
    },
    icon: {
      description:
        'Displays a Fontawesome icon on the left using a Fontawesome class, for example: far fa-envelope-open',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    disabled: {
      description: 'Displays the disabled version of the smart pill',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' }
      },
      control: {
        type: 'boolean'
      }
    },
    loading: {
      description: 'Displays the loading state when true',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' }
      },
      control: {
        type: 'boolean'
      }
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'The smart version of a small pill-shaped component used to select a value'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-473117&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<OSSSmartPillArgs>;

export default meta;
type Story = StoryObj<OSSSmartPillArgs>;

export const BasicUsage: Story = {};

export const IconOnly: Story = {
  args: { label: undefined, icon: 'far fa-bookmark' }
};
