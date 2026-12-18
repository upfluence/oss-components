import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSButtonDropdown, { type OSSButtonDropdownArgs } from './button-dropdown.ts';

const Template = (args: OSSButtonDropdownArgs) => ({
  template: hbs`
    <OSS::ButtonDropdown @icon={{this.icon}} @label={{this.label}} @mainAction={{this.mainAction}} @square={{this.square}} @hideArrow={{this.hideArrow}} @size={{this.size}}>
      <:items>
        <div class="oss-button-dropdown__item font-color-gray-900">
          <OSS::Icon @style="solid" @icon="fa-share" /> Share
        </div>
      </:items>
    </OSS::ButtonDropdown>
  `,
  context: args
});

const defaultArgs: Partial<OSSButtonDropdownArgs> = {
  icon: 'far fa-user',
  label: 'Actions',
  square: false,
  hideArrow: false,
  mainAction: fn()
};

const meta = {
  title: 'Components/OSS::ButtonDropdown',
  component: OSSButtonDropdown,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A button that provides multiple actions in dropdown menu.'
      },
      iframeHeight: 120
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1142-1253&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<OSSButtonDropdownArgs>;

export default meta;
type Story = StoryObj<OSSButtonDropdownArgs>;

export const Usage: Story = {};

export const WithMainActionArgs: Story = {
  args: {
    square: true
  }
};
