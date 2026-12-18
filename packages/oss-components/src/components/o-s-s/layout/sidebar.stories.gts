import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSLayoutSidebar, { type OSSLayoutSidebarArgs } from './sidebar.ts';

const Template = (args: OSSLayoutSidebarArgs) => ({
  template: hbs`
    <div style="height:100vh; padding:5px;">
      <OSS::Layout::Sidebar @expandable={{this.expandable}} @homeParameters={{this.homeParameters}} @alwaysExpanded={{this.alwaysExpanded}} style="height:95vh; overflow: visible">
        <:content as |sidebar|>
          <OSS::Layout::Sidebar::Item @expanded={{sidebar.expanded}} @icon="far fa-search" @label="Search" @active={{true}} @homeAction={{this.homeAction}} />
          <OSS::Layout::Sidebar::Item @expanded={{sidebar.expanded}} @icon="far fa-list" @label="Community" />
          <OSS::Layout::Sidebar::Item @expanded={{sidebar.expanded}} @icon="far fa-envelope" @label="Inbox" @hasNotifications={{true}} />
          <OSS::Layout::Sidebar::Item @expanded={{sidebar.expanded}} @icon="far fa-credit-card" @label="Payment" @locked={{true}} />
        </:content>
        <:footer>
          <OSS::Avatar @initials="Ts" />
        </:footer>
      </OSS::Layout::Sidebar>
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSLayoutSidebarArgs> = {
  expandable: false,
  homeParameters: {
    logo: '/assets/images/brand-icon.svg',
    url: 'https://www.upfluence.com'
  },
  alwaysExpanded: false
};

const meta = {
  title: 'Components/OSS::Layout::Sidebar',
  component: OSSLayoutSidebar,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Layout component to display sidebar.'
      },
      iframeHeight: 120
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6206&p=f&t=AsdGbaychQPIaGnK-0'
    }
  }
} satisfies Meta<OSSLayoutSidebarArgs>;

export default meta;
type Story = StoryObj<OSSLayoutSidebarArgs>;

export const BasicUsage: Story = {};
