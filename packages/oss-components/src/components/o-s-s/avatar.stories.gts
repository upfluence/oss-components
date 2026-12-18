import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSAvatar, { type OSSAvatarArgs } from './avatar.ts';

const Template = (args: OSSAvatarArgs) => ({
  template: hbs`
    <OSS::Avatar @image={{this.image}} @initials={{this.initials}} @size={{this.size}} @loading={{this.loading}} @skin={{this.skin}}/>
  `,
  context: args
});

const defaultArgs: Partial<OSSAvatarArgs> = {
  size: 'md',
  image: undefined,
  initials: undefined,
  loading: false,
  skin: undefined,
  badge: undefined
};

const meta = {
  title: 'Components/OSS::Avatar',
  component: OSSAvatar,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'An avatar component that can display an image or initials, and has a loading state.'
      },
      iframeHeight: 120
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1134-326&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<OSSAvatarArgs>;

export default meta;
type Story = StoryObj<OSSAvatarArgs>;

export const WithImage: Story = {
  args: {
    image: 'https://images.frandroid.com/wp-content/uploads/2019/11/jony-ive-apple.jpg'
  }
};

export const WithInitials: Story = {
  args: {
    initials: 'TS'
  }
};

export const WithBadge: Story = {
  args: {
    image: 'https://images.frandroid.com/wp-content/uploads/2019/11/jony-ive-apple.jpg',
    badge: { icon: 'fab fa-instagram', skin: 'xtd-violet', plain: true }
  }
};

export const WithoutParam: Story = {};
