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
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1142-1256&p=f&t=MXQv8vcSqK6Jaxfy-0'
    }
  }
};

export const BasicUsage = {};
