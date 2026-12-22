import { hbs } from 'ember-cli-htmlbars';

import OSSIllustration from './illustration.ts';

const Template = (args) => ({
  template: hbs`
    <OSS::Illustration @src={{this.src}} />
  `,
  context: args
});

const defaultArgs = {
  src: '/@upfluence/oss-components/assets/images/no-records.svg'
};

export default {
  title: 'Components/OSS::Illustration',
  component: OSSIllustration,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A component that loads/diplays svg files'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-12260'
    }
  }
};

export const Default = {};
