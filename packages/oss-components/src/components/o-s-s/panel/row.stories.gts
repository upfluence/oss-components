import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSPanelRow from './row.js';

interface Args {
  label?: string;
  icon?: string;
  disabled?: boolean;
}

const Template = (args: Args) => ({
  template: hbs`
    <OSS::Panel>
      <:content>
        <OSS::Panel::Row @label={{this.label}} @icon={{this.icon}} @disabled={{this.disabled}}/>
      </:content>
    </OSS::Panel>
  `,
  context: args
});

const defaultArgs: Args = {
  label: 'Label',
  icon: 'fa-search',
  disabled: false
};

const meta = {
  title: 'Components/OSS::Panel::Row',
  component: OSSPanelRow,
  render: Template,
  args: defaultArgs,
  // A template-only component: there's no signature for docgen to read.
  argTypes: {
    icon: {
      description: 'The icon displayed left to the button label. Font Awesome class, for example: far fa-user',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    label: {
      description: 'The label of the row',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    disabled: {
      description: 'Display disabled state',
      table: {
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: 'false' }
      },
      control: { type: 'boolean' }
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'Row component to display within a panel'
      },
      iframeHeight: 120
    }
  }
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const BasicUsage: Story = {};
