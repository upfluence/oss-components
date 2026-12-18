import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSPulsatingDot, { type OSSPulsatingDotArgs } from './pulsating-dot.ts';

const Template = (args: OSSPulsatingDotArgs) => ({
  template: hbs`<OSS::PulsatingDot @skin={{this.skin}} />`,
  context: args
});

const defaultArgs: Partial<OSSPulsatingDotArgs> = {
  skin: 'primary'
};

const meta = {
  title: 'Components/OSS::PulsatingDot',
  component: OSSPulsatingDot,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A simple dot that has a pulsating animation.'
      }
    }
  }
} satisfies Meta<OSSPulsatingDotArgs>;

export default meta;
type Story = StoryObj<OSSPulsatingDotArgs>;

export const Default: Story = {};
