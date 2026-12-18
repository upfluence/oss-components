import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSSkeleton, { type OSSSkeletonArgs } from './skeleton.ts';

const Template = (args: OSSSkeletonArgs) => ({
  template: hbs`
    <div class="bg-color-white padding-px-6">
      <OSS::Skeleton @height={{this.height}} @width={{this.width}} @multiple={{this.multiple}} @gap={{this.gap}}
                     @direction={{this.direction}}
                     @randomize={{this.randomize}}/>
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSSkeletonArgs> = {
  height: 200,
  width: 300,
  multiple: 1,
  gap: 9,
  randomize: false
};

const meta = {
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
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1492-11594&t=eMv4qDdYDofkppxA-0'
    }
  }
} satisfies Meta<OSSSkeletonArgs>;

export default meta;
type Story = StoryObj<OSSSkeletonArgs>;

export const Default: Story = {};
