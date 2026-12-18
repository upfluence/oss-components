import { set } from '@ember/object';

import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSContextMenuPanel, { type OSSContextMenuPanelArgs } from './panel.ts';

type Args = OSSContextMenuPanelArgs & {
  postRender?: (self: Args, element: HTMLElement) => void;
};

const Template = (args: Args) => ({
  template: hbs`
    <div style="background-color: #ffff;" {{did-insert (fn this.postRender this)}}>
      {{#if this.referenceTarget}}
        <OSS::ContextMenu::Panel 
          @items={{this.items}}
          @referenceTarget={{this.referenceTarget}}
          @offset={{this.offset}}
          @placement={{this.placement}}
          @onMouseLeave={{this.onMouseLeave}}
          @onClose={{this.onClose}}
          @registerPanel={{this.registerPanel}}
          @unregisterPanel={{this.unregisterPanel}}
        />
      {{/if}}
    </div>
  `,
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
  offset: { mainAxis: -100, crossAxis: -100 },
  placement: 'bottom-start',
  onMouseLeave: fn(),
  onClose: fn(),
  registerPanel: fn(),
  unregisterPanel: fn(),
  postRender(self, element) {
    set(self, 'referenceTarget', element);
  }
};

const meta = {
  title: 'Components/OSS::ContextMenu::Panel',
  component: OSSContextMenuPanel,
  render: Template,
  args: defaultArgs,
  argTypes: {
    // Story helper anchoring the panel, not an arg.
    postRender: {
      table: {
        disable: true
      }
    }
  },
  parameters: {
    docs: {
      description: {
        component:
          'The `OSS::ContextMenu::Panel` component displays a context menu panel anchored to a specified reference target. It supports nested submenus, customizable placement, and offset options. The panel can trigger actions when menu items are selected and handle mouse leave events.'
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
