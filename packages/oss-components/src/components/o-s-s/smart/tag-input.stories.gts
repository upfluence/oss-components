import { hbs } from 'ember-cli-htmlbars';

import OSSSmartTagInput from './tag-input.ts';

const Template = (args) => ({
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

const defaultArgs = {
  value: 'Keyword',
  loading: false,
  hasError: false,
  placeholder: 'Type a keyword, mention, or hashtag'
};

export default {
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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-9862'
    }
  }
};

export const Default = {};
