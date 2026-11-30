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
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-473117&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
};

export const Default = {};
