import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSSidePanelHeader, { type OssSidePanelHeaderArgs } from './header.ts';

const BasicUsageTemplate = (args: OssSidePanelHeaderArgs) => ({
  template: hbs`
    <div class="fx-row fx-xalign-center background-color-white" style={{"width: 480px; padding: 18px 24px;"}}>
      <OSS::SidePanel::Header @title={{this.title}} @onClose={{this.onClose}} @onReturn={{this.onReturn}} />
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OssSidePanelHeaderArgs> = {
  title: 'Side panel header title',
  onClose: fn(),
  onReturn: fn()
};

const meta = {
  title: 'Components/OSS::SidePanel::Header',
  component: OSSSidePanelHeader,
  render: BasicUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: `A header for the side panel component.`
      }
    }
  }
} satisfies Meta<OssSidePanelHeaderArgs>;

export default meta;
type Story = StoryObj<OssSidePanelHeaderArgs>;

export const Usage: Story = {};
