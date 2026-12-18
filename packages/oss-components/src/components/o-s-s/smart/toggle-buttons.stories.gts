import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSSmartToggleButtons, { type OSSSmartToggleButtonsArgs } from './toggle-buttons.ts';

const DefaultUsageTemplate = (args: OSSSmartToggleButtonsArgs) => ({
  template: hbs`
    <div style="width: 250px">
      <OSS::Smart::ToggleButtons @toggles={{this.toggles}} @selectedToggle={{this.selectedToggle}} @onSelection={{this.onSelection}} @disabled={{this.disabled}} />
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSSmartToggleButtonsArgs> = {
  toggles: [
    { value: 'categories', label: 'Categories' },
    { value: 'products', label: 'Products' }
  ],
  selectedToggle: 'categories',
  onSelection: fn(),
  disabled: false
};

const meta = {
  title: 'Components/OSS::Smart::ToggleButtons',
  component: OSSSmartToggleButtons,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  // Docgen doesn't read components that extend another OSS component yet, so the args are documented here.
  argTypes: {
    toggles: {
      type: { name: 'other', value: 'array', required: true },
      description: 'An array of toggles passed to the component',
      table: {
        type: {
          summary: '{value: string, label: string, icon?: string, image?: string}[]'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'object' }
    },
    selectedToggle: {
      type: { name: 'string', required: true },
      description: 'Value selected',
      table: {
        type: {
          summary: 'string | null'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    disabled: {
      type: { name: 'boolean', required: false },
      description: 'Disabled state',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'boolean' }
    },
    onSelection: {
      type: { name: 'function', required: true },
      description: 'Action triggered when selecting a new toggle',
      table: {
        category: 'Actions',
        type: {
          summary: 'onSelection(selectedToggle: string): void'
        }
      }
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'The smart version of the toggle-buttons item component'
      },
      iframeHeight: 200
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-473117&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<OSSSmartToggleButtonsArgs>;

export default meta;
type Story = StoryObj<OSSSmartToggleButtonsArgs>;

export const Default: Story = {};

export const WithImage: Story = {
  args: {
    toggles: [
      { value: 'categories', label: 'Categories', icon: 'fas fa-tags' },
      { value: 'products', label: 'Products', image: '/@upfluence/oss-components/assets/images/no-image.svg' }
    ]
  }
};
