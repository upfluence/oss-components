import { hbs } from 'ember-cli-htmlbars';

import OSSSocialPostBadge from './social-post-badge.ts';

const Template = (args) => ({
  template: hbs`
    <OSS::SocialPostBadge @postType={{this.postType}} @onToggle={{this.onToggle}} @selected={{this.selected}} @plain={{this.plain}}/>
  `,
  context: args
});

const defaultArgs = {
  postType: 'pin',
  plain: false,
  selected: false,
  onToggle: undefined
};

export default {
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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-13121'
    }
  }
};

export const Default = {};
