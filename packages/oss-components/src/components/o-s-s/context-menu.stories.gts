import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSContextMenu, { type OSSContextMenuArgs } from './context-menu.ts';

type Args = OSSContextMenuArgs & { disabled?: boolean };

const Template = (args: Args) => ({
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

const defaultArgs: Partial<Args> = {
  items: items,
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

const meta = {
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
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const BasicUsage: Story = {};
