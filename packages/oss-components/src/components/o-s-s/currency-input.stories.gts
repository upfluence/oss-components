import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSCurrencyInput, { type OSSCurrencyInputArgs } from './currency-input.ts';

const Template = (args: OSSCurrencyInputArgs) => ({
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

const defaultArgs: Partial<OSSCurrencyInputArgs> = {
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

const meta = {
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
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-231391&t=4fMFcsVGXOxOKmLh-4'
    }
  }
} satisfies Meta<OSSCurrencyInputArgs>;

export default meta;
type Story = StoryObj<OSSCurrencyInputArgs>;

export const BasicUsage: Story = {};
