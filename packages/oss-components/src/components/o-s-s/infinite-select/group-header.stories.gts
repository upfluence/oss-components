import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSInfiniteSelectGroupHeader from './group-header.ts';

const Template = (args) => ({
  template: hbs`
    <div style="width: 250px; background-color: #ffff;">
      <OSS::InfiniteSelect::GroupHeader @title={{this.title}} @icon={{this.icon}} @link={{this.link}} />
    </div>
  `,
  context: args
});

const defaultArgs = {
  title: 'Title',
  icon: undefined,
  link: undefined
};

export default {
  title: 'Components/OSS::InfiniteSelect::GroupHeader',
  component: OSSInfiniteSelectGroupHeader,
  render: Template,
  args: defaultArgs,
  argTypes: {
    title: { control: 'text', table: { type: { summary: 'string | SafeString' } } }
  },
  parameters: {
    docs: {
      description: {
        component:
          'The header displayed above the items of a group in an infinite select. OSS::InfiniteSelect renders it for each entry of its `@groups` argument. Use it directly only to display the title of a group outside of the list, for example when the group is empty.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/vKBpKKpFrHeRQMfCYL3CmM/?node-id=19645-478103'
    }
  }
};

export const BasicUsage = {};

export const WithIcon = {
  args: {
    icon: 'fa-bolt'
  }
};

export const WithLink = {
  args: {
    icon: 'fa-bolt',
    link: { label: 'Learn', icon: 'far fa-book-open', onClick: fn() }
  }
};
