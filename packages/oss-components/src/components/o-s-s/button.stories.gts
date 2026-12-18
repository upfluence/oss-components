import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSButton, { type OSSButtonArgs } from './button.ts';

type Args = OSSButtonArgs & { disabled?: boolean };

const Template = (args: Args) => ({
  template: hbs`
    <OSS::Button
      @skin={{this.skin}} @size={{this.size}} @loading={{this.loading}} @label={{this.label}} @icon={{this.icon}}
      @theme={{this.theme}} @square={{this.square}} @countDown={{this.countDown}}
      @iconUrl={{this.iconUrl}} @suffixIcon={{this.suffixIcon}}
      @loadingOptions={{this.loadingOptions}} disabled={{this.disabled}} />
  `,
  context: args
});

const defaultArgs: Partial<Args> = {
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

const meta = {
  title: 'Components/OSS::Button',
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
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1102-266&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};

export const WithCountDown: Story = {
  args: {
    countDown: {
      callback: function () {
        alert('Count down finish');
      },
      time: 3000
    }
  }
};

export const WithIconUrl: Story = {
  args: {
    icon: undefined,
    iconUrl: '/@upfluence/oss-components/assets/images/no-image.svg'
  }
};

export const WithSuffixIcon: Story = {
  args: {
    suffixIcon: 'fas fa-chevron-down'
  }
};
