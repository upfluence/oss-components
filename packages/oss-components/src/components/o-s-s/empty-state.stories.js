import { hbs } from 'ember-cli-htmlbars';

const Template = (args) => ({
  template: hbs`<OSS::EmptyState @badgeIcon={{this.badgeIcon}} @title={{this.title}} @subtitle={{this.subtitle}} @size={{this.size}} />`,
  context: args
});

const defaultArgs = {
  badgeIcon: 'fa-thumbs-up',
  title: 'Empty State Title',
  subtitle: 'Additional information here',
  size: 'md'
};

export default {
  title: 'Components/OSS::EmptyState',
  component: 'empty state',
  render: Template,
  args: defaultArgs,
  argTypes: {
    badgeIcon: {
      description: 'A font-awesome icon to be displayed in a badge',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    title: {
      description: 'A title displayed below the icon or badge when the title named block is not provided',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    subtitle: {
      description: 'A subtitle displayed under the title in the component',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    size: {
      description: 'The size of the state',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'select' },
      options: ['sm', 'md']
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'A component used when there is nothing to display on a page'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=4110-3753&t=JuSMzlMX9VPAFjWU-4'
    }
  }
};

const ImageTemplate = (args) => ({
  template: hbs`<OSS::EmptyState @badgeIcon={{this.badgeIcon}} @title={{this.title}} @subtitle={{this.subtitle}} @size={{this.size}}>
    <:image>
      <OSS::Illustration @src="/@upfluence/oss-components/assets/images/no-records.svg" />
    </:image>
  </OSS::EmptyState>`,
  context: args
});

const ActionTemplate = (args) => ({
  template: hbs`<OSS::EmptyState @badgeIcon={{this.badgeIcon}} @title={{this.title}} @subtitle={{this.subtitle}} @size={{this.size}}>
    <:actions>
      <OSS::Button @label="Click me" />
    </:actions>
  </OSS::EmptyState>`,
  context: args
});

const TitleTemplate = (args) => ({
  template: hbs`<OSS::EmptyState @badgeIcon={{this.badgeIcon}} @subtitle={{this.subtitle}} @size={{this.size}}>
    <:title>
      <span>{{this.title}}</span>
    </:title>
  </OSS::EmptyState>`,
  context: args
});

export const Default = {};

export const UsageWithImage = {
  render: ImageTemplate
};

export const UsageWithActions = {
  render: ActionTemplate
};

export const UsageWithTitleBlock = {
  render: TitleTemplate
};
