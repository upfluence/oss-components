import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSAnchor, { type OSSAnchorArgs } from './anchor.ts';

const DefaultUsageTemplate = (args: OSSAnchorArgs) => ({
  template: hbs`<div style="display: flex; justify-content: center">
      <OSS::Anchor @link={{this.link}} @noopener={{this.noopener}} @noreferrer={{this.noreferrer}}>link</OSS::Anchor>
    </div>
  `,
  context: args
});

const meta = {
  title: 'Components/OSS::Anchor',
  component: OSSAnchor,
  render: DefaultUsageTemplate,
  parameters: {
    docs: {
      description: {
        component:
          'A component to automaticaly wrap link into an anchor element or a LinkTo helper based on application router knowledge.'
      },
      iframeHeight: 100
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1142-1257&p=f&t=4fMFcsVGXOxOKmLh-0'
    }
  }
} satisfies Meta<OSSAnchorArgs>;

export default meta;
type Story = StoryObj<OSSAnchorArgs>;

export const BasicUsage: Story = {
  args: {
    link: 'https://www.upfluence.com',
    disableAutoActive: false,
    noopener: true,
    noreferrer: true
  }
};
