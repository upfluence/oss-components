import { hbs } from 'ember-cli-htmlbars';

import OSSAttributeCountry from './country.ts';

const Template = (args) => ({
  template: hbs`
    <div style="padding: 12px; background: white">
      <OSS::Attribute::Country @countryCode={{this.countryCode}} />
    </div>
  `,
  context: args
});

const defaultArgs = {
  countryCode: 'FR'
};

export default {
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
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-10539'
    }
  }
};

export const Default = {};
