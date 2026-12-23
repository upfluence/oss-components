import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSAttributeRemovableText from './removable-text.ts';

const Template = (args) => ({
  template: hbs`
    <div style="padding: 12px; background: white">
      <OSS::Attribute::RemovableText @label={{this.label}} @value={{this.value}}
                                    @removeTooltip={{this.lockTooltip}} @onRemove={{this.onRemove}} />
    </div>
  `,
  context: args
});

const defaultArgs = {
  label: 'City',
  value: 'Paris',
  removeTooltip: undefined,
  onRemove: fn()
};

export default {
  title: 'Components/OSS::Attribute::RemovableText',
  component: OSSAttributeRemovableText,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'Member of the Attribute displays. The OSS::Attribute::RemovableText displays a label, a value and a remove icon on hover.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-10703'
    }
  }
};

export const Default = {};
