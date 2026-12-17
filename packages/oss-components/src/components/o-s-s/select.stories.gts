import { hbs } from 'ember-cli-htmlbars';
import { fn } from 'storybook/test';

import OSSSelect from './select.ts';

const SkinTypes = ['default', 'smart'];

const FAKE_DATA = [
  { name: 'Batman', characters: 'Bruce Wayne' },
  { name: 'Superman', characters: 'Kal-El' },
  { name: 'Green Arrow', characters: 'Oliver Queen' },
  { name: 'Wonder Woman', characters: 'Princess Diana' },
  { name: 'Martian Manhunter', characters: 'Martian Manhunter' },
  { name: 'Robin/Nightwing', characters: 'Dick Grayson' },
  { name: 'Spider Man', characters: 'Peter Parker' }
];

const Template = (args) => ({
  template: hbs`
  <div style="width: 250px">
    <OSS::Select
      @items={{this.items}} @value={{this.value}} @targetLabel={{this.targetLabel}} @placeholder={{this.placeholder}}
      @disabled={{this.disabled}} @errorMessage={{this.errorMessage}} @successMessage={{this.successMessage}}
      @onSearch={{this.onSearch}} @onChange={{this.onChange}} @action={{this.action}} @hasError={{this.hasError}}
      @skin={{this.skin}} @placeholderEllipsis={{this.placeholderEllipsis}} @dropdownWidth={{this.dropdownWidth}} @dropdownPlacementOptions={{this.dropdownPlacementOptions}}>
      <:option as |item|>
        {{item.name}}
      </:option>
    </OSS::Select>
  </div>
  `,
  context: args
});

const defaultArgs = {
  items: FAKE_DATA,
  value: FAKE_DATA[0],
  targetLabel: 'name',
  placeholder: undefined,
  disabled: false,
  hasError: false,
  errorMessage: undefined,
  successMessage: undefined,
  addressableAs: undefined,
  placeholderEllipsis: false,
  dropdownWidth: undefined,
  dropdownPlacementOptions: undefined,
  skin: 'default',
  action: {
    skin: 'tertiary',
    label: 'Add Hero',
    icon: 'fa-plus',
    onClick: fn(),
    closeOnClick: true
  },
  onSearch: fn(),
  onChange: fn()
};

export default {
  title: 'Components/OSS::Select',
  component: OSSSelect,
  render: Template,
  args: defaultArgs,
  // Docgen doesn't read components that extend another OSS component yet, so the args are documented here.
  argTypes: {
    items: {
      description: 'Items to display',
      table: {
        type: {
          summary: 'array'
        },
        defaultValue: { summary: '[]' }
      },
      control: { type: 'array' }
    },
    value: {
      description: 'The selected value',
      table: {
        defaultValue: { summary: 'undefined' },
        type: {
          summary: 'object'
        }
      },
      control: { type: 'object' }
    },
    targetLabel: {
      description: 'The attribute to use to display the selected value',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'label' }
      },
      control: { type: 'text' }
    },
    valueKey: {
      description:
        'The attribute used to compare the current value with the items. Without it, the comparison is done by reference.',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    placeholder: {
      description: 'Placeholder',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'Select' }
      },
      control: { type: 'text' }
    },
    disabled: {
      description: 'Whether or not the select should be disabled',
      table: {
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: false }
      },
      control: { type: 'boolean' }
    },
    hasError: {
      description: 'Apply error style to the select',
      table: {
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: false }
      },
      control: { type: 'boolean' }
    },
    errorMessage: {
      description: 'Error message to display',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    successMessage: {
      description: 'Success message to display',
      table: {
        type: {
          summary: 'string'
        },
        defaultValue: { summary: 'undefined' }
      },
      control: { type: 'text' }
    },
    onChange: {
      type: { required: true },
      description: 'Function to be called with the clicked item',
      table: {
        category: 'Actions',
        type: {
          summary: 'onChange(item): void'
        }
      }
    },
    onSearch: {
      description: 'Function to be called every time the user searches',
      table: {
        category: 'Actions',
        type: {
          summary: 'onSearch(keyword: string): void'
        }
      }
    },
    addressableAs: {
      description:
        'A string identifier to use as base to target the portaled-dropdown component in CSS. When provided, you will be able to use `${addressableAs}__dropdown` in CSS.',
      table: {
        type: {
          summary: 'string'
        }
      }
    },
    action: {
      description:
        'An optional action button to display in the footer of the select dropdown. The action object accepts the following properties: `skin` (string, default: "primary"), `label` (string, optional), `icon` (string, optional), `onClick` (function, required), `closeOnClick` (boolean, default: true).',
      type: { name: 'object' },
      table: {
        type: {
          summary: 'SelectAction'
        }
      },
      control: { type: 'object' }
    },
    skin: {
      description: 'Adjust the skin of the dropdown',
      table: {
        type: {
          summary: SkinTypes.join('|')
        },
        defaultValue: { summary: 'default' }
      },
      options: SkinTypes,
      control: { type: 'select' }
    },
    placeholderEllipsis: {
      description:
        'When enabled, the placeholder text is truncated with an ellipsis and a tooltip is shown on overflow.',
      table: {
        type: {
          summary: 'boolean'
        },
        defaultValue: { summary: false }
      },
      control: { type: 'boolean' }
    },
    dropdownWidth: {
      description: 'The width of the dropdown in pixels. By default, the dropdown width matches the input width.',
      table: {
        type: {
          summary: 'number'
        },
        defaultValue: { summary: 'input width' }
      },
      control: { type: 'number' }
    },
    dropdownPlacementOptions: {
      description:
        'Options to be passed to the floating-ui library to control the dropdown placement. For more information, see https://github.com/upfluence/oss-components/blob/master/addon/utils/attach-dropdown.ts#L26',
      type: { name: 'object' },
      table: {
        type: {
          summary: 'AttachmentOptions'
        }
      },
      control: { type: 'object' }
    }
  },
  parameters: {
    docs: {
      description: {
        component: 'An OSS version of the HTML Select component.'
      },
      iframeHeight: 250
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/N7SDuH9mvC9zTlsLN49N4L/2.0-UI-Kit-%F0%9F%92%A0?node-id=1343-6188&p=f&t=AsdGbaychQPIaGnK-0'
    }
  }
};

