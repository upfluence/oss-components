import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSCarousel, { type OSSCarouselArgs } from './carousel.ts';

const Template = (args: OSSCarouselArgs) => ({
  template: hbs`
    <OSS::Carousel @showIndicators={{this.showIndicators}} @showControls={{this.showControls}}
                   @animationStyle={{this.animationStyle}} @buttonIcon={{this.buttonIcon}}
                   @autoPlay={{this.autoPlay}} @indicatorsPosition={{this.indicatorsPosition}}
                   @loop={{this.loop}} @onSwipe={{this.onSwipe}}
                   @onPageChange={{this.onPageChange}}>
      <:pages>
        <div class="page">
          <OSS::Banner @icon="fas fa-image" @title="PAGE 1"/>
        </div>
        <div class="page">
          <OSS::Banner @icon="fas fa-image" @title="PAGE 2"/>
        </div>
        <div class="page">
          <OSS::Banner @icon="fas fa-image" @title="PAGE 1"/>
        </div>
      </:pages>
    </OSS::Carousel>
  `,
  context: args
});

const defaultArgs: Partial<OSSCarouselArgs> = {
  buttonIcon: undefined,
  animationStyle: undefined,
  showIndicators: undefined,
  showControls: undefined,
  autoPlay: undefined,
  loop: true,
  indicatorsPosition: 'top'
};

const meta = {
  title: 'Components/OSS::Carousel',
  component: OSSCarousel,
  argTypes: {
    // Unset means no controls, an option the select built from the type doesn't offer.
    showControls: { options: [undefined, 'overlay', 'outside'], control: { type: 'select' } }
  },
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'An OSS-components implementation of a Carousel component.<br/>The `:page` named-block should be use to yield the pages that will be displayed.<br/>Each page requires a `page` class.<br/>The `data-control-name` set on the component is used as the prefix of the controls ones: `{prefix}-control-left` and `{prefix}-control-right`.'
      }
    }
  }
} satisfies Meta<OSSCarouselArgs>;

export default meta;
type Story = StoryObj<OSSCarouselArgs>;

export const Default: Story = {};
