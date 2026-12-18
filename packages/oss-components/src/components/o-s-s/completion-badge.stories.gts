import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSCompletionBadge, { type OSSCompletionBadgeArgs } from './completion-badge.ts';

const SizeTypes = ['sm', 'md', 'lg'];
const SkinTypes = [
  'primary',
  'success',
  'alert',
  'error',
  'xtd-cyan',
  'xtd-orange',
  'xtd-yellow',
  'xtd-lime',
  'xtd-blue',
  'xtd-violet',
  'xtd-smart'
];

const Template = (args: OSSCompletionBadgeArgs) => ({
  template: hbs`
    <OSS::CompletionBadge @progress={{this.progress}} @image={{this.image}} @icon={{this.icon}} @text={{this.text}}
                          @flag={{this.flag}} @size={{this.size}} @skin={{this.skin}} @plain={{this.plain}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSCompletionBadgeArgs> = {
  progress: 42,
  size: 'md',
  icon: undefined,
  image: undefined,
  text: undefined,
  plain: false,
  skin: undefined
};

const meta = {
  title: 'Components/OSS::CompletionBadge',
  component: OSSCompletionBadge,
  render: Template,
  args: defaultArgs,
  // Docgen doesn't read components that extend another OSS component yet, so the args are documented here.
  argTypes: {
    size: {
      description: 'Adjust the size of the badge',
      table: {
        type: {
          summary: SizeTypes.join('|')
        },
        defaultValue: { summary: 'md' }
      },
      options: SizeTypes,
      control: { type: 'select' }
    },
    skin: {
      description: 'Adjust the skin of the badge',
      table: {
        type: {
          summary: SkinTypes.join('|')
        },
        defaultValue: { summary: 'undefined' }
      },
      options: SkinTypes,
      control: { type: 'select' }
    },
    plain: {
      description: 'Displays the badge with a plain background',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' }
      },
      control: {
        type: 'boolean'
      }
    },
    icon: {
      description: 'Font Awesome class, for example: far fa-envelope-open',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    image: {
      description: 'URL of an image',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    text: {
      description: 'Text to display inside the badge',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    progress: {
      description: 'Progress percentage to display around the badge',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0' }
      },
      control: { type: 'number' }
    }
  },
  parameters: {
    docs: {
      description: {
        component:
          'A badge component that displays a progress ring around the badge content. It can be used to indicate completion status or progress of a task.'
      }
    }
  }
} satisfies Meta<OSSCompletionBadgeArgs>;

export default meta;
type Story = StoryObj<OSSCompletionBadgeArgs>;

export const WithIcon: Story = {
  args: {
    icon: 'fas fa-volume-up'
  }
};

export const WithImage: Story = {
  args: {
    image: '/@upfluence/oss-components/assets/images/no-image.svg'
  }
};

export const WithText: Story = {
  args: {
    text: '2x'
  }
};
