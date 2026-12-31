import { hbs } from 'ember-cli-htmlbars';

import OSSAttributeText from './text.ts';

const BasicUsageTemplate = (args) => ({
  template: hbs`
    <div style="padding: 12px; background: white">
      <OSS::Attribute::Text @value={{this.value}} @label={{this.label}} @tooltip={{this.tooltip}}
                            @copyable={{this.copyable}} />
    </div>
  `,
  context: args
});

const defaultArgs = {
  label: 'Label',
  value: 'Your copied value',
  copyable: true
};

export default {
  title: 'Components/OSS::Attribute::Text',
  component: OSSAttributeText,
  render: BasicUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component:
          'Member of the Attribute displays. The OSS::Attribute::Text is a component that displays a label, a value & a copy button when needed.'
      },
      iframeHeight: 150
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-10893'
    }
  }
};

export const Default = {};
