import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSCheckbox, { type OSSCheckboxArgs } from './checkbox.ts';

const Template = (args: OSSCheckboxArgs) => ({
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

const defaultArgs: Partial<OSSCheckboxArgs> = {
  checked: false,
  partial: false,
  disabled: false,
  hasError: false,
  size: undefined,
  onChange: fn()
};

const meta = {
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
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1142-1259&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<OSSCheckboxArgs>;

export default meta;
type Story = StoryObj<OSSCheckboxArgs>;

export const Default: Story = {};
