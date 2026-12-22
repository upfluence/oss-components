import { hbs } from 'ember-cli-htmlbars';

import OSSBadge from './badge.ts';

const Template = (args) => ({
  template: hbs`
    <OSS::Badge @image={{this.image}} @icon={{this.icon}} @text={{this.text}} @size={{this.size}} @skin={{this.skin}}
                @plain={{this.plain}} />
  `,
  context: args
});

const defaultArgs = {
  size: 'md',
  icon: undefined,
  image: undefined,
  text: undefined,
  plain: false,
  skin: undefined
};

export default {
  title: 'Components/OSS::Badge',
  component: OSSBadge,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Displays an icon or an image in a round badge.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-11258'
    }
  }
};

export const WithIcon = {
  args: {
    icon: 'fas fa-volume-up'
  }
};

export const WithImage = {
  args: {
    image: 'https://images.frandroid.com/wp-content/uploads/2019/11/jony-ive-apple.jpg'
  }
};

export const WithText = {
  args: {
    text: '2x'
  }
};
