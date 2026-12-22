import { hbs } from 'ember-cli-htmlbars';

import OSSAnchor from './anchor.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`<div style="display: flex; justify-content: center">
      <OSS::Anchor @link={{this.link}} @noopener={{this.noopener}} @noreferrer={{this.noreferrer}}>link</OSS::Anchor>
    </div>
  `,
  context: args
});

export default {
  title: 'Components/OSS::Anchor',
  component: OSSAnchor,
  render: DefaultUsageTemplate,
  parameters: {
    docs: {
      description: {
        component:
          'A component to automaticaly wrap link into an anchor element or a LinkTo helper based on application router knowledge.'
      },
      iframeHeight: 100
    }
  }
};

export const BasicUsage = {
  args: {
    link: 'https://www.upfluence.com',
    disableAutoActive: false,
    noopener: true,
    noreferrer: true
  }
};
