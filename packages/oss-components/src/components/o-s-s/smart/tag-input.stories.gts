import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSSmartTagInput, { type OSSSmartTagInputArgs } from './tag-input.ts';

const Template = (args: OSSSmartTagInputArgs) => ({
  template: hbs`
    <OSS::Smart::TagInput
      @value={{this.value}}
      @loading={{this.loading}}
      @hasError={{this.hasError}}
      @onKeydown={{this.onKeydown}}
    />
  `,
  context: args
});

const defaultArgs: Partial<OSSSmartTagInputArgs> = {
  value: 'Keyword',
  loading: false,
  hasError: false,
  placeholder: 'Type a keyword, mention, or hashtag'
};

const meta = {
  title: 'Components/OSS::Smart::TagInput',
  component: OSSSmartTagInput,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A smart tag input component for entering keywords, @mentions, and #hashtags.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-473117&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<OSSSmartTagInputArgs>;

export default meta;
type Story = StoryObj<OSSSmartTagInputArgs>;

export const Default: Story = {};
