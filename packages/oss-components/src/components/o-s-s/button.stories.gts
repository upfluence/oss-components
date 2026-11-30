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
  component: OSSButton,
  render: Template,
  args: defaultArgs,
  argTypes: {
    disabled: {
      description:
        'This is a non-ember parameter, it is passed to the HTML input tag using the splattributes. (It should not be passed with `@` prefix)',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'undefined' }
      },
      control: {
        type: 'boolean'
      }
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'The OSS version of the button component. Configurable & skinable.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1102-266&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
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
