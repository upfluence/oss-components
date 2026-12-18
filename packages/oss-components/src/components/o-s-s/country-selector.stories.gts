import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSCountrySelector, { type OSSCountrySelectorArgs } from './country-selector.ts';

const partialCountries = [
  {
    id: 'US',
    alpha2: 'US',
    alpha3: 'USA',
    countryCallingCodes: ['1'],
    currencies: ['USD'],
    name: 'United States',
    showOnTop: true
  },
  {
    id: 'FR',
    alpha2: 'FR',
    alpha3: 'FRA',
    countryCallingCodes: ['33'],
    currencies: ['EUR'],
    name: 'France',
    showOnTop: true
  },
  {
    id: 'GB',
    alpha2: 'GB',
    alpha3: 'GBR',
    countryCallingCodes: ['1 473'],
    currencies: ['GBP'],
    name: 'United Kingdom',
    showOnTop: true
  },
  {
    id: 'DE',
    alpha2: 'DE',
    alpha3: 'DEU',
    countryCallingCodes: ['49'],
    currencies: ['EUR'],
    name: 'Germany',
    showOnTop: true
  },
  {
    id: 'CH',
    alpha2: 'CH',
    alpha3: 'CHE',
    countryCallingCodes: ['41'],
    currencies: ['CHF', 'CHE', 'CHW'],
    name: 'Switzerland',
    showOnTop: true
  }
];

const gbProvinces = [
  {
    name: 'British Forces',
    code: 'BFP'
  },
  {
    name: 'England',
    code: 'ENG'
  },
  {
    name: 'Northern Ireland',
    code: 'NIR'
  },
  {
    name: 'Scotland',
    code: 'SCT'
  },
  {
    name: 'Wales',
    code: 'WLS'
  }
];

const Template = (args: OSSCountrySelectorArgs) => ({
  template: hbs`<div style="width: 200px">
      <OSS::CountrySelector @sourceList={{this.sourceList}} @value={{this.value}} @onChange={{this.onChange}} />
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSCountrySelectorArgs> = {
  sourceList: partialCountries,
  value: undefined,
  feedbackMessage: undefined,
  onChange: fn()
};

const meta = {
  title: 'Components/OSS::CountrySelector',
  component: OSSCountrySelector,
  render: Template,
  args: defaultArgs,
  // Docgen doesn't read components that extend another OSS component yet, so the args are documented here.
  argTypes: {
    sourceList: {
      description:
        'The sourceList object represents an array of objects where you can pass a set of countries or prinvinces',
      table: {
        type: {
          summary: 'array'
        },
        defaultValue: { summary: '[]' }
      },
      control: { type: 'object' }
    },
    value: {
      description:
        'The value applied to the input. Use for instance when the form is already pre-filled with known data',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: undefined }
      },
      control: { type: 'text' }
    },
    feedbackMessage: {
      description:
        'A feedback message to display below the country selector. The message object contains a type and value. Allowed types are: <code>error</code>, <code>warning</code>, <code>success</code>. The type determines the color of the message and applies a CSS class to the upload area.',
      table: {
        type: {
          summary: 'FeedbackMessage'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'object' }
    },
    onChange: {
      type: { name: 'function', required: true },
      description: 'A callback that sends the selected country/province object to the parent component',
      table: {
        category: 'Actions',
        type: {
          summary: 'onChange(item: Item | null): void'
        }
      }
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'A Country Selector that displays a Country list with a search function.'
      },
      iframeHeight: 200
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8602-10065&t=MXQv8vcSqK6Jaxfy-0'
    }
  }
} satisfies Meta<OSSCountrySelectorArgs>;

export default meta;
type Story = StoryObj<OSSCountrySelectorArgs>;

export const BasicUsage: Story = {};

export const ProvinceUsage: Story = {
  args: {
    sourceList: gbProvinces
  }
};

export const PrefilledUsage: Story = {
  args: {
    value: 'FR'
  }
};

export const WithFeedbackMessage: Story = {
  args: {
    feedbackMessage: { type: 'error', value: 'This is an error message' }
  }
};
