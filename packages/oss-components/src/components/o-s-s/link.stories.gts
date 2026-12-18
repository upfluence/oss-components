import { hbs } from 'ember-cli-htmlbars';
import type { Meta, StoryObj } from 'ember-storybook';

import OSSLink, { type OSSLinkArgs } from './link.ts';

const Template = (args: OSSLinkArgs) => ({
  template: hbs`
      <OSS::Link @icon={{this.icon}} @label={{this.label}} @transitionTo={{this.transitionTo}} @link={{this.link}} />
  `,
  context: args
});

const defaultArgs: Partial<OSSLinkArgs> = {
  icon: 'far fa-link',
  label: 'I am link',
  transitionTo: undefined,
  link: {
    href: 'https://www.google.fr',
    target: '_blank'
  }
};

const meta = {
  title: 'Components/OSS::Link',
  component: OSSLink,
  render: Template,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: 'A button component used to target external content.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1142-1257&p=f&t=pVIlyZlo6oyvIQxs-0'
    }
  }
} satisfies Meta<OSSLinkArgs>;

export default meta;
type Story = StoryObj<OSSLinkArgs>;

export const BasicUsage: Story = {};
