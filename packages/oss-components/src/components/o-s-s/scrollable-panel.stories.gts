import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSScrollablePanel, { type OSSScrollablePanelArgs } from './scrollable-panel.ts';

const Template = (args: OSSScrollablePanelArgs) => ({
  template: hbs`
    <div style="height:200px; width: 300px; background-color: white; " >
      <OSS::ScrollablePanel @plain={{this.plain}}
                            @disableShadows={{this.disableShadows}}
                            @onBottomReached={{this.onBottomReached}}
                            @hideScrollbar={{this.hideScrollbar}}
                            @horizontal={{this.horizontal}}
                            @offset={{this.offset}} >
        <div class="fx-col fx-gap-px-12 padding-px-12">
          <div class="background-color-gray-200" style="height: 50px; width: 100%;" />
          <div class="background-color-gray-200" style="height: 50px; width: 100%;" />
          <div class="background-color-gray-200" style="height: 50px; width: 100%;" />
          <div class="background-color-gray-200" style="height: 50px; width: 100%;" />
          <div class="background-color-gray-200" style="height: 50px; width: 100%;" />
        </div>
      </OSS::ScrollablePanel>
    </div>
  `,

  context: args
});

const defaultArgs: Partial<OSSScrollablePanelArgs> = {
  plain: false,
  disableShadows: false,
  hideScrollbar: false,
  offset: 0,
  onBottomReached: fn()
};

const meta = {
  title: 'Components/OSS::ScrollablePanel',
  component: OSSScrollablePanel,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Container which automatically handle scroll behavior with top and bottom shadow'
      }
    }
  }
} satisfies Meta<OSSScrollablePanelArgs>;

export default meta;
type Story = StoryObj<OSSScrollablePanelArgs>;

const TemplateHorizontal = (args: OSSScrollablePanelArgs) => ({
  template: hbs`
    <div style="height:70px; width: 300px; background-color: white; " >
      <OSS::ScrollablePanel @plain={{this.plain}}
                            @disableShadows={{this.disableShadows}}
                            @onBottomReached={{this.onBottomReached}}
                            @hideScrollbar={{this.hideScrollbar}}
                            @horizontal={{this.horizontal}}
                            @offset={{this.offset}} >
        <div class="fx-row fx-gap-px-12 padding-px-12" style="width: fit-content">
          <div class="background-color-gray-200" style="height: 50px; width: 100px;" />
          <div class="background-color-gray-200" style="height: 50px; width: 100px;" />
          <div class="background-color-gray-200" style="height: 50px; width: 100px;" />
          <div class="background-color-gray-200" style="height: 50px; width: 100px;" />
          <div class="background-color-gray-200" style="height: 50px; width: 100px;" />
        </div>
      </OSS::ScrollablePanel>
    </div>
  `,

  context: args
});

export const BasicUsage: Story = {
  argTypes: {
    horizontal: {
      description:
        'When horizontal is true, left & rights shadows are displayed instead of top & bottom (Use with fx-row see `Horizontal Usage` story)',
      control: false
    }
  }
};

export const HorizontalUsage: Story = {
  render: TemplateHorizontal,
  args: {
    horizontal: true
  }
};
