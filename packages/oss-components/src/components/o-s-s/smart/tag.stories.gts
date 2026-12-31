import { hbs } from 'ember-cli-htmlbars';

import OSSSmartTag from './tag.ts';

const Template = (args) => ({
  template: hbs`
    <OSS::Smart::Tag
      @label={{this.label}}
      @type={{this.type}}
      @size={{this.size}}
      @successAnimationOnInsertion={{this.successAnimationOnInsertion}}
      @onRemove={{this.onRemove}}
    />
  `,
  context: args
});

const defaultArgs = {
  label: 'Tag',
  type: 'keyword',
  size: 'md',
  successAnimationOnInsertion: false
};

export default {
  title: 'Components/OSS::Smart::Tag',
  component: OSSSmartTag,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A colored tag component for keywords, hashtags, or mentions.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-14692'
    }
  }
};

export const Default = {};
