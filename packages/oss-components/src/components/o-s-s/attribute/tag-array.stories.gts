import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSAttributeTagArray, { type OSSAttributeTagArrayArgs } from './tag-array.ts';

const Template = (args: OSSAttributeTagArrayArgs) => ({
  template: hbs`
    <div style="padding: 12px; background: white">
      <OSS::Attribute::TagArray @label={{this.label}} @tags={{this.tags}} />
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSAttributeTagArrayArgs> = {
  label: 'Fruits',
  tags: ['watermelon', 'vodkamelon', 'whiskeymelon', 'tequilamelon']
};

const meta = {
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
} satisfies Meta<OSSAttributeTagArrayArgs>;

export default meta;
type Story = StoryObj<OSSAttributeTagArrayArgs>;

export const Default: Story = {};
