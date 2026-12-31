import { hbs } from 'ember-cli-htmlbars';

import OSSSmartBlob from './blob.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
    <OSS::Smart::Blob @loading={{this.loading}} @size={{this.size}} />
  `,
  context: args
});

const defaultArgs = {
  loading: false,
  size: 'md'
};

export default {
  title: 'Components/OSS::Smart::Blob',
  component: OSSSmartBlob,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A smart animated blob used to show inactive and loading states.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-14944'
    }
  }
};

export const BasicUsage = {};
