import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSContentPanel from './content-panel.ts';

type Args = Record<string, never>;

const BasicUsageTemplate = (args: Args) => ({
  template: hbs`
    <div class="font-color-black">
      <OSS::ContentPanel class="fx-col fx-1">
        <span>Content</span>
        <span>Goes here</span>
      </OSS::ContentPanel>
    </div>
  `,
  context: args
});

const defaultArgs: Args = {};

const meta = {
  title: 'Components/OSS::ContentPanel',
  component: OSSContentPanel,
  render: BasicUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Used to display content in pages with default styling.'
      }
    }
  }
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const BasicUsage: Story = {};
