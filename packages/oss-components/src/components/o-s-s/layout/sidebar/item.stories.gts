import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSLayoutSidebarItem, { type OSSLayoutSidebarItemArgs } from './item.ts';

const Template = (args: OSSLayoutSidebarItemArgs) => ({
  template: hbs`
    <div style="background: var(--sidebar-bg-color)">
      <OSS::Layout::Sidebar::Item @icon={{this.icon}} @locked={{this.locked}}
                                  @hasNotifications={{this.hasNotifications}}
                                  @link={{this.link}} @label={{this.label}}
                                  @expanded={{this.expanded}} @tag={{this.tag}}
                                  @lockedAction={{this.lockedAction}}
                                  @action={{this.action}} />
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSLayoutSidebarItemArgs> = {
  icon: 'far fa-search',
  label: 'Search',
  expanded: false,
  hasNotifications: false,
  locked: false,
  link: 'http://upfluence.com',
  lockedAction: fn(),
  action: fn()
};

const meta = {
  title: 'Components/OSS::Layout::Sidebar::Item',
  component: OSSLayoutSidebarItem,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Component Item used in sidebar.'
      },
      iframeHeight: 120
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6206&p=f&t=AsdGbaychQPIaGnK-0'
    }
  }
} satisfies Meta<OSSLayoutSidebarItemArgs>;

export default meta;
type Story = StoryObj<OSSLayoutSidebarItemArgs>;

const IconNamedBlockTemplate = (args: OSSLayoutSidebarItemArgs) => ({
  template: hbs`
      <OSS::Layout::Sidebar::Item
        @icon={{this.icon}} @locked={{this.locked}} @hasNotifications={{this.hasNotifications}}
        @link={{this.link}} @label={{this.label}} @expanded={{this.expanded}} @lockedAction={{this.lockedAction}} @action={{this.action}}
      >
        <:icon>
          <OSS::Icon @icon="fa-ship" />
        </:icon>
      </OSS::Layout::Sidebar::Item>
  `,
  context: args
});

export const BasicUsage: Story = {};

export const WithNamedBlockIcon: Story = {
  render: IconNamedBlockTemplate
};

export const WithTag: Story = {
  args: {
    expanded: true,
    tag: { label: 'New', skin: 'chat-gpt', plain: true }
  }
};
