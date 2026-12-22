import { hbs } from 'ember-cli-htmlbars';

import OSSSmartPill from './pill.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
      <OSS::Smart::Pill @label={{this.label}} @icon={{this.icon}} @selected={{this.selected}} @disabled={{this.disabled}} @loading={{this.loading}} />
  `,
  context: args
});

const defaultArgs = {
  label: 'Pill',
  selected: false,
  disabled: false,
  loading: false
};

export default {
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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-9841'
    }
  }
};

export const BasicUsage = {};

export const IconOnly = {
  args: { label: undefined, icon: 'far fa-bookmark' }
};
