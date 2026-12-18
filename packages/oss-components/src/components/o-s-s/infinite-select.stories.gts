import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSInfiniteSelect, { type InfiniteSelectArgs } from './infinite-select.ts';

const FAKE_DATA = [
  { superhero: 'Batman', characters: 'Bruce Wayne', selected: false },
  { superhero: 'Superman', characters: 'Kal-El', selected: false },
  { superhero: 'Green Arrow', characters: 'Oliver Queen', selected: false },
  { superhero: 'Wonder Woman', characters: 'Princess Diana', selected: false },
  { superhero: 'Martian Manhunter', characters: 'Martian Manhunter', selected: false },
  { superhero: 'Robin/Nightwing', characters: 'Dick Grayson', selected: false },
  { superhero: 'Spider Man', characters: 'Peter Parker', selected: false }
];

const Template = (args: InfiniteSelectArgs) => ({
  template: hbs`
      <OSS::InfiniteSelect
        @items={{this.items}} @itemLabel={{this.itemLabel}} @searchEnabled={{this.searchEnabled}} @onSearch={{this.onSearch}}
        @searchPlaceholder={{this.searchPlaceholder}} @onSelect={{this.onSelect}} @loading={{this.loading}}
        @loadingMore={{this.loadingMore}} @inline={{this.inline}} @onBottomReached={{this.onBottomReached}}
        @skin={{this.skin}} @didRender={{this.didRender}} @enableKeyboard={{this.enableKeyboard}} @action={{this.action}}
        class="upf-align--absolute-center"/>
  `,
  context: args
});

const defaultArgs: Partial<InfiniteSelectArgs> = {
  items: FAKE_DATA,
  itemLabel: 'superhero',
  searchEnabled: true,
  searchPlaceholder: 'My Placeholder...',
  loading: false,
  loadingMore: false,
  inline: false,
  enableKeyboard: true,
  skin: 'default',
  action: {
    skin: 'default',
    label: 'Add Hero',
    icon: 'fa-plus',
    onClick: fn(),
    closeOnClick: true
  },
  onSelect: fn(),
  onSearch: fn(),
  onBottomReached: fn(),
  didRender: fn()
};

const meta = {
  title: 'Components/OSS::InfiniteSelect',
  component: OSSInfiniteSelect,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A configurable select component which features a search function and an infinite loader.'
      },
      iframeHeight: 275
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6188&p=f&t=AsdGbaychQPIaGnK-0'
    }
  }
} satisfies Meta<InfiniteSelectArgs>;

export default meta;
type Story = StoryObj<InfiniteSelectArgs>;

const OptionBlockTemplate = (args: InfiniteSelectArgs) => ({
  template: hbs`
    <OSS::InfiniteSelect
      @items={{this.items}} @itemLabel={{this.itemLabel}} @searchEnabled={{this.searchEnabled}} @onSearch={{this.onSearch}}
        @searchPlaceholder={{this.searchPlaceholder}} @onSelect={{this.onSelect}} @loading={{this.loading}}
        @loadingMore={{this.loadingMore}} @inline={{this.inline}} @onBottomReached={{this.onBottomReached}}
        @didRender={{this.didRender}} @enableKeyboard={{this.enableKeyboard}} class="upf-align--absolute-center">
      <:option as |opt|>
        {{opt.superhero}} (Alias: {{opt.characters}})
      </:option>
    </OSS::InfiniteSelect>
  `,
  context: args
});

export const Default: Story = {};

export const WithOptionBlock: Story = {
  render: OptionBlockTemplate
};

export const EmptyState: Story = {
  args: {
    items: []
  }
};

export const WithGroupsBlock: Story = {
  args: {
    items: FAKE_DATA.map((item, index) => ({
      ...item,
      groupKey: index % 2 === 0 ? 'Group A' : 'Group B'
    }))
  }
};
