import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSSmartImmersiveCurrencyInput from './currency-input.ts';

const Template = (args) => ({
  template: hbs`
      <div style="width:270px">
        <OSS::Smart::Immersive::CurrencyInput @value={{this.value}} @currency={{this.currency}} @onChange={{this.onChange}}
                                              @hasError={{this.hasError}} @allowedCurrencies={{this.allowedCurrencies}}
                                              @placeholder={{this.placeholder}} />
      </div>
  `,
  context: args
});

const defaultArgs = {
  value: 42,
  currency: 'USD',
  onChange: fn(),
  hasError: false,
  allowedCurrencies: undefined,
  placeholder: undefined
};

export default {
  title: 'Components/OSS::Smart::Immersive::CurrencyInput',
  component: OSSSmartImmersiveCurrencyInput,
  render: Template,
  args: defaultArgs,
  // Docgen doesn't read components that extend another OSS component yet, so the args are documented here.
  argTypes: {
    currency: {
      description: 'The currency applied to the component (EUR, USD, etc.)',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'USD' }
      },
      control: { type: 'text' }
    },
    value: {
      description: 'The value applied to the input',
      table: {
        type: {
          summary: 'number'
        },
        defaultValue: { summary: 0 }
      },
      control: { type: 'number' }
    },
    placeholder: {
      description: 'Placeholder for the number input when no value is passed',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: null }
      },
      control: { type: 'text' }
    },
    onChange: {
      type: { required: true },
      description: 'A callback that sends the modifications of the value & the currency back to the parent component',
      table: {
        category: 'Actions',
        type: { summary: 'onChange(currency: string, value: number): void' }
      }
    },
    allowedCurrencies: {
      description: 'Allows passing a custom set of selectable currencies to the component.',
      table: {
        type: {
          summary: '{ code: string, symbol: string }[]'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'array' }
    }
  },
  hasError: {
    description: 'Displays an error border around the input.',
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: 'false' }
    },
    control: {
      type: 'boolean'
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'A smart and immersive currency selector & input, used to set prices.'
      },
      iframeHeight: 200
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=12107-30401&t=YjH2opXU05NndeSa-0'
    }
  }
};

export const BasicUsage = {};
