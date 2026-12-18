import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSAlert, { type OSSAlertArgs } from './alert.ts';

const Template = (args: OSSAlertArgs) => ({
  template: hbs`
      <OSS::Alert @skin={{this.skin}} @title={{this.title}} @subtitle={{this.subtitle}}
                  @closable={{this.closable}} @onClose={{this.onClose}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSAlertArgs> = {
  skin: 'info',
  title: 'Title',
  subtitle: 'I am a subtitle in the alert',
  closable: false,
  onClose: fn()
};

const meta = {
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
} satisfies Meta<OSSAlertArgs>;

export default meta;
type Story = StoryObj<OSSAlertArgs>;

const ExtraContentTemplate = (args: OSSAlertArgs) => ({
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

export const BasicUsage: Story = {};

export const UsageExtraContent: Story = {
  render: ExtraContentTemplate
};
