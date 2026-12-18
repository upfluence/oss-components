import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSMarketingBanner, { type OSSMarketingBannerArgs } from './banner.ts';

function getAllCSSColorAvailable() {
  const rootStyles = getComputedStyle(document.documentElement);

  return Array.from(rootStyles)
    .filter(
      (prop) =>
        prop.startsWith('--color-') &&
        !prop.includes('gradient') &&
        !prop.includes('accent') &&
        rootStyles.getPropertyValue(prop).trim().startsWith('#')
    )
    .sort();
}

const ColorOptions = getAllCSSColorAvailable();

type Args = OSSMarketingBannerArgs & NonNullable<OSSMarketingBannerArgs['options']>;

const BasicUsageTemplate = (args: Args) => ({
  template: hbs`
    <div style="width: 600px;">
      <OSS::Marketing::Banner
        @title={{this.title}}
        @subtitle={{this.subtitle}}
        @options={{hash
          primaryGradiantColor=this.primaryGradiantColor
          secondaryGradiantColor=this.secondaryGradiantColor
          backgroundGridDisplayed=this.backgroundGridDisplayed
          illustrationAlwaysVisible=this.illustrationAlwaysVisible
        }}
      />
    </div>
  `,
  context: args
});

const defaultArgs: Partial<Args> = {
  title: 'Welcome to Our Platform',
  subtitle: 'Discover powerful tools to grow your business',
  primaryGradiantColor: '--color-violet-100',
  secondaryGradiantColor: '--color-melon-100',
  backgroundGridDisplayed: true,
  illustrationAlwaysVisible: false
};

const meta = {
  title: 'Components/OSS::Marketing::Banner',
  component: OSSMarketingBanner,
  render: BasicUsageTemplate,
  args: defaultArgs,
  argTypes: {
    // Built from the `@options` story args below.
    options: { control: false },
    primaryGradiantColor: {
      description: 'CSS variable for the primary gradient color',
      table: {
        category: '@options',
        type: {
          summary: 'string'
        },
        defaultValue: { summary: '--color-violet-100' }
      },
      options: ColorOptions,
      control: { type: 'select' }
    },
    secondaryGradiantColor: {
      description: 'CSS variable for the secondary gradient color',
      table: {
        category: '@options',
        type: {
          summary: 'string'
        },
        defaultValue: { summary: '--color-melon-100' }
      },
      options: ColorOptions,
      control: { type: 'select' }
    },
    backgroundGridDisplayed: {
      description: 'Display the background grid pattern',
      table: {
        category: '@options',
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: 'true' }
      },
      control: { type: 'boolean' }
    },
    illustrationAlwaysVisible: {
      description: 'Makes the illustration always visible (not hidden on mobile)',
      table: {
        category: '@options',
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: 'false' }
      },
      control: { type: 'boolean' }
    }
  },
  parameters: {
    docs: {
      description: {
        component:
          'A marketing banner component with background gradients. Supports custom illustrations and action buttons via named blocks.'
      },
      iframeHeight: 250
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6190&p=f&t=eK7N52oGFl9Y0IDC-0'
    }
  }
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

const WithIllustrationTemplate = (args: Args) => ({
  template: hbs`
    <div style="width: 600px;">
      <OSS::Marketing::Banner
        @title={{this.title}}
        @subtitle={{this.subtitle}}
        @options={{hash
          primaryGradiantColor=this.primaryGradiantColor
          secondaryGradiantColor=this.secondaryGradiantColor
          illustrationAlwaysVisible=this.illustrationAlwaysVisible
        }}
      >
        <:illustration>
          <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 40px;">
            🚀
          </div>
        </:illustration>
      </OSS::Marketing::Banner>
    </div>
  `,
  context: args
});

const WithActionsTemplate = (args: Args) => ({
  template: hbs`
    <div style="width: 600px;">
      <OSS::Marketing::Banner
        @title={{this.title}}
        @subtitle={{this.subtitle}}
        @options={{hash
          primaryGradiantColor=this.primaryGradiantColor
          secondaryGradiantColor=this.secondaryGradiantColor
        }}
      >
        <:actions>
          <button class="upf-btn upf-btn--primary">Get Started</button>
        </:actions>
      </OSS::Marketing::Banner>
    </div>
  `,
  context: args
});

const CompleteExampleTemplate = (args: Args) => ({
  template: hbs`
    <div style="width: 600px;">
      <OSS::Marketing::Banner
        @title={{this.title}}
        @subtitle={{this.subtitle}}
        @options={{hash
          primaryGradiantColor=this.primaryGradiantColor
          secondaryGradiantColor=this.secondaryGradiantColor
          backgroundGridDisplayed=this.backgroundGridDisplayed
          illustrationAlwaysVisible=this.illustrationAlwaysVisible
        }}
      >
        <:illustration>
          <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 40px;">
            ✨
          </div>
        </:illustration>
        <:actions>
            <div class="fx-row fx-gap-px-6">
              <button class="upf-btn upf-btn--primary">Get Started</button>
              <button class="upf-btn upf-btn--secondary">Learn More</button>
            </div>
        </:actions>
      </OSS::Marketing::Banner>
    </div>
  `,
  context: args
});

const CompleteExampleTemplateSmallScreen = (args: Args) => ({
  template: hbs`
    <div style="width: 300px;">
      <OSS::Marketing::Banner
        @title={{this.title}}
        @subtitle={{this.subtitle}}
        @options={{hash
          primaryGradiantColor=this.primaryGradiantColor
          secondaryGradiantColor=this.secondaryGradiantColor
          backgroundGridDisplayed=this.backgroundGridDisplayed
          illustrationAlwaysVisible=this.illustrationAlwaysVisible
        }}
      >
        <:illustration>
          <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 40px;">
            ✨
          </div>
        </:illustration>
        <:actions>
            <div class="fx-row fx-1 fx-gap-px-6">
              <button class="fx-1 upf-btn upf-btn--primary">Get Started</button>
              <button class="fx-1 upf-btn upf-btn--secondary">Learn More</button>
            </div>
        </:actions>
      </OSS::Marketing::Banner>
    </div>
  `,
  context: args
});

export const BasicUsage: Story = {};

export const WithIllustration: Story = {
  render: WithIllustrationTemplate,

  args: {
    title: 'Launch Your Project',
    subtitle: 'Connect with your audience and achieve your goals'
  }
};

export const WithActions: Story = {
  render: WithActionsTemplate,

  args: {
    title: 'Ready to Get Started?',
    subtitle: 'Join thousands of users already using our platform'
  }
};

export const CompleteExample: Story = {
  render: CompleteExampleTemplate,

  args: {
    title: 'Transform Your Workflow',
    subtitle: 'Elevate your productivity with data-driven insights',
    primaryGradiantColor: '--color-cyan-100',
    secondaryGradiantColor: '--color-lime-100'
  }
};

export const CompleteExampleSmallScreen: Story = {
  render: CompleteExampleTemplateSmallScreen,

  args: {
    title: 'Transform Your Workflow',
    subtitle: 'Elevate your productivity with data-driven insights',
    primaryGradiantColor: '--color-cyan-100',
    secondaryGradiantColor: '--color-lime-100'
  }
};
