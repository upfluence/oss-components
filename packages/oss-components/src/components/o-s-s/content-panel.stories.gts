import { hbs } from 'ember-cli-htmlbars';

import OSSContentPanel from './content-panel.ts';

const BasicUsageTemplate = (args) => ({
  template: hbs`
    <div class="font-color-black">
      <OSS::ContentPanel class="fx-col fx-1">
        <span>Content</span>
        <span>Goes here</span>
      </OSS::ContentPanel>
    </div>
  `,
  context: args
});

const defaultArgs = {};

export default {
  title: 'Components/OSS::ContentPanel',
  component: OSSContentPanel,
  render: BasicUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Used to display content in pages with default styling.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-16089'
    }
  }
};

export const BasicUsage = {};
