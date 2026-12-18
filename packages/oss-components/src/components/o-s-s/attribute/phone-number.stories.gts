import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSAttributePhoneNumber, { type OSSAttributePhoneNumberArgs } from './phone-number.ts';

const Template = (args: OSSAttributePhoneNumberArgs) => ({
  template: hbs`
    <div style="padding: 12px; background: white">
      <OSS::Attribute::PhoneNumber @countryCode={{this.countryCode}} @prefix={{this.prefix}} @number={{this.number}} />
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSAttributePhoneNumberArgs> = {
  countryCode: 'FR',
  prefix: '+33',
  number: '612345678'
};

const meta = {
  title: 'Components/OSS::Attribute::PhoneNumber',
  component: OSSAttributePhoneNumber,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'Member of the Attribute displays. The OSS::Attribute::PhoneNumber displays a phone number and a country flag if the country-code is provided.'
      }
    }
  }
} satisfies Meta<OSSAttributePhoneNumberArgs>;

export default meta;
type Story = StoryObj<OSSAttributePhoneNumberArgs>;

export const Default: Story = {};
