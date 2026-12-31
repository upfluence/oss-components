import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSCheckbox from './checkbox.ts';

const Template = (args) => ({
  template: hbs`
    <OSS::Checkbox
      @checked={{this.checked}}
      @partial={{this.partial}}
      @disabled={{this.disabled}}
      @size={{this.size}}
      @hasError={{this.hasError}}
      @onChange={{this.onChange}}
    />
  `,
  context: args
});

const defaultArgs = {
  checked: false,
  partial: false,
  disabled: false,
  hasError: false,
  size: null,
  onChange: fn()
};

export default {
  title: 'Components/OSS::Checkbox',
  component: OSSCheckbox,
  render: Template,
  args: defaultArgs,
  argTypes: {
    // Docgen gives a text control for a single-value type: keep the select, with an unset option.
    size: { options: [undefined, 'sm'], control: { type: 'select' } }
  },
  parameters: {
    docs: {
      description: {
        component: 'The OSS and configurable version of the HTML Checkbox component.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-5965'
    }
  }
};

export const Default = {};
