import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import MockUploader from '../../test-support/services/uploader';
import { FilePrivacy } from '../../types/uploader';
import OSSUploadItem, { type OSSUploadItemArgs } from './upload-item.ts';

const DefaultUsageTemplate = (args: OSSUploadItemArgs) => ({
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
  size: 517
};

const defaultArgs: Partial<OSSUploadItemArgs> = {
  uploader: MockUploader.create(),
  file: defaultFile,
  rules: [
    { type: 'filesize', value: '10MB' },
    { type: 'filetype', value: ['image', 'pdf'] }
  ],
  privacy: FilePrivacy.PRIVATE,
  scope: undefined,
  onEdition: fn(),
  onDeletion: fn(),
  onUploadSuccess: fn()
};

const meta = {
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
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6194&p=f&t=eK7N52oGFl9Y0IDC-0'
    }
  }
} satisfies Meta<OSSUploadItemArgs>;

export default meta;
type Story = StoryObj<OSSUploadItemArgs>;

export const Default: Story = {};
