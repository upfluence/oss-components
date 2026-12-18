import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSPanel from './panel.js';

type Args = Record<string, never>;

const Template = (args: Args) => ({
  template: hbs`
    <OSS::Panel
    >
      <:header>
        <OSS::Panel::Row @label="Header named-block" @icon="fa-cog" />
      </:header>
      <:content>
        <OSS::Panel::Row @label="Content named-block" @icon="fa-search" />
      </:content>
      <:footer>
        <OSS::Panel::Row @label="Footer named-block" @icon="fa-sign-out" @disabled={{true}} />
      </:footer>
    </OSS::Panel>
  `,
  context: args
});

const meta = {
  title: 'Components/OSS::Panel',
  component: OSSPanel,
  render: Template,
  parameters: {
    docs: {
      description: {
        component: 'A Panel component to display links & row components'
      }
    }
  }
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {};
