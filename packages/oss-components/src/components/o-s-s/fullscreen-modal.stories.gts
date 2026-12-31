import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSFullscreenModal from './fullscreen-modal.ts';

const BasicUsageTemplate = (args) => ({
  template: hbs`
    <OSS::FullscreenModal @isOpen={{this.isOpen}} @onClose={{this.onClose}} @onAfterClose={{this.onAfterClose}}>
      <:header>
        Header
      </:header>
      <:content>
        Content goes here
      </:content>
      <:footer>
        Footer goes here
      </:footer>
    </OSS::FullscreenModal>
  `,
  context: args
});

export default {
  title: 'Components/OSS::FullscreenModal',
  component: OSSFullscreenModal,
  render: BasicUsageTemplate,
  args: {
    isOpen: true,
    onClose: fn(),
    onAfterClose: fn()
  },
  parameters: {
    docs: {
      description: {
        component: 'A generic full-screen modal with header, content, and footer named blocks.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/KERttQw7z9JRd1eU2P9HYp/Provide-Webhooks-for-Upfluence-Customers?node-id=45-561906'
    }
  }
};

export const Usage = {};
