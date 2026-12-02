import { hbs } from 'ember-cli-htmlbars';

import OSSForm from './form.ts';

const Template = (args) => ({
  template: hbs`
    <OSS::Form @onSetup={{this.onSetup}} @onSubmit={{this.onSubmit}}>
      <:content>
      Form content
      </:content>
    </OSS::Form>
  `,
  context: args
});

const defaultArgs = {
  onSetup(instance) {
    console.log('Form instance setup:', instance);
  },
  onSubmit(isValid) {
    console.log('Form submitted, is valid:', isValid);
  }
};

export default {
  title: 'Components/OSS::Form',
  component: OSSForm,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'A form component that integrates with the FormManager service for validation and form state management. Provides form instance management and validation on submit. When `onSubmit` receives `isValid = false`, call `formInstance.displayErrorsToast()` to show the validation error toast matching the error kinds: `blank` (required fields), `invalid` (format) or both.'
      }
    }
  }
};

export const Default = {};
