import { registerDestructor } from '@ember/destroyable';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { service } from '@ember/service';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type { default as FormManager, FormInstance } from '../../services/form-manager';

export interface OSSFormArgs {
  /** Callback function called during component initialization with the form instance */
  onSetup(instance: FormInstance): void;
  /** Callback function called when the form is submitted with the validation result */
  onSubmit(isValid: boolean): void;
}

export interface OSSFormSignature {
  Args: OSSFormArgs;
  Blocks: {
    /** The form's content */
    content: [];
  };
  Element: HTMLElement;
}

export default class OSSFormComponent extends Component<OSSFormSignature> {
  @service declare formManager: FormManager;

  @tracked declare id: string;
  @tracked declare formInstance: FormInstance;

  constructor(owner: Owner, args: OSSFormArgs) {
    super(owner, args);

    this.id = this.formManager.generateId();
    this.formInstance = this.formManager.getInstance(this.id);
    this.args.onSetup(this.formInstance);

    registerDestructor(this, () => this.formManager.unregisterForm(this.id));
  }

  @action
  onSubmit(event: SubmitEvent): void {
    event.preventDefault();
    this.args.onSubmit(this.formInstance.validateForm());
  }
}
