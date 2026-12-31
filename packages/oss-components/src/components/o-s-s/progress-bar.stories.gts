import { hbs } from 'ember-cli-htmlbars';

import OSSProgressBar from './progress-bar.ts';

const BasicUsageTemplate = (args) => ({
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

const defaultArgs = {
  value: 30,
  label: 'Hello',
  displayValue: true,
  coloredBackground: false,
  secondarySkin: undefined,
  skins: undefined
};

export default {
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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-12823'
    }
  }
};

export const Usage = {};
