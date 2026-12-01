import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSInputContainer from './input-container.ts';

const DefaultUsageTemplate = (args) => ({
  template: hbs`
      <OSS::InputContainer @value={{this.value}} @disabled={{this.disabled}} @placeholder={{this.placeholder}} @type={{this.type}}
                           @feedbackMessage={{this.feedbackMessage}} @errorMessage={{this.errorMessage}} @onChange={{this.onChange}} @autocomplete={{this.autocomplete}} />
  `,
  context: args
});

export default {
  title: 'Components/OSS::InputContainer',
  component: OSSInputContainer,
  render: DefaultUsageTemplate,
  parameters: {
    docs: {
      description: {
        component: 'The OSS version of the input component. Configurable & skinable.'
      }
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=8613-231391&t=4fMFcsVGXOxOKmLh-4'
    }
  }
};

const defaultArgs = {
  value: 'John',
  disabled: false,
  type: undefined,
  placeholder: 'this is the placeholder',
  feedbackMessage: undefined,
  errorMessage: undefined,
  autocomplete: undefined,
  onChange: fn()
};

const AdvancedWithNamedBlocksTemplate = (args) => ({
  template: hbs`
      <OSS::InputContainer>
        <:prefix>
          {{#if (gt this.lastname.length 0)}}
            <OSS::Icon @icon="fa-check" class="font-color-success-500" />
          {{else}}
            <OSS::Icon @icon="fa-times" class="font-color-error-500" />
          {{/if}}
        </:prefix>
        <:input>
          <Input @value={{this.lastname}} placeholder="My fancy custom input" />
        </:input>
        <:suffix>
          {{#if (gt this.lastname.length 0)}}
            <OSS::Icon @icon="fa-check" class="font-color-success-500" />
          {{else}}
            <OSS::Icon @icon="fa-times" class="font-color-error-500" />
          {{/if}}
        </:suffix>
      </OSS::InputContainer>
  `,
  context: args
});

export const BasicUsage = {
  args: defaultArgs
};

export const AdvancedWithNamedBlocks = {
  render: AdvancedWithNamedBlocksTemplate,
  args: {}
};
