import { hbs } from 'ember-cli-htmlbars';

import OSSButton from './button.ts';

const Template = (args) => ({
  template: hbs`
    <OSS::Button
      @skin={{this.skin}} @size={{this.size}} @loading={{this.loading}} @label={{this.label}} @icon={{this.icon}}
      @theme={{this.theme}} @square={{this.square}} @countDown={{this.countDown}}
      @iconUrl={{this.iconUrl}} @suffixIcon={{this.suffixIcon}}
      @loadingOptions={{this.loadingOptions}} disabled={{this.disabled}} />
  `,
  context: args
});

const defaultArgs = {
  skin: 'default',
  size: 'md',
  loading: false,
  label: 'Label',
  icon: 'far fa-envelope-open',
  theme: 'light',
  square: false,
  countDown: undefined,
  loadingOptions: undefined,
  iconUrl: undefined,
  suffixIcon: undefined,
  disabled: undefined
};

export default {
  title: 'Components/OSS::Button',
  tags: ['autodocs'],
  component: OSSButton,
  render: Template,
  args: defaultArgs,
  argTypes: {
    disabled: {
      description: 'Set on the `<button>` through `...attributes`, without `@`',
      control: 'boolean',
      table: { category: 'HTML attributes', type: { summary: 'boolean' } }
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'The OSS version of the button component. Configurable & skinable.'
      }
    },
    design: [
      {
        type: 'figma',
        name: 'Component',
        url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=2-1570'
      },
      {
        type: 'figma',
        name: "Do's & Don'ts",
        url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=465-4292'
      }
    ]
  }
};

export const Default = {};

export const WithCountDown = {
  args: {
    countDown: {
      callback: function () {
        alert('Count down finish');
      },
      time: 3000
    }
  }
};

export const WithIconUrl = {
  args: {
    icon: undefined,
    iconUrl: '/@upfluence/oss-components/assets/images/no-image.svg'
  }
};

export const WithSuffixIcon = {
  args: {
    suffixIcon: 'fas fa-chevron-down'
  }
};
