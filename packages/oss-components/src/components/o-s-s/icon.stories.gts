import { hbs } from 'ember-cli-htmlbars';

import OSSIcon from './icon.ts';

const Template = (args) => ({
  template: hbs`
    <div style="font-size: 60px;">
      <OSS::Icon @icon={{this.icon}} @style={{this.style}} />
    </div>
  `,
  context: args
});

const defaultArgs = {
  icon: 'fa-laptop-code',
  style: 'regular'
};

export default {
  title: 'Components/OSS::Icon',
  component: OSSIcon,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'An fontawesome icon at 5.15.4 version'
      },
      iframeHeight: 200
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-12255'
    }
  }
};

export const BasicUsage = {};
