import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSIllustration, { type OSSIllustrationArgs } from './illustration.ts';

const Template = (args: OSSIllustrationArgs) => ({
  template: hbs`
    <OSS::Illustration @src={{this.src}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSIllustrationArgs> = {
  src: '/@upfluence/oss-components/assets/images/no-records.svg'
};

const meta = {
  title: 'Components/OSS::Illustration',
  component: OSSIllustration,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A component that loads/diplays svg files'
      }
    }
  }
} satisfies Meta<OSSIllustrationArgs>;

export default meta;
type Story = StoryObj<OSSIllustrationArgs>;

export const Default: Story = {};
