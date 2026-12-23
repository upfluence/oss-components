import { hbs } from 'ember-cli-htmlbars';

import OSSTag from './tag.ts';

const Template = (args) => ({
  template: hbs`
    <OSS::Tag @skin={{this.skin}} @label={{this.label}} @icon={{this.icon}} @hasEllipsis={{this.hasEllipsis}}
              @plain={{this.plain}} @htmlsafe={{this.htmlSafe}} @size={{this.size}} @suffixIcon={{this.suffixIcon}} />
  `,
  context: args
});

const defaultArgs = {
  skin: 'primary',
  label: 'Label',
  icon: 'far fa-thumbs-up',
  suffixIcon: null,
  hasEllipsis: false,
  plain: false,
  htmlSafe: false,
  size: undefined
};

export default {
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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-14274'
    }
  }
};

export const Default = {};
