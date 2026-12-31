import { hbs } from 'ember-cli-htmlbars';

import OSSLink from './link.ts';

const Template = (args) => ({
  template: hbs`
      <OSS::Link @icon={{this.icon}} @label={{this.label}} @transitionTo={{this.transitionTo}} @link={{this.link}} />
  `,
  context: args
});

const defaultArgs = {
  icon: 'far fa-link',
  label: 'I am link',
  transitionTo: undefined,
  link: {
    href: 'https://www.google.fr',
    target: '_blank'
  }
};

export default {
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
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-15634'
    }
  }
};

export const BasicUsage = {};
