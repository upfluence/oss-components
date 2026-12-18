import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSForm, { type OSSFormArgs } from './form.ts';

const Template = (args: OSSFormArgs) => ({
  template: hbs`
    <OSS::Form @onSetup={{this.onSetup}} @onSubmit={{this.onSubmit}}>
      <:content>
      Form content
      </:content>
    </OSS::Form>
  `,
  context: args
});

const defaultArgs: Partial<OSSFormArgs> = {
  onSetup(instance) {
    console.log('Form instance setup:', instance);
  },
  onSubmit(isValid) {
    console.log('Form submitted, is valid:', isValid);
  }
};

const meta = {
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
} satisfies Meta<OSSFormArgs>;

export default meta;
type Story = StoryObj<OSSFormArgs>;

export const Default: Story = {};
