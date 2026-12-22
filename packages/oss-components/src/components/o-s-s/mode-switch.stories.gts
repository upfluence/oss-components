import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSModeSwitch from './mode-switch.ts';

const Template = (args) => ({
  template: hbs`<OSS::ModeSwitch @options={{this.options}} @selected={{this.selected}} @plain={{this.plain}} @size={{this.size}} @disabled={{this.disabled}} @onSelect={{this.onSelect}} />`,
  context: args
});

export default {
  title: 'Components/OSS::ModeSwitch',
  component: OSSModeSwitch,
  render: Template,
  argTypes: {
    // Docgen gives a text control for a single-value type: keep the select, with an unset option.
    size: { options: ['xs', null], control: { type: 'select' } }
  },
  parameters: {
    docs: {
      description: {
        component: 'A themed toggle switch.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=109-43776'
    }
  }
};

export const Default = {
  args: {
    options: [
      { key: 'option1', label: 'Option 1', icon: 'check', skin: 'primary' },
      { key: 'option2', label: 'Option 2', tag: { label: 'New', skin: 'primary' }, skin: 'xtd-blue' }
    ],
    selected: 'option1',
    plain: false,
    disabled: false,
    size: undefined,
    onSelect: fn()
  }
};
