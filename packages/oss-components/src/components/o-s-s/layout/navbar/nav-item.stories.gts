import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSLayoutNavbarNavItem, { type OSSLayoutNavbarNavItemArgs } from './nav-item.ts';

const Template = (args: OSSLayoutNavbarNavItemArgs) => ({
  template: hbs`
    <div style="height:100vh; padding:5px;">
     <OSS::Layout::Navbar::NavItem @icon={{this.icon}} @label={{this.label}} @active={{this.active}}>
      <:extra>
          <OSS::Link @label="Extra content link" />
      </:extra>
     </OSS::Layout::Navbar::NavItem>
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSLayoutNavbarNavItemArgs> = {
  icon: 'fa-laptop-code',
  label: 'Label',
  active: false
};

const meta = {
  title: 'Components/OSS::Layout::Navbar::NavItem',
  component: OSSLayoutNavbarNavItem,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Layout component to display an item in a navbar, which may be active.'
      },
      iframeHeight: 120
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6206&p=f&t=AsdGbaychQPIaGnK-0'
    }
  }
} satisfies Meta<OSSLayoutNavbarNavItemArgs>;

export default meta;
type Story = StoryObj<OSSLayoutNavbarNavItemArgs>;

export const BasicUsage: Story = {};
