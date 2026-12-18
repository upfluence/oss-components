import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSBadge, { type OSSBadgeArgs } from './badge.ts';

const Template = (args: OSSBadgeArgs) => ({
  template: hbs`
    <OSS::Badge @image={{this.image}} @icon={{this.icon}} @text={{this.text}} @size={{this.size}} @skin={{this.skin}}
                @plain={{this.plain}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSBadgeArgs> = {
  size: 'md',
  icon: undefined,
  image: undefined,
  text: undefined,
  plain: false,
  skin: undefined
};

const meta = {
  title: 'Components/OSS::Badge',
  component: OSSBadge,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Displays an icon or an image in a round badge.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1142-1254&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<OSSBadgeArgs>;

export default meta;
type Story = StoryObj<OSSBadgeArgs>;

export const WithIcon: Story = {
  args: {
    icon: 'fas fa-volume-up'
  }
};

export const WithImage: Story = {
  args: {
    image: 'https://images.frandroid.com/wp-content/uploads/2019/11/jony-ive-apple.jpg'
  }
};

export const WithText: Story = {
  args: {
    text: '2x'
  }
};
