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
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6189&p=f&t=4fMFcsVGXOxOKmLh-0'
    }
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
