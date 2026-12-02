import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSDialog from './dialog.ts';

const SkinTypes = ['alert', 'error', 'primary'];

const BasicUsageTemplate = (args) => ({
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

const defaultArgs = {
  title: 'You are about to discard your changes',
  skin: undefined,
  icon: 'fa-warning',
  mainAction: {
    label: 'Discard',
    action: fn(),
    loading: false,
    icon: null
  },
  secondaryAction: {
    label: 'Cancel',
    action: fn(),
    icon: null
  }
};

export default {
  title: 'Components/OSS::Dialog',
  component: OSSDialog,
  render: BasicUsageTemplate,
  args: defaultArgs,
  // Docgen doesn't read components that extend another OSS component yet, so the args are documented here.
  argTypes: {
    title: {
      type: { required: true },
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
      type: { required: false },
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
      type: { required: true },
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
      type: { required: true },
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
};

export const Usage = {};
