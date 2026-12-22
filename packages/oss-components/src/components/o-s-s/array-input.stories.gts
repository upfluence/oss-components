import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSArrayInput from './array-input.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`<div style="display: flex; justify-content: center">
      <OSS::ArrayInput @values={{this.values}} @onChange={{this.onChange}} @placeholder={{this.placeholder}} @validator={{this.validator}}
                       @disabled={{this.disabled}} @errorMessage={{this.errorMessage}} />
    </div>
  `,
  context: args
});

export default {
  title: 'Components/OSS::ArrayInput',
  component: OSSArrayInput,
  render: DefaultUsageTemplate,
  parameters: {
    docs: {
      description: {
        component:
          'A component for adding and removing items from an array in an input. It can be used for instance in a CC/BCC component.'
      },
      iframeHeight: 100
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=3-8245'
    }
  }
};

export const BasicUsage = {
  args: {
    values: ['Iron Man', 'Thor', 'Loki', 'Hulk'],
    placeholder: 'Enter a super hero name',
    errorMessage: '',
    disabled: false,
    onChange: fn(),
    validator: fn()
  }
};
