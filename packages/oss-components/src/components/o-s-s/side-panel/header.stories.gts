import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSSidePanelHeader from './header.ts';

const BasicUsageTemplate = (args) => ({
  template: hbs`
    <div class="fx-row fx-xalign-center background-color-white" style={{"width: 480px; padding: 18px 24px;"}}>
      <OSS::SidePanel::Header @title={{this.title}} @onClose={{this.onClose}} @onReturn={{this.onReturn}} />
    </div>
  `,
  context: args
});

const defaultArgs = {
  title: 'Side panel header title',
  onClose: fn(),
  onReturn: fn()
};

export default {
  title: 'Components/OSS::SidePanel::Header',
  component: OSSSidePanelHeader,
  render: BasicUsageTemplate,
  args: defaultArgs,
  parameters: {
    docs: {
      description: {
        component: `A header for the side panel component.`
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/49e54sxFVAcmorjazl967B/OSS-core-components?node-id=6-16576'
    }
  }
};

export const Usage = {};
