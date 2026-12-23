import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSAlert from './alert.ts';

const Template = (args) => ({
  template: hbs`
      <OSS::Alert @skin={{this.skin}} @title={{this.title}} @subtitle={{this.subtitle}}
                  @closable={{this.closable}} @onClose={{this.onClose}} />
  `,
  context: args
});

const defaultArgs = {
  skin: 'info',
  title: 'Title',
  subtitle: 'I am a subtitle in the alert',
  closable: false,
  onClose: fn()
};

export default {
  title: 'Components/OSS::Alert',
  tags: ['autodocs'],
  component: OSSAlert,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Used for displaying a title and a subtitle in layouts.'
      },
      iframeHeight: 120
    },
    design: [
      {
        type: 'figma',
        name: 'Component',
        url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-14918'
      },
      {
        type: 'figma',
        name: "Do's & Don'ts",
        url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=471-25865'
      }
    ]
  }
};

const ExtraContentTemplate = (args) => ({
  template: hbs`
      <OSS::Alert @skin={{this.skin}} @title={{this.title}} @subtitle={{this.subtitle}}
                  @closable={{this.closable}} @onClose={{this.onClose}}>
        <:extra-content>
          <div class="fx-row fx-gap-px-12">
            <OSS::Link @label="Link1" />
            <OSS::Link @label="Link2" />
          </div>
        </:extra-content>
      </OSS::Alert>
  `,
  context: args
});

export const BasicUsage = {};

export const UsageExtraContent = {
  render: ExtraContentTemplate
};
