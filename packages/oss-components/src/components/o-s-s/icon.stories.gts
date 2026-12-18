import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSIcon, { type OSSIconArgs } from './icon.ts';

const Template = (args: OSSIconArgs) => ({
  template: hbs`
    <div style="font-size: 60px;">
      <OSS::Icon @icon={{this.icon}} @style={{this.style}} />
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSIconArgs> = {
  icon: 'fa-laptop-code',
  style: 'regular'
};

const meta = {
  title: 'Components/OSS::Icon',
  component: OSSIcon,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'An fontawesome icon at 5.15.4 version'
      },
      iframeHeight: 200
    }
  }
} satisfies Meta<OSSIconArgs>;

export default meta;
type Story = StoryObj<OSSIconArgs>;

export const BasicUsage: Story = {};
