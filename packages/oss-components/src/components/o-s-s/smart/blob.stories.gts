import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSSmartBlob, { type SmartBlobArgs } from './blob.ts';

const DefaultUsageTemplate = (args: SmartBlobArgs) => ({
  template: hbs`
    <OSS::Smart::Blob @loading={{this.loading}} @size={{this.size}} />
  `,
  context: args
});

const defaultArgs: Partial<SmartBlobArgs> = {
  loading: false,
  size: 'md'
};

const meta = {
  title: 'Components/OSS::Smart::Blob',
  component: OSSSmartBlob,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A smart animated blob used to show inactive and loading states.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/i92PsCj4g8zHhZ5OsrFAcV/1.0-Tokens-%F0%9F%8C%88?node-id=3174-12755&p=f&t=J4JIimAFGHND0egW-0'
    }
  }
} satisfies Meta<SmartBlobArgs>;

export default meta;
type Story = StoryObj<SmartBlobArgs>;

export const BasicUsage: Story = {};
