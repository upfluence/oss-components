import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSCopy, { type OSSCopyArgs } from './copy.ts';

const BasicUsageTemplate = (args: OSSCopyArgs) => ({
  template: hbs`
    <div class="fx-col">
      <OSS::Copy @value={{this.value}} @inline={{this.inline}} @icon={{this.icon}} @tooltip={{this.tooltip}} @animated={{this.animated}} />
    </div>`,
  context: args
});

const defaultArgs: Partial<OSSCopyArgs> = {
  value: 'Your copied value',
  inline: false,
  icon: undefined,
  tooltip: undefined,
  animated: false
};

const meta = {
  title: 'Components/OSS::Copy',
  component: OSSCopy,
  render: BasicUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Button to copy value to the clipboard'
      },
      iframeHeight: 150
    }
  }
} satisfies Meta<OSSCopyArgs>;

export default meta;
type Story = StoryObj<OSSCopyArgs>;

export const Default: Story = {};
