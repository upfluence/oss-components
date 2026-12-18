import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import UpfStat from './upf-stat.js';

interface Args {
  name?: string;
  data?: string;
  label?: string;
}

const Template = (args: Args) => ({
  template: hbs`{{upf-stat name=this.name data=this.data label=this.label}}`,
  context: args
});

const defaultArgs: Args = {
  name: 'Stat',
  data: '80',
  label: 'Label'
};

const meta = {
  title: 'Components/Stats',
  component: UpfStat,
  render: Template,
  args: defaultArgs,
  // A classic component: there's no signature for docgen to read.
  argTypes: {
    name: {
      description: "Insight's name",
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: 'text'
    },
    data: {
      description: "Insight's value.",
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: 'text'
    },
    label: {
      description: "Insight's label",
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: 'text'
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'Upf stat component'
      },
      iframeHeight: 150
    }
  }
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};
