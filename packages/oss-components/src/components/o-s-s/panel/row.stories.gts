import { hbs } from 'ember-cli-htmlbars';

import OSSPanelRow from './row.js';

const Template = (args) => ({
  template: hbs`
    <OSS::Panel>
      <:content>
        <OSS::Panel::Row @label={{this.label}} @icon={{this.icon}} @disabled={{this.disabled}}/>
      </:content>
    </OSS::Panel>
  `,
  context: args
});

const defaultArgs = {
  label: 'Label',
  icon: 'fa-search',
  disabled: false
};

export default {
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
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-5526'
    }
  }
};

export const BasicUsage = {};
