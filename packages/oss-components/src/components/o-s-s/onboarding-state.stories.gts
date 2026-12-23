import { hbs } from 'ember-cli-htmlbars';

import OSSOnboardingState from './onboarding-state.ts';

const Template = (args) => ({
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

const defaultArgs = {
  title: 'Welcome to OSS',
  subtitle: 'Get started by following the steps below.',
  imageUrl: '/@upfluence/oss-components/assets/images/no-image.svg'
};

export default {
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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-12504'
    }
  }
};

export const Default = {};
