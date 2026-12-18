import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';
import { fn } from 'storybook/test';

import OSSArrayInput, { type OSSArrayInputArgs } from './array-input.ts';

const DefaultUsageTemplate = (args: OSSArrayInputArgs) => ({
  template: hbs`<div style="display: flex; justify-content: center">
      <OSS::ArrayInput @values={{this.values}} @onChange={{this.onChange}} @placeholder={{this.placeholder}} @validator={{this.validator}}
                       @disabled={{this.disabled}} @errorMessage={{this.errorMessage}} />
    </div>
  `,
  context: args
});

const meta = {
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
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-231391&t=4fMFcsVGXOxOKmLh-4'
    }
  }
} satisfies Meta<OSSArrayInputArgs>;

export default meta;
type Story = StoryObj<OSSArrayInputArgs>;

export const BasicUsage: Story = {
  args: {
    values: ['Iron Man', 'Thor', 'Loki', 'Hulk'],
    placeholder: 'Enter a super hero name',
    errorMessage: '',
    disabled: false,
    onChange: fn(),
    validator: fn()
  }
};
