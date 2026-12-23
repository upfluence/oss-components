import { hbs } from 'ember-cli-htmlbars';

import OSSStackContainer from './stack-container.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
    <OSS::StackContainer
      @direction={{this.direction}}
      @style={{this.style}}
      @pxMargin={{this.pxMargin}}
      @bringToFrontOnHover={{this.bringToFrontOnHover}}
      @subElementClass={{this.subElementClass}}
    >
      <div class="stack-item" style="border-radius: 8px; color: black; background-color: white; border: 1px solid blue">Item 1</div>
      <div class="stack-item" style="border-radius: 8px; color: black; background-color: pink; border: 1px solid blue">Item 2</div>
      <div class="stack-item" style="border-radius: 8px; color: black; background-color: yellow; border: 1px solid blue">Item 3</div>
    </OSS::StackContainer>
  `,
  context: args
});

const defaultArgs = {
  direction: 'row',
  style: 'under',
  pxMargin: '-6px',
  bringToFrontOnHover: false,
  subElementClass: undefined
};

export default {
  title: 'Components/OSS::StackContainer',
  component: OSSStackContainer,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'A stack container component that allows stacking elements in a row or column with customizable styles.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-16634'
    }
  }
};

export const BasicUsage = {};
