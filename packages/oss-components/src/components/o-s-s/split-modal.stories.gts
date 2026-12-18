import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSSplitModal, { type OSSSplitModalArgs } from './split-modal.ts';

const BasicUsageTemplate = (args: OSSSplitModalArgs) => ({
  template: hbs`
      <OSS::SplitModal @close={{this.close}} @disableClickOutside={{this.disableClickOutside}}>
        <:content>
          Content goes here
        </:content>
        <:footer>
          Footer goes here
        </:footer>
        <:preview>
          Preview goes here
        </:preview>
      </OSS::SplitModal>
  `,
  context: args
});

const defaultArgs: Partial<OSSSplitModalArgs> = {
  close: fn(),
  disableClickOutside: false
};

const meta = {
  title: 'Components/OSS::SplitModal',
  component: OSSSplitModal,
  render: BasicUsageTemplate,
  args: defaultArgs,
  // Docgen doesn't read components that extend another OSS component yet, so the args are documented here.
  argTypes: {
    close: {
      description: 'The callback that closes the split-modal',
      table: {
        category: 'Actions',
        type: {
          summary: 'close(): void'
        }
      }
    },
    disableClickOutside: {
      description:
        '[OPTIONAL] Disable or not the ability to close the modal when clicking outside of the modal dialog.',
      table: {
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: 'false' }
      },
      control: { type: 'boolean' }
    }
  },
  parameters: {
    docs: {
      description: {
        component: `A modal split into two panels with the right one used mainly for previewing content.<br>
        The left part of the panel can be used for user actions.<br>
        The footer is optional and is visible or not depending on the presence of the \`<:footer>\` named-block.<br><br>
        Notes:<br>
        - \`<:content>\` and \`<:preview>\` named-blocks are mandatory
        - The footer part of the component defaults to fx-row fx-gap-px-12 in desktop mode.<br>
        - In mobile mode, it defaults to fx-col (with column-reverse to have the cancel buttons at the bottom) and fx-gap-px-9
        - In mobile mode, the preview panel is hidden.`
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6196&p=f&t=AsdGbaychQPIaGnK-0'
    }
  }
} satisfies Meta<OSSSplitModalArgs>;

export default meta;
type Story = StoryObj<OSSSplitModalArgs>;

export const Usage: Story = {};
