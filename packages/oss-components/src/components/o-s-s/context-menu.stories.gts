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
  }
];

const defaultArgs = {
  items,
  label: 'Open menu',
  skin: 'default',
  loading: false,
  icon: 'far fa-envelope-open',
  theme: 'light',
  size: 'md',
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
  tags: ['autodocs'],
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
    design: [
      {
        type: 'figma',
        name: 'Component',
        url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-5697'
      },
      {
        type: 'figma',
        name: "Do's & Don'ts",
        url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=465-3524'
      }
    ]
  }
};

export const BasicUsage = {};
