import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSDialog, { type OSSDialogArgs } from './dialog.ts';

const SkinTypes = ['alert', 'error', 'primary'];

const BasicUsageTemplate = (args: OSSDialogArgs) => ({
  template: hbs`
    <OSS::Dialog
      @title={{this.title}}
      @skin={{this.skin}}
      @icon={{this.icon}}
      @mainAction={{this.mainAction}}
      @secondaryAction={{this.secondaryAction}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSDialogArgs> = {
  title: 'You are about to discard your changes',
  skin: undefined,
  icon: 'fa-warning',
  mainAction: {
    label: 'Discard',
    action: fn(),
    loading: false,
    icon: undefined
  },
  secondaryAction: {
    label: 'Cancel',
    action: fn(),
    icon: undefined
  }
};

const meta = {
  title: 'Components/OSS::Dialog',
  component: OSSDialog,
  render: BasicUsageTemplate,
  args: defaultArgs,
  // Docgen doesn't read components that extend another OSS component yet, so the args are documented here.
  argTypes: {
    title: {
      type: { name: 'string', required: true },
      description: 'The dialog title',
      table: {
        type: {
          summary: 'string | SafeString'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    subtitle: {
      type: { name: 'string', required: false },
      description: 'An optional subtitle that will be displayed below the title',
      table: {
        type: {
          summary: 'string | SafeString'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    skin: {
      description: 'The dialog skin',
      table: {
        type: {
          summary: SkinTypes.join('|')
        },
        defaultValue: { summary: 'alert' }
      },
      options: SkinTypes,
      control: { type: 'select' }
    },
    icon: {
      description: 'The dialog icon',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'fa-warning' }
      },
      control: { type: 'text' }
    },
    mainAction: {
      type: { name: 'other', value: 'object', required: true },
      description: 'A hash with the main action button properties',
      table: {
        type: {
          summary: '{ label: string, action: () => unknown; loading?: boolean; icon?: string }'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: {
        type: 'object'
      }
    },
    secondaryAction: {
      type: { name: 'other', value: 'object', required: true },
      description: 'A hash with the secondary action button properties',
      table: {
        type: {
          summary: '{ label: string, action: () => unknown; icon?: string }'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: {
        type: 'object'
      }
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'A component that displays a dialog with a title and two buttons.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=4804-790&p=f&t=eK7N52oGFl9Y0IDC-0'
    }
  }
} satisfies Meta<OSSDialogArgs>;

export default meta;
type Story = StoryObj<OSSDialogArgs>;

export const Usage: Story = {};
