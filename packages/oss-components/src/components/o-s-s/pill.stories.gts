import { hbs } from 'ember-cli-htmlbars';

import OSSPill from './pill.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
      <OSS::Pill @label={{this.label}} @selected={{this.selected}} @disabled={{this.disabled}} />
  `,
  context: args
});

const defaultArgs = {
  label: 'Pill',
  selected: false,
  disabled: false
};

export default {
  title: 'Components/OSS::Pill',
  component: OSSPill,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A small pill-shaped component used to select a value'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-7222'
    }
  }
};

export const BasicUsage = {};
