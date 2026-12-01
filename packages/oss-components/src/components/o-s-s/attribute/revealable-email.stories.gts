import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSAttributeRevealableEmail from './revealable-email.ts';

const Template = (args) => ({
  template: hbs`
    <div style="padding: 12px; background: white">
      <OSS::Attribute::RevealableEmail @tooltip={{this.tooltip}} @lockTooltip={{this.lockTooltip}}
                                       @onRevealEmail={{this.onRevealEmail}} />
    </div>
  `,
  context: args
});

const defaultArgs = {
  tooltip: 'This is the main tooltip',
  lockTooltip: undefined,
  onRevealEmail: fn()
};

export default {
  title: 'Components/OSS::Attribute::RevealableEmail',
  component: OSSAttributeRevealableEmail,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'Member of the Attribute displays. The OSS::Attribute::RevealableEmail displays a fake hidden email address and exposes a method to unhide the content.'
      }
    }
  }
};

export const Default = {};
