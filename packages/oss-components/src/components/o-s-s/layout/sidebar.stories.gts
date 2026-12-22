import { hbs } from 'ember-cli-htmlbars';

import OSSLayoutSidebar from './sidebar.ts';

const Template = (args) => ({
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

const defaultArgs = {
  expandable: false,
  homeParameters: {
    logo: '/assets/images/brand-icon.svg',
    url: 'https://www.upfluence.com'
  },
  alwaysExpanded: false
};

export default {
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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-16562'
    }
  }
};

export const BasicUsage = {};
