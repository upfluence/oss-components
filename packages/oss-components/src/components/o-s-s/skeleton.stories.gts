import { hbs } from 'ember-cli-htmlbars';

import OSSSkeleton from './skeleton.ts';

const Template = (args) => ({
  template: hbs`
    <div class="bg-color-white padding-px-6">
      <OSS::Skeleton @height={{this.height}} @width={{this.width}} @multiple={{this.multiple}} @gap={{this.gap}}
                     @direction={{this.direction}}
                     @randomize={{this.randomize}}/>
    </div>
  `,
  context: args
});

const defaultArgs = {
  height: 200,
  width: 300,
  multiple: 1,
  gap: 9,
  randomize: false
};

export default {
  title: 'Components/OSS::Skeleton',
  component: OSSSkeleton,
  argTypes: {
    // `number | string` gets an object control.
    width: { control: 'number' },
    height: { control: 'number' }
  },
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Component used to create a skeleton effect.'
      },
      iframeHeight: 250
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-12899'
    }
  }
};

export const Default = {};
