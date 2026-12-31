import { htmlSafe } from '@ember/template';

import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSToast from './toast.ts';

export default {
  title: 'Components/OSS::Toast',
  component: OSSToast,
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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=387-9233'
    }
  }
};

const defaultArgs = {
  type: 'info',
  title: 'Title',
  subtitle: 'I am a subtitle in the toast',
  badge: undefined,
  link: undefined,
  timeout: 'none',
  onClick: fn(),
  onClear: fn()
};

const Template = (args) => ({
  template: hbs`
    <div class="toasts-container">
      <OSS::Toast @type={{this.type}} @title={{this.title}} @subtitle={{this.subtitle}} @badge={{this.badge}}
                  @link={{this.link}} @timeout={{this.timeout}} @onClick={{this.onClick}} @onClear={{this.onClear}} />
    </div>
  `,
  context: args
});

export const BasicUsage = Template.bind({});
BasicUsage.args = defaultArgs;

export const WithBadge = Template.bind({});
WithBadge.args = { ...defaultArgs, badge: { icon: 'fas fa-bell' } };

export const WithLink = Template.bind({});
WithLink.args = {
  ...defaultArgs,
  link: { label: 'Learn more', link: { href: 'https://www.upfluence.com', target: '_blank' } }
};

export const WithInlineLink = Template.bind({});
WithInlineLink.args = {
  ...defaultArgs,
  subtitle: htmlSafe('I am a subtitle with <a href="https://www.upfluence.com" target="_blank">an inline link</a>')
};

export const WithTimeout = Template.bind({});
WithTimeout.args = { ...defaultArgs, timeout: 5000 };
