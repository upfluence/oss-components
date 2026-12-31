import { hbs } from 'ember-cli-htmlbars';

import OSSCopy from './copy.ts';

const BasicUsageTemplate = (args) => ({
  template: hbs`
    <div class="fx-col">
      <OSS::Copy @value={{this.value}} @inline={{this.inline}} @icon={{this.icon}} @tooltip={{this.tooltip}} @animated={{this.animated}} />
    </div>`,
  context: args
});

const defaultArgs = {
  value: 'Your copied value',
  inline: false,
  icon: undefined,
  tooltip: undefined,
  animated: false
};

export default {
  title: 'Components/OSS::Copy',
  component: OSSCopy,
  render: BasicUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Button to copy value to the clipboard'
      },
      iframeHeight: 150
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-5710'
    }
  }
};

export const Default = {};
