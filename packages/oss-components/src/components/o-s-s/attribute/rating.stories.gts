import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSAttributeRating, { type OSSAttributeRatingArgs } from './rating.ts';

const BasicUsageTemplate = (args: OSSAttributeRatingArgs) => ({
  template: hbs`
    <div style="padding: 12px; background: white">
       <OSS::Attribute::Rating  @label={{this.label}}
                                @rating={{this.rating}} />
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSAttributeRatingArgs> = {
  label: 'Label',
  rating: 3
};

const meta = {
  title: 'Components/OSS::Attribute::Rating',
  component: OSSAttributeRating,
  render: BasicUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'Member of the Attribute displays. The OSS::Attribute::Rating is a component that displays a label & a star rating'
      },
      iframeHeight: 150
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1521-25950&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<OSSAttributeRatingArgs>;

export default meta;
type Story = StoryObj<OSSAttributeRatingArgs>;

export const Default: Story = {};
