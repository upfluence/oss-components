import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSAttributesPanel, { type OSSAttributesPanelArgs } from './attributes-panel.ts';

const DefaultUsageTemplate = (args: OSSAttributesPanelArgs) => ({
  template: hbs`
    <div style="width: 350px; background-color: var(--color-gray-50); padding: var(--spacing-px-24);">
      <OSS::AttributesPanel @title={{this.title}} @icon={{this.icon}} @onSave={{this.onSave}}
                            @onCancel={{this.onCancel}} @onEdit={{this.onEdit}} @isSaveDisabled={{this.isSaveDisabled}}
                            @customEditIcon={{this.customEditIcon}} @initialMode={{this.initialMode}}>
          <:view-mode>
            View mode
          </:view-mode>
          <:edition-mode>
            Edition mode
          </:edition-mode>
        </OSS::AttributesPanel>
      </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSAttributesPanelArgs> = {
  title: 'Title',
  icon: 'fa-laptop-code',
  isSaveDisabled: false,
  customEditIcon: 'fa-pen',
  initialMode: 'view',
  onSave: fn(),
  onCancel: fn(),
  onEdit: fn()
};

const meta = {
  title: 'Components/OSS::AttributesPanel',
  component: OSSAttributesPanel,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'A component meant to display OSS::Attributes. It has 2 modes: a view panel where information will be read-only and an edit mode where the information will be editable.'
      }
    }
  }
} satisfies Meta<OSSAttributesPanelArgs>;

export default meta;
type Story = StoryObj<OSSAttributesPanelArgs>;

const WithContextualActionTemplate = (args: OSSAttributesPanelArgs) => ({
  template: hbs`
    <div style="width: 350px; background-color: var(--color-gray-50); padding: var(--spacing-px-24);">
      <OSS::AttributesPanel @title={{this.title}} @icon={{this.icon}} @onSave={{this.onSave}}
                            @onCancel={{this.onCancel}} @onEdit={{this.onEdit}} @isSaveDisabled={{this.isSaveDisabled}}
                            @customEditIcon={{this.customEditIcon}} @initialMode={{this.initialMode}}>
          <:contextual-action>
            <OSS::Button @icon="fa-plus" @square={{true}} />
          </:contextual-action>
          <:view-mode>
            View mode
          </:view-mode>
          <:edition-mode>
            Edition mode
          </:edition-mode>
        </OSS::AttributesPanel>
      </div>
  `,
  context: args
});

export const BasicUsage: Story = {};

export const WithContextualAction: Story = {
  render: WithContextualActionTemplate
};
