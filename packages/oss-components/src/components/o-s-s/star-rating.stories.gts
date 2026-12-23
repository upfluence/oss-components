import { hbs } from 'ember-cli-htmlbars';

import OSSStarRating from './star-rating.ts';

const STAR_COLORS = [
  'purple',
  'dark-purple',
  'orange',
  'rock-blue',
  'black',
  'white',
  'grey',
  'grey-light',
  'grey-dark',
  'yellow',
  'green',
  'red'
];

const BasicUsageTemplate = (args) => ({
  template: hbs`
      <OSS::StarRating @rating={{this.rating}}
                       @totalStars={{this.totalStars}}
                       @activeColor={{this.activeColor}}
                       @passiveColor={{this.passiveColor}} />
  `,
  context: args
});

const defaultArgs = {
  rating: 3,
  totalStars: 5,
  activeColor: 'yellow',
  passiveColor: 'grey'
};

export default {
  title: 'Components/OSS::StarRating',
  component: OSSStarRating,
  render: BasicUsageTemplate,
  args: defaultArgs,
  argTypes: {
    // `StarColor` is a numeric enum, so docgen can't list the color names.
    activeColor: { options: STAR_COLORS, control: { type: 'select' } },
    passiveColor: { options: STAR_COLORS, control: { type: 'select' } }
  },
  parameters: {
    docs: {
      description: {
        component: 'Configurable component that can be used to assign ratings.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-9213'
    }
  }
};

export const Usage = {};
