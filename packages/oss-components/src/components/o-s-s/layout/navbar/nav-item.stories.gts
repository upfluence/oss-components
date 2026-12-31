import { hbs } from 'ember-cli-htmlbars';

import OSSLayoutNavbarNavItem from './nav-item.ts';

const Template = (args) => ({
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

const defaultArgs = {
  icon: 'fa-laptop-code',
  label: 'Label',
  active: false
};

export default {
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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-15651'
    }
  }
};

export const BasicUsage = {};
