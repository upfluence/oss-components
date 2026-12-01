import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import { LOGO_COLORS, LOGO_ICONS } from '@upfluence/oss-components/utils/logo-config';

import OSSSmartImmersiveLogo from './logo.ts';

const Template = ({ iconName, iconColor, ...rest }) => {
  const icon = iconName && iconColor ? `${iconName}:${iconColor}` : undefined;

  return {
    template: hbs`
        <OSS::Smart::Immersive::Logo
          @icon={{this.icon}}
          @url={{this.url}}
          @editable={{this.editable}}
          @loading={{this.loading}}
          @size={{this.size}}
          @hasError={{this.hasError}}
          @onEdit={{this.onEdit}}
        />
    `,
    context: {
      ...rest,
      icon
    }
  };
};

const defaultArgs = {
  iconName: 'rabbit',
  iconColor: 'orange',
  url: undefined,
  editable: false,
  loading: false,
  size: 'md',
  hasError: false,
  onEdit: fn()
};

export default {
  title: 'Components/OSS::Smart::Immersive::Logo',
  component: OSSSmartImmersiveLogo,
  render: Template,
  args: defaultArgs,
  argTypes: {
    // Built from `iconName` and `iconColor` below.
    icon: { control: false },
    iconName: {
      name: 'Icon Name',
      description: 'Name of the icon to display, concatenated with iconColor to form "iconName:iconColor"',
      control: {
        type: 'select',
        options: LOGO_ICONS
      },
      table: { category: '@icon' }
    },
    iconColor: {
      name: 'Icon Color',
      description: 'Color of the icon to display, concatenated with iconName to form "iconName:iconColor"',
      control: {
        type: 'select',
        options: LOGO_COLORS
      },
      table: { category: '@icon' }
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'Smart immersive logo component which supports icon or image display and editable overlay.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=12107-30401&t=YjH2opXU05NndeSa-0'
    }
  }
};

export const Default = {};

export const Editable = {
  args: {
    editable: true
  }
};

export const ImageMode = {
  args: {
    url: 'https://example.com/logo.png'
  }
};

export const LoadingState = {
  args: {
    loading: true
  }
};

export const OversizeState = {
  args: {
    oversize: true
  }
};
