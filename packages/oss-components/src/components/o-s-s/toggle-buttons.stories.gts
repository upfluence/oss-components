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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=230-56079'
    }
  }
};

export const Default = {};
