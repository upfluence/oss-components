import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSSearchField from './search-field.ts';

const Template = (args) => ({
  template: hbs`
      <OSS::SearchField @value={{this.value}} @placeholder={{this.placeholder}} @onChange={{this.onChange}} />
  `,
  context: args
});

const defaultArgs = {
  value: 'John',
  placeholder: 'My placeholder',
  onChange: fn()
};

export default {
  title: 'Components/OSS::SearchField',
  component: OSSSearchField,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'The OSS version of the search-field component. This component encapsulates search field input and allows user to reset the search.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-6331'
    }
  }
};

export const BasicUsage = {};