const SmartSkinTemplate = (args) => ({
  template: hbs`
  <div style="width: 250px">
    <OSS::Select
      @items={{this.items}} @value={{this.value}} @targetLabel={{this.targetLabel}} @placeholder={{this.placeholder}}
      @onSearch={{this.onSearch}} @onChange={{this.onChange}} @skin="smart">
      <:option as |item|>
        {{item.name}}
      </:option>
    </OSS::Select>
  </div>
  `,
  context: args
});

const WithSelectedNamedBlockTemplate = (args) => ({
  template: hbs`
  <div style="width: 250px">
    <OSS::Select
      @items={{this.items}} @value={{this.value}} @placeholder={{this.placeholder}}
      @disabled={{this.disabled}} @errorMessage={{this.errorMessage}} @successMessage={{this.successMessage}}
      @onSearch={{this.onSearch}} @onChange={{this.onChange}} @addressableAs={{this.addressableAs}}>
      <:selected as |option|>
        With named block — {{option.name}}
      </:selected>
      <:option as |item|>
        {{item.name}}
      </:option>
    </OSS::Select>
  </div>
  `,
  context: args
});

const WithEmptyStateNamedBlockTemplate = (args) => ({
  template: hbs`
  <div style="width: 250px">
    <OSS::Select
      @items={{this.items}} @value={{this.value}} @placeholder={{this.placeholder}}
      @disabled={{this.disabled}} @errorMessage={{this.errorMessage}} @successMessage={{this.successMessage}}
      @onSearch={{this.onSearch}} @onChange={{this.onChange}} @addressableAs={{this.addressableAs}}>
      <:selected as |option|>
        With named block — {{option.name}}
      </:selected>
      <:option as |item|>
        {{item.name}}
      </:option>
      <:empty-state>
        <div>***No items found***</div>
      </:empty-state>
    </OSS::Select>
  </div>
  `,
  context: args
});

const WithRowNamedBlockTemplate = (args) => ({
  template: hbs`
  <div style="width: 250px">
    <OSS::Select
      @items={{this.items}} @value={{this.value}} @targetLabel={{this.targetLabel}} @placeholder={{this.placeholder}}
      @onSearch={{this.onSearch}} @onChange={{this.onChange}}>
      <:row as |item Option|>
        <Option @title={{item.name}} @subtitle={{item.characters}} />
      </:row>
    </OSS::Select>
  </div>
  `,
  context: args
});

const WithoutOptionBlockTemplate = (args) => ({
  template: hbs`
  <div style="width: 250px">
    <OSS::Select
      @items={{this.items}} @value={{this.value}} @targetLabel={{this.targetLabel}} @valueKey={{this.valueKey}}
      @placeholder={{this.placeholder}} @onSearch={{this.onSearch}} @onChange={{this.onChange}} />
  </div>
  `,
  context: args
});

export const Default = {};

export const SmartSkin = {
  render: SmartSkinTemplate
};

export const WithSelectedNamedBlock = {
  render: WithSelectedNamedBlockTemplate
};

export const WithEmptyStateNamedBlock = {
  render: WithEmptyStateNamedBlockTemplate
};

export const WithRowNamedBlock = {
  render: WithRowNamedBlockTemplate
};

export const WithoutOptionBlock = {
  render: WithoutOptionBlockTemplate
};

export const WithValueKey = {
  render: WithoutOptionBlockTemplate,
  args: {
    value: { ...FAKE_DATA[1] },
    valueKey: 'name'
  }
};
