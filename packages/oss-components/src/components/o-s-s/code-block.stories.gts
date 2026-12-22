import { hbs } from 'ember-cli-htmlbars';

import OSSCodeBlock from './code-block.ts';

const BasicUsageTemplate = (args) => ({
  template: hbs`
      <OSS::CodeBlock @content={{this.content}} @copyable={{this.copyable}} @scrollable={{this.scrollable}}
                      @collapseHeight={{this.collapseHeight}} @onCopyMessage={{this.onCopyMessage}} />
  `,
  context: args
});

const defaultArgs = {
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

export default {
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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-11995'
    }
  }
};

export const UsageWithIcon = {};
