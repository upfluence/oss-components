import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSScrollableBar, { type OSSScrollableBarArgs } from './scrollable-bar.ts';

const Template = (args: OSSScrollableBarArgs) => ({
  template: hbs`
    <div style="width: 300px; background-color: {{if (eq this.shadowColor 'white') 'white' 'var(--color-gray-50)'}};" >
      <OSS::ScrollableBar @buttonStyle={{this.buttonStyle}} @shadowColor={{this.shadowColor}}>
            <:content as |callbacks|>
              <div {{did-insert callbacks.setupFn}} {{will-destroy callbacks.teardownFn}}>All</div>
              <div {{did-insert callbacks.setupFn}} {{will-destroy callbacks.teardownFn}}>Replies</div>
              <div {{did-insert callbacks.setupFn}} {{will-destroy callbacks.teardownFn}}>Applications</div>
              <div {{did-insert callbacks.setupFn}} {{will-destroy callbacks.teardownFn}}>Emails</div>
              <div {{did-insert callbacks.setupFn}} {{will-destroy callbacks.teardownFn}}>Payments</div>
              <div {{did-insert callbacks.setupFn}} {{will-destroy callbacks.teardownFn}}>Applications2</div>
              <div {{did-insert callbacks.setupFn}} {{will-destroy callbacks.teardownFn}}>Emails2</div>
              <div {{did-insert callbacks.setupFn}} {{will-destroy callbacks.teardownFn}}>Payments2</div>
            </:content>
          </OSS::ScrollableBar>
    </div>
  `,
  context: args
});

const defaultArgs: Partial<OSSScrollableBarArgs> = {
  buttonStyle: undefined,
  shadowColor: undefined
};

const meta = {
  title: 'Components/OSS::ScrollableBar',
  component: OSSScrollableBar,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Container which automatically handles horizontal scroll behavior with left and right buttons'
      }
    }
  }
} satisfies Meta<OSSScrollableBarArgs>;

export default meta;
type Story = StoryObj<OSSScrollableBarArgs>;

export const BasicUsage: Story = {};
