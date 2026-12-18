import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSTip, { type OSSTipArgs } from './tip.ts';

const DefaultUsageTemplate = (args: OSSTipArgs) => ({
  template: hbs`
    <OSS::Tip
      @label={{this.label}}
      @active={{this.active}}
      @icon={{this.icon}}
      @important={{this.important}}
      @size={{this.size}}
    />
  `,
  context: args
});

const defaultArgs: Partial<OSSTipArgs> = {
  label: 'Label',
  active: false,
  icon: 'fa-handshake',
  important: false,
  size: 'sm'
};

const meta = {
  title: 'Components/OSS::Tip',
  component: OSSTip,
  render: DefaultUsageTemplate,
  args: defaultArgs
} satisfies Meta<OSSTipArgs>;

export default meta;
type Story = StoryObj<OSSTipArgs>;

const CustomContentTemplate = (args: OSSTipArgs) => ({
  template: hbs`
    <OSS::Tip
      @label={{this.label}}
      @active={{this.active}}
      @important={{this.important}}
      @size={{this.size}}
    >
      <:custom-icon><div class="fflag fflag-FR ff-sm ff-round" /></:custom-icon>
    </OSS::Tip>
  `,
  context: args
});

export const Default: Story = {};

export const CustomContent: Story = {
  render: CustomContentTemplate
};
