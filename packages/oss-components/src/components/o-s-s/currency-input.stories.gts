import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSCurrencyInput from './currency-input.ts';

const Template = (args) => ({
  template: hbs`
      <div style="width:270px">
        <OSS::CurrencyInput @value={{this.value}} @currency={{this.currency}} @onChange={{this.onChange}}
                            @onlyCurrency={{this.onlyCurrency}} @errorMessage={{this.errorMessage}} @feedbackMessage={{this.feedbackMessage}}
                            @allowCurrencyUpdate={{this.allowCurrencyUpdate}} @allowedCurrencies={{this.allowedCurrencies}}
                            @placeholder={{this.placeholder}} @disabled={{this.disabled}} @allowFloatValues={{this.allowFloatValues}} @options={{this.options}} />
      </div>
  `,
  context: args
});

const defaultArgs = {
  value: 42,
  currency: 'USD',
  disabled: false,
  onlyCurrency: false,
  errorMessage: '',
  feedbackMessage: undefined,
  onChange: fn(),
  allowCurrencyUpdate: true,
  allowedCurrencies: undefined,
  placeholder: undefined,
  allowFloatValues: undefined,
  options: {
    allowSearch: true,
    allowEmpty: false
  }
};

export default {
  title: 'Components/OSS::CurrencyInput',
  component: OSSCurrencyInput,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A currency selector & input, used to set prices.'
      },
      iframeHeight: 200
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-7710'
    }
  }
};

export const BasicUsage = {};
