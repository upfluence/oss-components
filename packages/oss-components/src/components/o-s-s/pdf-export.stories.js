import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

const Template = (args) => ({
  template: hbs`
    <OSS::Button @label="Export as PDF" @loading={{this.exporting}} />
    {{#if this.exporting}}
      <OSS::PdfExport @fileName={{this.fileName}} @width={{this.width}} @timeout={{this.timeout}}
                      @onSuccess={{this.onSuccess}} @onError={{this.onError}}>
        <:content as |pdf|>
          <div class="fx-col fx-gap-px-24 padding-px-36" {{did-insert pdf.ready}}>
            <span class="font-size-xl font-weight-semibold">Creator report</span>
            <OSS::Alert @skin="info" @title="Exported off-screen" @subtitle="This content is rendered out of view, then saved as a PDF file." />
          </div>
        </:content>
        <:footer>
          <div class="fx-row fx-malign-space-between padding-px-12 background-color-primary-500 font-color-white">
            <span>Powered by Upfluence</span>
            <span>www.upfluence.com</span>
          </div>
        </:footer>
      </OSS::PdfExport>
    {{/if}}
  `,
  context: args
});

const defaultArgs = {
  exporting: false,
  fileName: 'creator-report.pdf',
  width: 800,
  timeout: 30000,
  onSuccess: fn(),
  onError: fn()
};

export default {
  title: 'Components/OSS::PdfExport',
  component: 'pdf-export',
  render: Template,
  args: defaultArgs,
  argTypes: {
    exporting: {
      description: 'Story only - Renders the component, which starts the export.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
      control: { type: 'boolean' }
    },
    fileName: {
      description: 'The name of the downloaded file',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'undefined' } },
      control: { type: 'text' }
    },
    width: {
      description: 'The width, in pixels, at which the content is rendered. The page is scaled to the A4 width.',
      table: { type: { summary: 'number' }, defaultValue: { summary: 'undefined' } },
      control: { type: 'number' }
    },
    timeout: {
      description:
        'Optional - The delay, in milliseconds, allowed for the content to call ready, then again for the capture',
      table: { type: { summary: 'number' }, defaultValue: { summary: '30000' } },
      control: { type: 'number' }
    },
    onSuccess: {
      description: 'Called once the PDF file is downloaded, or offered for download',
      table: { category: 'Actions', type: { summary: 'onSuccess(): void' } }
    },
    onError: {
      description: 'Called when the export fails or times out',
      table: { category: 'Actions', type: { summary: 'onError(error: unknown): void' } }
    }
  },
  parameters: {
    docs: {
      description: {
        component:
          'Renders the `content` block off-screen and downloads it as an A4 PDF file once the content calls the yielded `ready` action. The optional `footer` block is repeated at the bottom of every page. The component is meant to be rendered only while an export is running.'
      },
      iframeHeight: 120
    }
  }
};

export const Usage = {};
