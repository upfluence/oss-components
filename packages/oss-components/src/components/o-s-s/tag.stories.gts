import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSTag, { type OSSTagArgs } from './tag.ts';

const Template = (args: OSSTagArgs) => ({
  template: hbs`
    <OSS::Tag @skin={{this.skin}} @label={{this.label}} @icon={{this.icon}} @hasEllipsis={{this.hasEllipsis}}
              @plain={{this.plain}} @htmlsafe={{this.htmlSafe}} @size={{this.size}} @suffixIcon={{this.suffixIcon}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSTagArgs> = {
  skin: 'primary',
  label: 'Label',
  icon: 'far fa-thumbs-up',
  suffixIcon: undefined,
  hasEllipsis: false,
  plain: false,
  htmlSafe: false,
  size: undefined
};

const meta = {
  title: 'Components/OSS::Tag',
  component: OSSTag,
  argTypes: {
    // Docgen gives a text control for a single-value type: keep the select, with an unset option.
    size: { options: [null, 'xs'], control: { type: 'select' } }
  },
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A rounded and colored chip with a label and possibly a prefix and a cross icon to remove the chip.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1142-1255&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<OSSTagArgs>;

export default meta;
type Story = StoryObj<OSSTagArgs>;

export const Default: Story = {};
