import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSToggleButtons from './toggle-buttons.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
    <div style="width: 250px">
      <OSS::ToggleButtons @toggles={{this.toggles}} @selectedToggle={{this.selectedToggle}} @onSelection={{this.onSelection}} @disabled={{this.disabled}} />
    </div>
  `,
  context: args
});

const defaultArgs = {
  toggles: [
    { value: 'categories', label: 'Categories' },
    { value: 'products', label: 'Products' }
  ],
  selectedToggle: 'categories',
  onSelection: fn(),
  disabled: false
};

export default {
  title: 'Components/OSS::ToggleButtons',
  component: OSSToggleButtons,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'The toggle-buttons item component'
      },
      iframeHeight: 200
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8652-57552&t=MXQv8vcSqK6Jaxfy-4'
    }
  }
};

export const Default = {};
