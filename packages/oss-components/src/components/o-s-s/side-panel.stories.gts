import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSSidePanel from './side-panel.ts';

const BasicUsageTemplate = (args) => ({
  template: hbs`
    <OSS::SidePanel 
      @visible={{this.visible}} 
      @backdrop={{this.backdrop}} 
      @size={{this.size}} 
      @onClose={{this.onClose}} 
      @noPadding={{this.noPadding}}
    >
      <:header>
        Header goes here
      </:header>
      <:main>
        Content goes here
      </:main>
      <:footer>
        Footer goes here
      </:footer>
    </OSS::SidePanel>
  `,
  context: args
});

const defaultArgs = {
  visible: true,
  backdrop: true,
  size: 'sm',
  noPadding: false,
  onClose: fn()
};

export default {
  title: 'Components/OSS::SidePanel',
  component: OSSSidePanel,
  render: BasicUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: `A side panel to display various contents. Features a header, a content and a footer named blocks.`
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-15223'
    }
  }
};

export const Usage = {};
