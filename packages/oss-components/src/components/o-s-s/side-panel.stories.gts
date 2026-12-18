import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSSidePanel, { type OssSidePanelArgs } from './side-panel.ts';

const BasicUsageTemplate = (args: OssSidePanelArgs) => ({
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

const defaultArgs: Partial<OssSidePanelArgs> = {
  visible: true,
  backdrop: true,
  size: 'sm',
  noPadding: false,
  onClose: fn()
};

const meta = {
  title: 'Components/OSS::SidePanel',
  component: OSSSidePanel,
  render: BasicUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: `A side panel to display various contents. Features a header, a content and a footer named blocks.`
      }
    }
  }
} satisfies Meta<OssSidePanelArgs>;

export default meta;
type Story = StoryObj<OssSidePanelArgs>;

export const Usage: Story = {};
