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
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-473117&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
};

export const BasicUsage = {};
