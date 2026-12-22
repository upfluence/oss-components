import { hbs } from 'ember-cli-htmlbars';

import OSSScrollableBar from './scrollable-bar.ts';

const Template = (args) => ({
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

const defaultArgs = {
  buttonStyle: undefined,
  shadowColor: undefined
};

export default {
  title: 'Components/OSS::ScrollableBar',
  component: OSSScrollableBar,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'Container which automatically handles horizontal scroll behavior with left and right buttons'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-16374'
    }
  }
};

export const BasicUsage = {};
