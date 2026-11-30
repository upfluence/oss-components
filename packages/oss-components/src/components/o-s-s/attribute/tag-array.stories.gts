import { hbs } from 'ember-cli-htmlbars';

import OSSAttributeTagArray from './tag-array.ts';

const Template = (args) => ({
  template: hbs`
    <div style="padding: 12px; background: white">
      <OSS::Attribute::TagArray @label={{this.label}} @tags={{this.tags}} />
    </div>
  `,
  context: args
});

const defaultArgs = {
  label: 'Fruits',
  tags: ['watermelon', 'vodkamelon', 'whiskeymelon', 'tequilamelon']
};

export default {
  title: 'Components/OSS::Attribute::TagArray',
  component: OSSAttributeTagArray,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'Member of the Attribute displays. The OSS::Attribute::TagArray displays all the tags that are provided in the @tags parameter.'
      }
    }
  }
};

export const Default = {};
