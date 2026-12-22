import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import MockUploader from '../../test-support/services/uploader';
import OSSUploadItem from './upload-item.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
    <div style="padding: 24px; background-color: white">
        <OSS::UploadItem @uploader={{this.uploader}} @file={{this.file}} @rules={{this.rules}} @privacy={{this.privacy}}
                         @scope={{this.scope}} @onEdition={{this.onEdition}} @onDeletion={{this.onDeletion}}
                         @onUploadSuccess={{this.onUploadSuccess}} />
    </div>
  `,
  context: args
});

const defaultFile = {
  key: 'key',
  filename: 'upfluence-blue-logo.svg',
  url: 'https://upfluence-common.s3.amazonaws.com/pictograms/upfluence-blue-logo.svg',
  content_type: 'svg',
  size: '517'
};

const defaultArgs = {
  uploader: MockUploader,
  file: defaultFile,
  rules: [
    { type: 'filesize', value: '10MB' },
    { type: 'filetype', value: ['image', 'pdf'] }
  ],
  privacy: 'private',
  scope: undefined,
  onEdition: fn(),
  onDeletion: fn(),
  onUploadSuccess: fn()
};

export default {
  title: 'Components/OSS::UploadItem',
  component: OSSUploadItem,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'The upload item component'
      },
      iframeHeight: 200
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-14370'
    }
  }
};

export const Default = {};
