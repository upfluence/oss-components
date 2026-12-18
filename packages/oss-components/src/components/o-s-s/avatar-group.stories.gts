import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSAvatarGroup, { type OSSAvatarGroupArgs } from './avatar-group.ts';

const Template = (args: OSSAvatarGroupArgs) => ({
  template: hbs`
    <OSS::AvatarGroup @avatars={{this.avatars}} @size={{this.size}} @max={{this.max}} @loading={{this.loading}} @loadingCount={{this.loadingCount}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSAvatarGroupArgs> = {
  avatars: [
    { image: 'https://images.frandroid.com/wp-content/uploads/2019/11/jony-ive-apple.jpg', initials: 'JI' },
    {
      image: 'https://cdn.dribbble.com/users/485347/screenshots/2983299/8_most_influential_people_dribble-01.jpg',
      initials: 'SF'
    }
  ],
  size: 'md',
  max: undefined,
  loading: false,
  loadingCount: undefined
};

const meta = {
  title: 'Components/OSS::AvatarGroup',
  component: OSSAvatarGroup,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'UI component that displays a collection of user or entity avatars grouped together in a visually cohesive manner. It typically showcases profile pictures or initials representing multiple individuals or entities, arranged horizontally. They provide a quick and intuitive way for users to identify and associate individuals within a group context, fostering a sense of community and connection.'
      },
      iframeHeight: 100
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6202&p=f&t=eK7N52oGFl9Y0IDC-0'
    }
  }
} satisfies Meta<OSSAvatarGroupArgs>;

export default meta;
type Story = StoryObj<OSSAvatarGroupArgs>;

export const Default: Story = {};
