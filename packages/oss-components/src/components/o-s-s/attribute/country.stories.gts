import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSAttributeCountry, { type OSSAttributeCountryArgs } from './country.ts';

const Template = (args: OSSAttributeCountryArgs) => ({
  template: hbs`
    <div style="padding: 12px; background: white">
      <OSS::Attribute::Country @countryCode={{this.countryCode}} />
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSAttributeCountryArgs> = {
  countryCode: 'FR'
};

const meta = {
  title: 'Components/OSS::Attribute::Country',
  component: OSSAttributeCountry,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'Member of the Attribute displays. The OSS::Attribute::Country displays the flag and name of the country passed in parameter.'
      }
    }
  }
} satisfies Meta<OSSAttributeCountryArgs>;

export default meta;
type Story = StoryObj<OSSAttributeCountryArgs>;

export const Default: Story = {};
