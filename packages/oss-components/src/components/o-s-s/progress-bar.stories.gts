import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSProgressBar, { type OSSProgressBarArgs } from './progress-bar.ts';

const BasicUsageTemplate = (args: OSSProgressBarArgs) => ({
  template: hbs`
    <div style="background-color: #1c1c1c;width:200px">
      <OSS::ProgressBar
        @value={{this.value}}
        @label={{this.label}}
        @displayValue={{this.displayValue}}
        @skin={{this.skin}}
        @size={{this.size}}
        @coloredBackground={{this.coloredBackground}}
        @secondarySkin={{this.secondarySkin}}
        @skins={{this.skins}}
      />
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSProgressBarArgs> = {
  value: 30,
  label: 'Hello',
  displayValue: true,
  coloredBackground: false,
  secondarySkin: undefined,
  skins: undefined
};

const meta = {
  title: 'Components/OSS::ProgressBar',
  component: OSSProgressBar,
  render: BasicUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Configurable component that can be used to display progression in a bar'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=9252-80010&p=f&t=AsdGbaychQPIaGnK-0'
    }
  }
} satisfies Meta<OSSProgressBarArgs>;

export default meta;
type Story = StoryObj<OSSProgressBarArgs>;

export const Usage: Story = {};
