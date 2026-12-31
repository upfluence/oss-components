import { hbs } from 'ember-cli-htmlbars';

import OSSPulsatingDot from './pulsating-dot.ts';

const Template = (args) => ({
  template: hbs`<OSS::PulsatingDot @skin={{this.skin}} />`,
  context: args
});

const defaultArgs = {
  skin: 'primary'
};

export default {
  title: 'Components/OSS::PulsatingDot',
  component: OSSPulsatingDot,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A simple dot that has a pulsating animation.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-12882'
    }
  }
};

export const Default = {};
