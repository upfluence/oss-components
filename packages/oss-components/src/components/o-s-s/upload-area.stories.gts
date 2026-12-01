import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import MockUploader from '../../test-support/services/uploader';
import OSSUploadArea from './upload-area.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
    <div style="padding: 24px; background-color: white">
        <OSS::UploadArea @uploader={{this.uploader}} @subtitle={{this.subtitle}} @disabled={{this.disabled}}
                         @privacy={{this.privacy}} @scope={{this.scope}} @rules={{this.rules}} @artifact={{this.artifact}}
                         @size={{this.size}} @multiple={{this.multiple}} @feedbackMessage={{this.feedbackMessage}}
                         @onUploadSuccess={{this.onUploadSuccess}} @onFileDeletion={{this.onFileDeletion}} />
    </div>
  `,
  context: args
});

const defaultArgs = {
  uploader: MockUploader,
  subtitle: 'JPG, PNG, PDF (Max 800x400px - 2MB)',
  disabled: false,
  privacy: 'private',
  scope: undefined,
  rules: [
    { type: 'filesize', value: '10MB' },
    { type: 'filetype', value: ['image', 'pdf'] }
  ],
  artifact: undefined,
  size: 'md',
  multiple: false,
  onUploadSuccess: fn(),
  onFileDeletion: fn()
};

export default {
  title: 'Components/OSS::UploadArea',
  component: OSSUploadArea,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  argTypes: {
    // An uploader instance, which the object control can't edit.
    uploader: { control: false }
  },
  parameters: {
    docs: {
      description: {
        component: 'The drag and drop component to upload file.'
      },
      iframeHeight: 200
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6194&p=f&t=eK7N52oGFl9Y0IDC-0'
    }
  }
};

const defaultArtifact = {
  key: 'key',
  filename: 'upfluence-blue-logo.svg',
  url: 'https://upfluence-common.s3.amazonaws.com/pictograms/upfluence-blue-logo.svg',
  content_type: 'svg',
  size: '517'
};

export const Default = {};

export const WithFeedbackMessage = {
  args: {
    feedbackMessage: { type: 'error', value: 'File size exceeds the maximum allowed limit' }
  }
};

export const SingleWithArtifact = {
  args: {
    artifact: defaultArtifact
  }
};

export const MultipleWithArtifact = {
  args: {
    multiple: true,
    size: 'lg',
    artifact: defaultArtifact
  }
};
