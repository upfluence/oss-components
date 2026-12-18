import { htmlSafe } from '@ember/template';

import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSToast, { type OSSToastSignature } from './toast.ts';

type Args = OSSToastSignature['Args'];

const defaultArgs: Args = {
  type: 'info',
  title: 'Title',
  subtitle: 'I am a subtitle in the toast',
  badge: undefined,
  link: undefined,
  timeout: 'none',
  onClick: fn(),
  onClear: fn()
};

const Template = (args: Args) => ({
  template: hbs`
    <div class="toasts-container">
      <OSS::Toast @type={{this.type}} @title={{this.title}} @subtitle={{this.subtitle}} @badge={{this.badge}}
                  @link={{this.link}} @timeout={{this.timeout}} @onClick={{this.onClick}} @onClear={{this.onClear}} />
    </div>
  `,
  context: args
});

const meta = {
  title: 'Components/OSS::Toast',
  component: OSSToast,
  render: Template,
  args: defaultArgs,
  argTypes: {
    // Docgen reads intl and SafeString args as `any`, which gets an object control.
    title: { control: 'text', table: { type: { summary: 'string | SafeString' } } },
    subtitle: { control: 'text', table: { type: { summary: 'string | SafeString' } } },
    // `number | 'none'` gets an object control.
    timeout: { control: 'text' }
  },
  parameters: {
    docs: {
      description: {
        component: 'Toast notification, displayed through the `toast` service.'
      },
      iframeHeight: 150
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=9112-2673'
    }
  }
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const BasicUsage: Story = {};

export const WithBadge: Story = {
  args: { badge: { icon: 'fas fa-bell' } }
};

export const WithLink: Story = {
  args: {
    link: { label: 'Learn more', link: { href: 'https://www.upfluence.com', target: '_blank' } }
  }
};

export const WithInlineLink: Story = {
  args: {
    subtitle: htmlSafe('I am a subtitle with <a href="https://www.upfluence.com" target="_blank">an inline link</a>')
  }
};

export const WithTimeout: Story = {
  args: { timeout: 5000 }
};
