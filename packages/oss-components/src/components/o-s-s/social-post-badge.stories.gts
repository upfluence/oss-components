import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSSocialPostBadge, { type OSSSocialPostBadgeArgs } from './social-post-badge.ts';

const Template = (args: OSSSocialPostBadgeArgs) => ({
  template: hbs`
    <OSS::SocialPostBadge @postType={{this.postType}} @onToggle={{this.onToggle}} @selected={{this.selected}} @plain={{this.plain}}/>
  `,
  context: args
});

const defaultArgs: Partial<OSSSocialPostBadgeArgs> = {
  postType: 'pin',
  plain: false,
  selected: false,
  onToggle: undefined
};

const meta = {
  title: 'Components/OSS::SocialPostBadge',
  component: OSSSocialPostBadge,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Displays a social media skin in a round badge.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-473117&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<OSSSocialPostBadgeArgs>;

export default meta;
type Story = StoryObj<OSSSocialPostBadgeArgs>;

export const Default: Story = {};
