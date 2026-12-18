import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSPhoneNumberInput, { type OSSPhoneNumberInputArgs } from './phone-number-input.ts';

const DefaultUsageTemplate = (args: OSSPhoneNumberInputArgs) => ({
  template: hbs`
      <OSS::PhoneNumberInput @prefix={{this.prefix}} @number={{this.number}} @onChange={{this.onChange}}
                             @validates={{this.validates}} @placeholder={{this.placeholder}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSPhoneNumberInputArgs> = {
  prefix: '+33',
  number: '742424242',
  placeholder: '(415) 000 0000',
  onChange: fn(),
  validates: fn()
};

const meta = {
  title: 'Components/OSS::PhoneNumberInput',
  component: OSSPhoneNumberInput,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  // Docgen doesn't read components that extend another OSS component yet, so the args are documented here.
  argTypes: {
    prefix: {
      description: 'Country code phone number prefix',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    number: {
      description: 'The phone number of the input',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    ariaLabel: {
      description: 'Accessible name of the input, used when no visible label is associated with it',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    placeholder: {
      description: 'Value of the placeholder',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: '(415) 000 0000' }
      },
      control: { type: 'text' }
    },
    onChange: {
      description: 'A callback that sends the modifications of the prefix & the phone number',
      table: {
        category: 'Actions',
        type: {
          summary: 'onChange(prefix: string, number: string): void'
        }
      }
    },
    validates: {
      description: 'A callback that indicates whether or not the current input matches the regex',
      table: {
        category: 'Actions',
        type: {
          summary: 'validates?(isPassing: boolean): void'
        }
      }
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'A dedicated phone number input with a country code selector.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-231391&t=4fMFcsVGXOxOKmLh-4'
    }
  }
} satisfies Meta<OSSPhoneNumberInputArgs>;

export default meta;
type Story = StoryObj<OSSPhoneNumberInputArgs>;

export const BasicUsage: Story = {};
