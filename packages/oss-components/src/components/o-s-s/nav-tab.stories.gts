import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSNavTab, { type OSSNavTabArgs } from './nav-tab.ts';

const Template = (args: OSSNavTabArgs) => ({
  template: hbs`
  <div class="background-color-white padding-px-6">
    <OSS::NavTab @onSelection={{this.onSelection}} @tabArray={{this.tabArray}} />
  </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSNavTabArgs> = {
  tabArray: [
    { key: 'tab', label: 'Tab', icon: 'far fa-thumbs-up', selected: false, disabled: false },
    { key: 'tab2', label: 'Tab2', icon: 'far fa-thumbs-up', selected: false, disabled: false },
    { key: 'tab3', label: 'Tab3', selected: false, disabled: false },
    { key: 'tab4', icon: 'far fa-thumbs-up', selected: false, disabled: false },
    { key: 'tab5', label: 'Tab', icon: 'far fa-thumbs-up', infoCircle: true, selected: false, disabled: false },
    {
      key: 'tab6',
      label: 'Tab',
      icon: 'far fa-thumbs-up',
      infoCircle: true,
      notificationDot: true,
      selected: false,
      disabled: false
    },
    {
      key: 'tab7',
      label: 'Tab',
      icon: 'far fa-thumbs-up',
      infoCircle: true,
      notificationDot: true,
      selected: true,
      disabled: false
    },
    {
      key: 'tab8',
      label: 'Tab',
      icon: 'far fa-thumbs-up',
      infoCircle: true,
      notificationDot: true,
      selected: false,
      disabled: true
    },
    {
      key: 'tab9',
      label: 'Tab',
      icon: 'far fa-thumbs-up',
      infoCircle: true,
      notificationDot: true,
      selected: true,
      disabled: true
    },
    {
      key: 'tab10',
      label: 'Tab',
      icon: 'far fa-thumbs-up',
      infoCircle: true,
      notificationDot: true,
      selected: true,
      disabled: false,
      tag: { label: 'X', skin: 'danger' }
    }
  ],
  onSelection: fn()
};

const meta = {
  title: 'Components/OSS::NavTab',
  component: OSSNavTab,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Displays a navigation tab.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6195&p=f&t=AsdGbaychQPIaGnK-0'
    }
  }
} satisfies Meta<OSSNavTabArgs>;

export default meta;
type Story = StoryObj<OSSNavTabArgs>;

export const Default: Story = {};
