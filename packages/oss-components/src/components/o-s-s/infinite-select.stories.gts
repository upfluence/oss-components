import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSInfiniteSelect from './infinite-select.ts';

const FAKE_DATA = [
  { superhero: 'Batman', characters: 'Bruce Wayne' },
  { superhero: 'Superman', characters: 'Kal-El' },
  { superhero: 'Green Arrow', characters: 'Oliver Queen' },
  { superhero: 'Wonder Woman', characters: 'Princess Diana' },
  { superhero: 'Martian Manhunter', characters: 'Martian Manhunter' },
  { superhero: 'Robin/Nightwing', characters: 'Dick Grayson' },
  { superhero: 'Spider Man', characters: 'Peter Parker' }
];

const Template = (args) => ({
  template: hbs`
      <OSS::InfiniteSelect
        @items={{this.items}} @itemLabel={{this.itemLabel}} @searchEnabled={{this.searchEnabled}} @onSearch={{this.onSearch}}
        @searchPlaceholder={{this.searchPlaceholder}} @onSelect={{this.onSelect}} @loading={{this.loading}}
        @loadingMore={{this.loadingMore}} @inline={{this.inline}} @onBottomReached={{this.onBottomReached}}
        @skin={{this.skin}} @didRender={{this.didRender}} @enableKeyboard={{this.enableKeyboard}} @action={{this.action}}
        @autoFocus={{this.autoFocus}} @groups={{this.groups}} class="upf-align--absolute-center"/>
  `,
  context: args
});

const defaultArgs = {
  items: FAKE_DATA,
  itemLabel: 'superhero',
  searchEnabled: true,
  searchPlaceholder: 'My Placeholder...',
  loading: false,
  loadingMore: false,
  inline: false,
  enableKeyboard: true,
  autoFocus: true,
  skin: 'default',
  action: {
    skin: 'tertiary',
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

export default {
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
};

const OptionBlockTemplate = (args) => ({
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

export const Default = {};

export const WithOptionBlock = {
  render: OptionBlockTemplate
};

export const EmptyState = {
  args: {
    items: []
  }
};

export const WithGroupsBlock = {
  args: {
    items: FAKE_DATA.map((item, index) => ({
      ...item,
      groupKey: index % 2 === 0 ? 'Group A' : 'Group B'
    }))
  }
};

export const WithGroupHeaders = {
  args: {
    ...WithGroupsBlock.args,
    groups: {
      'Group A': {
        title: 'Group A',
        icon: 'fa-bolt',
        link: { label: 'Learn', icon: 'far fa-book-open', onClick: fn() }
      },
      'Group B': { title: 'Group B', icon: 'fa-pen' }
    }
  }
};
