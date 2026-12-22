import { hbs } from 'ember-cli-htmlbars';

import OSSTip from './tip.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
    <OSS::Tip
      @label={{this.label}}
      @active={{this.active}}
      @icon={{this.icon}}
      @important={{this.important}}
      @size={{this.size}}
    />
  `,
  context: args
});

const defaultArgs = {
  label: 'Label',
  active: false,
  icon: 'fa-handshake',
  important: false,
  size: 'sm'
};

export default {
  title: 'Components/OSS::Tip',
  component: OSSTip,
  render: DefaultUsageTemplate,
  args: defaultArgs,
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-14316'
    }
  }
};

const CustomContentTemplate = (args) => ({
  template: hbs`
    <OSS::Tip
      @label={{this.label}}
      @active={{this.active}}
      @important={{this.important}}
      @size={{this.size}}
    >
      <:custom-icon><div class="fflag fflag-FR ff-sm ff-round" /></:custom-icon>
    </OSS::Tip>
  `,
  context: args
});

export const Default = {};

export const CustomContent = {
  render: CustomContentTemplate
};
