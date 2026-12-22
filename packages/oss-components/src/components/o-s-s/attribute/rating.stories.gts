import { hbs } from 'ember-cli-htmlbars';

import OSSAttributeRating from './rating.ts';

const BasicUsageTemplate = (args) => ({
  template: hbs`
    <div style="padding: 12px; background: white">
       <OSS::Attribute::Rating  @label={{this.label}}
                                @rating={{this.rating}} />
    </div>
  `,
  context: args
});

const defaultArgs = {
  label: 'Label',
  rating: 3
};

export default {
  title: 'Components/OSS::Attribute::Rating',
  component: OSSAttributeRating,
  render: BasicUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'Member of the Attribute displays. The OSS::Attribute::Rating is a component that displays a label & a star rating'
      },
      iframeHeight: 150
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-10650'
    }
  }
};

export const Default = {};
