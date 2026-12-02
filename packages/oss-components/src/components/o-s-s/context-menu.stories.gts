import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSContextMenu from './context-menu.ts';

const Template = (args) => ({
  template: hbs`<OSS::ContextMenu @items={{this.items}}
                                  @label={{this.label}} 
                                  @skin={{this.skin}} 
                                  @loading={{this.loading}}
                                  @icon={{this.icon}}
                                  @theme={{this.theme}}
                                  @square={{this.square}}
                                  @countDown={{this.countDown}}
                                  @loadingOptions={{this.loadingOptions}}
                                  @iconUrl={{this.iconUrl}}
                                  @size={{this.size}}
                                  @hideArrow={{this.hideArrow}}
                                  disabled={{this.disabled}}
                                  @closeOnMouseLeave={{this.closeOnMouseLeave}}
                                  @onMenuOpened={{this.onMenuOpened}}
                                  @onMenuClosed={{this.onMenuClosed}}
                                  />`,
  context: args
});

const items = [
  { title: 'Item 1', action: () => console.log('Item 1 selected') },
  {
    title: 'Item 2',
    action: () => console.log('Item 2 selected'),
    items: [{ title: 'Sub Item 1', action: () => console.log('Sub Item 1 selected') }]
  },
  {
    title: 'Item 3',
    action: () => console.log('Item 3 selected')
  },
  {
    title: 'Disabled item',
    disabled: true,
    tooltip: { title: 'This action is not available yet', placement: 'right' },
    action: () => console.log('Disabled item selected')
  },
  {
    title: 'Delete',
    groupKey: 'danger',
    skin: 'danger',
    prefixIcon: { icon: 'fa-trash' },
    action: () => console.log('Delete selected')
  }
];

const defaultArgs = {
  items: items,
  label: 'Open menu',
  skin: 'default',
  loading: false,
  icon: 'far fa-envelope-open',
  theme: 'light',
  size: 'md',
  hideArrow: false,
  square: false,
  countDown: undefined,
  loadingOptions: undefined,
  iconUrl: undefined,
  disabled: false,
  closeOnMouseLeave: false,
  onMenuOpened: fn(),
  onMenuClosed: fn()
};

export default {
  title: 'Components/OSS::ContextMenu',
  component: OSSContextMenu,
  render: Template,
  args: defaultArgs,
  argTypes: {
    disabled: {
      description: 'Set on the `<button>` through `...attributes`, without `@`',
      control: 'boolean',
      table: { category: 'HTML attributes', type: { summary: 'boolean' } }
    }
  },
  parameters: {
    docs: {
      description: {
        component:
          'The `OSS::ContextMenu` component provides a button that, when clicked, displays a context menu with various options. It supports nested sub-menus, loading states, and customizable appearance through skins and sizes.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6188&p=f&t=AsdGbaychQPIaGnK-0'
    }
  }
};

export const BasicUsage = {};

export const IconTriggerWithoutArrow = {
  args: {
    label: undefined,
    icon: 'far fa-ellipsis-h',
    square: true,
    hideArrow: true
  }
};
