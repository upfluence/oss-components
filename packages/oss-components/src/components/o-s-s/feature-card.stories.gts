import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSFeatureCard, { type OSSFeatureCardArgs } from './feature-card.ts';

const Template = (args: OSSFeatureCardArgs) => ({
  template: hbs`
    <OSS::FeatureCard
      @title={{this.title}}
      @description={{this.description}}
      @image={{this.image}}
      @colorVariant={{this.colorVariant}}
      @shadowVariant={{this.shadowVariant}}
    />
  `,
  context: args
});

const defaultArgs: Partial<OSSFeatureCardArgs> = {
  title: 'Audience & content insights',
  description: 'Pull demographics and media performance into your BI to target smarter and report faster.',
  image: {
    src: '/@upfluence/oss-components/assets/images/no-image.svg',
    alt: 'No image illustration'
  },
  colorVariant: 'violet',
  shadowVariant: 'lg'
};

const meta = {
  title: 'Components/OSS::FeatureCard',
  component: OSSFeatureCard,
  argTypes: {
    // Docgen reads intl and SafeString args as `any`, which gets an object control.
    title: { control: 'text', table: { type: { summary: 'string | SafeString' } } },
    description: { control: 'text', table: { type: { summary: 'string | SafeString' } } }
  },
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Displays a card with title, description and illustration. It includes color and shadow variants.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=11260-16590&p=f&t=MXQv8vcSqK6Jaxfy-0'
    }
  }
} satisfies Meta<OSSFeatureCardArgs>;

export default meta;
type Story = StoryObj<OSSFeatureCardArgs>;

export const Default: Story = {};
