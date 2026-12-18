import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSSmartFeedback, { type OSSSmartFeedbackArgs } from './feedback.ts';

const Template = (args: OSSSmartFeedbackArgs) => ({
  template: hbs`
    <div class="bg-color-white padding-px-6">
      <OSS::Smart::Feedback
        @loading={{this.loading}}
        @collapsible={{this.collapsible}}
        @content={{this.content}}
        @error={{this.error}}
      />
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSSmartFeedbackArgs> = {
  loading: false,
  collapsible: true,
  content: [{ text: 'This is feedback content.' }],
  error: null
};

const meta = {
  title: 'Components/OSS::Smart::Feedback',
  component: OSSSmartFeedback,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'Component used to display feedback with optional loading skeletons, structured content, error state and collapse behavior.'
      },
      iframeHeight: 250
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/IuFBmVBSUpaDxFVQFJ3P6y/%F0%9F%94%B2-Define-Jaice-bubble-patterns?node-id=21647-1142'
    }
  }
} satisfies Meta<OSSSmartFeedbackArgs>;

export default meta;
type Story = StoryObj<OSSSmartFeedbackArgs>;

export const Default: Story = {};

export const WithSections: Story = {
  args: {
    content: [
      { title: 'Risk Summary', text: 'This influencer has a low risk profile.' },
      { title: '💡 Why these filters?', bullets: ['Follower count', 'Engagement rate', 'Content category'] }
    ]
  }
};

export const Loading: Story = {
  args: {
    loading: true,
    content: []
  }
};

export const WithError: Story = {
  args: {
    content: [],
    error: {
      title: 'Summary could not be generated, please, retry.',
      onRetry: () => {}
    }
  }
};
