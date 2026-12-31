import { hbs } from 'ember-cli-htmlbars';

import OSSAttributePhoneNumber from './phone-number.ts';

const Template = (args) => ({
  template: hbs`
    <div style="padding: 12px; background: white">
      <OSS::Attribute::PhoneNumber @countryCode={{this.countryCode}} @prefix={{this.prefix}} @number={{this.number}} />
    </div>
  `,
  context: args
});

const defaultArgs = {
  countryCode: 'FR',
  prefix: '+33',
  number: '612345678'
};

export default {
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
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-10588'
    }
  }
};

export const Default = {};
