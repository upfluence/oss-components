import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSOnboardingState, { type OSSOnboardingStateArgs } from './onboarding-state.ts';

const Template = (args: OSSOnboardingStateArgs) => ({
  template: hbs`
    <div class="fx-row" style="width:600px" >
      <OSS::OnboardingState
        @title={{this.title}}
        @subtitle={{this.subtitle}}
        @imageUrl={{this.imageUrl}}
      >
        <:actions>
          <OSS::Button @icon="fa-plus" @label="Start setup" @skin="primary" />
          <OSS::Button @label="Learn more" />
        </:actions>
        <:tag>
          <OSS::Tag @label="New" @icon="fa-sparkles" @skin="primary" />
        </:tag>
      </OSS::OnboardingState>
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSOnboardingStateArgs> = {
  title: 'Welcome to OSS',
  subtitle: 'Get started by following the steps below.',
  imageUrl: '/@upfluence/oss-components/assets/images/no-image.svg'
};

const meta = {
  title: 'Components/OSS::OnboardingState',
  component: OSSOnboardingState,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'The OSS::OnboardingState component is used to display an onboarding state with a customizable title, subtitle, and illustration. The buttons should to be defined in the actions named-block.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=9926-25556&t=MXQv8vcSqK6Jaxfy-4'
    }
  }
} satisfies Meta<OSSOnboardingStateArgs>;

export default meta;
type Story = StoryObj<OSSOnboardingStateArgs>;

export const Default: Story = {};
