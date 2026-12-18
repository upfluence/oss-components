import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSBanner, { type OSSBannerArgs } from './banner.ts';

const Template = (args: OSSBannerArgs) => ({
  template: hbs`
      <OSS::Banner @title={{this.title}} @subtitle={{this.subtitle}} @icon={{this.icon}} @plain={{this.plain}}
                   @image={{this.image}} @selected={{this.selected}} @disabled={{this.disabled}} @size={{this.size}}
                   @feedbackMessage={{this.feedbackMessage}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSBannerArgs> = {
  title: 'Content of the Title',
  subtitle: 'Content of the Subtitle',
  icon: undefined,
  image: undefined,
  plain: false,
  selected: false,
  disabled: false,
  feedbackMessage: undefined,
  size: undefined
};

const meta = {
  title: 'Components/OSS::Banner',
  component: OSSBanner,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A configurable Banner component. Can display a badge or an image, a title and a subtitle'
      },
      iframeHeight: 120
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6190&p=f&t=eK7N52oGFl9Y0IDC-0'
    }
  }
} satisfies Meta<OSSBannerArgs>;

export default meta;
type Story = StoryObj<OSSBannerArgs>;

const CustomTitleTemplate = (args: OSSBannerArgs) => ({
  template: hbs`
      <OSS::Banner @title={{this.title}} @subtitle={{this.subtitle}} @icon={{this.icon}} @plain={{this.plain}}
                   @image={{this.image}} @selected={{this.selected}} @disabled={{this.disabled}} @size={{this.size}}
                   @feedbackMessage={{this.feedbackMessage}}>
        <:title-suffix>
          <div class="fx-row fx-gap-px-6 fx-xalign-center">
            <OSS::Icon @icon="fa-users" /> <span class="font-color-gray-500">Custom title</span>
          </div>
        </:title-suffix>
      </OSS::Banner>
  `,
  context: args
});

const CustomIconTemplate = (args: OSSBannerArgs) => ({
  template: hbs`
      <OSS::Banner @title={{this.title}} @subtitle={{this.subtitle}} @icon={{this.icon}} @plain={{this.plain}}
                   @image={{this.image}} @selected={{this.selected}} @disabled={{this.disabled}} @size={{this.size}}
                   @feedbackMessage={{this.feedbackMessage}}>
        <:custom-icon>
          <OSS::Badge @icon="fas fa-check" />
        </:custom-icon>
      </OSS::Banner>
  `,
  context: args
});

const ActionTemplate = (args: OSSBannerArgs) => ({
  template: hbs`
      <OSS::Banner @title={{this.title}} @subtitle={{this.subtitle}} @icon={{this.icon}} @plain={{this.plain}}
                   @image={{this.image}} @selected={{this.selected}} @disabled={{this.disabled}} @size={{this.size}}
                   @feedbackMessage={{this.feedbackMessage}}>
        <:actions>
          <OSS::Button @label="Click me" />
        </:actions>
      </OSS::Banner>
  `,
  context: args
});

export const UsageWithIcon: Story = {
  args: {
    icon: 'fas fa-info-circle'
  }
};

export const UsageWithImage: Story = {
  args: {
    image:
      'https://thepressfree.com/wp-content/uploads/2021/11/Voici-pourquoi-Bruce-Banner-netait-plus-Smart-Hulk-dans-la-800x445.jpg'
  }
};

export const UsageWithCustomIcon: Story = {
  render: CustomIconTemplate
};

export const UsageWithActionsBlock: Story = {
  render: ActionTemplate
};

export const UsageWithCustomTitle: Story = {
  render: CustomTitleTemplate
};
