import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSLayoutSidebarGroup from './group.ts';

const Template = (args) => ({
  template: hbs`
    <div style="background: var(--sidebar-bg-color)">
      <OSS::Layout::Sidebar::Group
        @icon={{this.icon}} @label={{this.label}} @expanded={{this.expanded}} @items={{this.items}} />
    </div>
  `,
  context: args
});

const defaultArgs = {
  icon: 'far fa-search',
  label: 'Search',
  expanded: false,
  collapsible: true,
  items: [
    {
      icon: 'far fa-search',
      label: 'Search',
      expanded: false,
      hasNotifications: false,
      locked: false,
      link: 'http://upfluence.com',
      lockedAction: fn()
    },
    {
      icon: 'far fa-bullseye-pointer',
      label: 'Live Capture',
      expanded: false,
      hasNotifications: true,
      locked: false,
      link: 'http://upfluence.com',
      lockedAction: fn(),
      tag: { label: '3', skin: 'danger', plain: true }
    }
  ]
};

export default {
  title: 'Components/OSS::Layout::Sidebar::Group',
  component: OSSLayoutSidebarGroup,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Group component (used in sidebar)'
      },
      iframeHeight: 120
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-15958'
    }
  }
};

const IconNamedBlockTemplate = (args) => ({
  template: hbs`
      <OSS::Layout::Sidebar::Group
        @icon={{this.icon}} @label={{this.label}} @expanded={{true}} @items={{this.items}} @collapsible={{this.collapsible}}>
        <:icon>
          <OSS::Icon @icon="fa-ship" />
        </:icon>
      </OSS::Layout::Sidebar::Group>
  `,
  context: args
});

const WithHeaderTagTemplate = (args) => ({
  template: hbs`
    <div style="background: var(--sidebar-bg-color)">
      <OSS::Layout::Sidebar::Group
        @icon={{this.icon}}
        @label={{this.label}}
        @expanded={{this.expanded}}
        @items={{this.items}}
        @tag={{this.tag}}
      />
    </div>
  `,
  context: args
});

export const BasicUsage = {};

export const WithNamedBlockIcon = {
  render: IconNamedBlockTemplate
};

export const WithHeaderTag = {
  render: WithHeaderTagTemplate,

  args: {
    tag: { label: '9+', skin: 'danger', plain: true }
  }
};

export const WithHeaderTagExpanded = {
  render: WithHeaderTagTemplate,

  args: {
    expanded: true,
    tag: { label: '9+', skin: 'danger', plain: true }
  }
};
