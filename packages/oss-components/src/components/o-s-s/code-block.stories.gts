import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSCodeBlock, { type OSSCodeBlockArgs } from './code-block.ts';

const BasicUsageTemplate = (args: OSSCodeBlockArgs) => ({
  template: hbs`
      <OSS::CodeBlock @content={{this.content}} @copyable={{this.copyable}} @scrollable={{this.scrollable}}
                      @collapseHeight={{this.collapseHeight}} @onCopyMessage={{this.onCopyMessage}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSCodeBlockArgs> = {
  content: `import Component from '@glimmer/component';
import { action } from '@ember/object';
import { service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import ToastService from '@upfluence/oss-components/services/toast';

interface OSSCodeBlockArgs {
  content: string;
  copyable?: boolean;
  scrollable?: boolean;
  collapseHeight?: number;
  onCopyMessage?: string;
}`,
  copyable: true,
  scrollable: true,
  collapseHeight: 130,
  onCopyMessage: 'Copied to clipboard!'
};

const meta = {
  title: 'Components/OSS::CodeBlock',
  component: OSSCodeBlock,
  render: BasicUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Used to display code blocks in pages.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6203&p=f&t=eK7N52oGFl9Y0IDC-0'
    }
  }
} satisfies Meta<OSSCodeBlockArgs>;

export default meta;
type Story = StoryObj<OSSCodeBlockArgs>;

export const UsageWithIcon: Story = {};
