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
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1521-25950&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
};

export const Usage = {};
