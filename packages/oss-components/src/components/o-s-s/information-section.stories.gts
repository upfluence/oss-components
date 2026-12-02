import { hbs } from 'ember-cli-htmlbars';

import OSSInformationSection from './information-section.ts';

const Template = (args) => ({
  template: hbs`
    <OSS::InformationSection
      @title={{this.title}}
      @badgeIcon={{this.badgeIcon}}
      @imageUrl={{this.imageUrl}}
      @subtitle={{this.subtitle}}
      @plain={{this.plain}}
    />
  `,
  context: args
});

const defaultArgs = {
  title: 'Title',
  subtitle: 'Subtitle',
  imageUrl: '/assets/images/upfluence-white-logo.svg',
  badgeIcon: 'fa-pen',
  plain: true
};

export default {
  title: 'Components/OSS::InformationSection',
  component: OSSInformationSection,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'A component that renders a banner with a header and content section for displaying data. The header can include a badge, title, subtitle, and optional action buttons.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=9149-53222&t=MXQv8vcSqK6Jaxfy-0'
    }
  }
};

const BadgeBlockTemplate = (args) => ({
  template: hbs`
    <OSS::InformationSection
      @title={{this.title}}
      @badgeIcon={{this.badgeIcon}}
      @subtitle={{this.subtitle}}
      @plain={{this.plain}}
    >
      <:badge>
        <span>Custom Badge Content</span>
      </:badge>
    </OSS::InformationSection>
  `,
  context: args
});

const ActionBlockTemplate = (args) => ({
  template: hbs`
    <OSS::InformationSection
      @title={{this.title}}
      @badgeIcon={{this.badgeIcon}}
      @subtitle={{this.subtitle}}
      @plain={{this.plain}}
    >
      <:action>
        <div class="fx-row fx-gap-px-6">
          <OSS::Tag @label="Hello" @skin="primary" />
          <OSS::Button @size="sm" @label="Action Button"/>
        </div>
      </:action>
    </OSS::InformationSection>
  `,
  context: args
});

const ContentBlockTemplate = (args) => ({
  template: hbs`
    <OSS::InformationSection
      @title={{this.title}}
      @badgeIcon={{this.badgeIcon}}
      @subtitle={{this.subtitle}}
      @plain={{this.plain}}
    >
      <:content>
        <div>
          <p>Detailed custom content goes here.</p>
        </div>
      </:content>
    </OSS::InformationSection>
  `,
  context: args
});

export const Default = {};

export const WithCustomBadge = {
  render: BadgeBlockTemplate
};

export const WithCustomAction = {
  render: ActionBlockTemplate
};

export const WithCustomContent = {
  render: ContentBlockTemplate
};
