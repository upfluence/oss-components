import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSAccessPanel from './access-panel.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
    <div style="width: 350px; background-color: var(--color-gray-50); padding: var(--spacing-px-24);">
      <OSS::AccessPanel
        @records={{this.records}}
        @initialLoad={{this.initialLoad}}
        @loading={{this.loading}}
        @onBottomReached={{this.onBottomReached}}
        @onClose={{this.onClose}}
        @onSearch={{this.onSearch}}
      />
    </div>
  `,
  context: args
});

const defaultArgs = {
  records: [{ label: 'foo' }, { label: 'bar' }],
  initialLoad: false,
  loading: false,
  filtered: undefined,
  onBottomReached: fn(),
  onClose: fn(),
  onSearch: fn()
};

export default {
  title: 'Components/OSS::AccessPanel',
  component: OSSAccessPanel,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'A panel component used to display a searchable and scrollable list of records, with optional loading and empty states.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1475-10417&p=f&t=4fMFcsVGXOxOKmLh-0'
    }
  }
};

const CustomContentTemplate = (args) => ({
  template: hbs`
    <div style="width: 350px; background-color: var(--color-gray-50); padding: var(--spacing-px-24);">
      <OSS::AccessPanel
        @records={{this.records}}
        @initialLoad={{this.initialLoad}}
        @loading={{this.loading}}
        @onBottomReached={{this.onBottomReached}}
        @onClose={{this.onClose}}
        @onSearch={{this.onSearch}}
      >
        <:header>Header</:header>
        <:empty-state>Empty state</:empty-state>
        <:columns>Columns</:columns>
        <:no-results>No results</:no-results>
        <:row as |record|>{{record.label}}</:row>
      </OSS::AccessPanel>
    </div>
  `,
  context: args
});

const CustomLoadingStatesTemplate = (args) => ({
  template: hbs`
    <div style="width: 350px; background-color: var(--color-gray-50); padding: var(--spacing-px-24);">
      <OSS::AccessPanel
        @records={{this.records}}
        @initialLoad={{this.initialLoad}}
        @loading={{this.loading}}
        @onBottomReached={{this.onBottomReached}}
        @onClose={{this.onClose}}
        @onSearch={{this.onSearch}}
      >
        <:header>Header</:header>
        <:empty-state>Empty state</:empty-state>
        <:columns>Columns</:columns>
        <:no-results>No results</:no-results>
        <:row as |record|>{{record.label}}</:row>
        <:row-skeleton>Loading...</:row-skeleton>
      </OSS::AccessPanel>
    </div>
  `,
  context: args
});

export const BasicUsage = {};

export const CustomContent = {
  render: CustomContentTemplate
};

export const SearchDisabled = {
  args: {
    onSearch: undefined
  }
};

export const LoadingState = {
  args: {
    loading: true,
    initialLoad: false
  }
};

export const CustomLoadingState = {
  render: CustomLoadingStatesTemplate,

  args: {
    loading: true,
    initialLoad: false
  }
};
