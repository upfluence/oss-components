import { assert } from '@ember/debug';
import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { service } from '@ember/service';
import { isBlank } from '@ember/utils';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import type IntlService from 'ember-intl/services/intl';

import ToastService from '../../services/toast';
import {
  type default as Uploader,
  type FileArtifact,
  type FileValidator,
  type UploadRequest,
  type FailedUploadResponse,
  FilePrivacy
} from '../../types/uploader';
import { ALLOWED_FEEDBACK_MESSAGE_TYPES } from '../../utils';
import type { FeedbackMessage } from './input-container';

export interface OSSUploadAreaArgs {
  /** The uploader instance. The uploader can extend BaseUploader class in service/base-uploader.ts */
  uploader: Uploader;
  /** The subtitle value */
  subtitle?: string;
  /**
   * If disabled, it will be impossible to upload file
   * @default false
   */
  disabled?: boolean;
  /**
   * The privacy value of uploaded file. If the value is public, it will be visible by everyone, otherwise it will only
   * be visible by logged-in users
   * @default 'private'
   */
  privacy?: `${FilePrivacy}`;
  /** The scope value */
  scope?: string;
  /** The rules to upload a file. There are two rules types: filesize and filetype */
  rules?: FileValidator[];
  /** The definition of uploaded artifact */
  artifact?: FileArtifact;
  /**
   * The size of the component
   * @default 'md'
   */
  size?: 'lg' | 'md';
  /**
   * If true, can support multiple uploads
   * @default false
   */
  multiple?: boolean;
  /**
   * Whether or not the image should be displayed in the badge after a successful upload.
   * @default false
   */
  displayPreview?: boolean;
  /**
   * A feedback message to display below the upload area. The message object contains a type and value. Allowed types
   * are: `error`, `warning`, `success`. The type determines the color of the message and applies a CSS class to the
   * upload area.
   */
  feedbackMessage?: FeedbackMessage;

  /**
   * Action called when the file is uploaded successfully: `onUploadSuccess(artifact)` in single mode,
   * `onUploadSuccess(index, artifact)` in multiple mode
   */
  onUploadSuccess(artifact: FileArtifact): void;
  /**
   * Action called when the file fails to be uploaded: `onUploadFailure(error)` in single mode,
   * `onUploadFailure(index, error)` in multiple mode
   */
  onUploadFailure?(error: FailedUploadResponse): void;
  /** Action triggered when the upload verification fails */
  onVerificationFailure?(): void;
  /** Action triggered when the file is selected */
  onHandleFileUpload?(): void;
  /**
   * Action called when the artifact is deleted: `onFileDeletion()` in single mode, `onFileDeletion(index)` in multiple
   * mode
   */
  onFileDeletion?(): void;
  /** Action allowing the user to stop just before the actual upload and get the file directly. */
  onDryRun?(file: File): void;

  // In multiple mode
  onUploadSuccess(index: number, artifact: FileArtifact): void;
  onUploadFailure?(index: number, error: FailedUploadResponse): void;
  onFileDeletion?(index: number): void;
}

export interface OSSUploadAreaSignature {
  Args: OSSUploadAreaArgs;
  Element: HTMLElement;
}

export default class OSSUploadArea extends Component<OSSUploadAreaSignature> {
  @service declare intl: IntlService;
  @service declare toast: ToastService;

  declare private _DOMElement: HTMLElement;
  fileInput?: HTMLInputElement;
  editingFileIndex?: number;

  @tracked selectedFiles: (File | FileArtifact)[] = [];
  @tracked dragging: boolean = false;
  @tracked hover: boolean = false;
  @tracked alreadyTriggerAnimation: boolean = false;
  @tracked localFeedbackMessage?: FeedbackMessage;

  constructor(owner: Owner, args: OSSUploadAreaArgs) {
    super(owner, args);

    assert('[OSS::UploadArea] The uploader argument is mandatory', args.uploader);

    if (args.artifact) {
      this.selectedFiles = [args.artifact];
    }
  }

  get computedClass(): string {
    const classes = ['oss-upload-area', 'fx-1'];

    classes.push(`oss-upload-area--${this.size}`);

    if (this.args.disabled) {
      classes.push('oss-upload-area--disabled');
    }

    if (this.feedbackMessage?.type && ALLOWED_FEEDBACK_MESSAGE_TYPES.includes(this.feedbackMessage.type)) {
      classes.push(`oss-upload-area--${this.feedbackMessage?.type}`);
    }

    if (this.dragging) {
      classes.push('oss-upload-area--dragging');
    }

    return classes.join(' ');
  }

  get computedClassIllustration(): string {
    const classes = ['oss-upload-area__illustration'];

    if (this.dragging || this.hover) {
      classes.push(`oss-upload-area__illustration--dragging-start`);
    } else if (this.alreadyTriggerAnimation) {
      classes.push(`oss-upload-area__illustration--dragging-end`);
    }

    return classes.join(' ');
  }

  get size(): string {
    return this.args.size && ['lg', 'md'].includes(this.args.size) ? this.args.size : 'md';
  }

  get filePrivacy(): FilePrivacy {
    return (this.args.privacy as FilePrivacy | undefined) || FilePrivacy.PRIVATE;
  }

  get scope(): string {
    return this.args.scope || 'anonymous';
  }

  get multiple(): boolean {
    return this.args.multiple || false;
  }

  get displayUploadArea(): boolean {
    return this.multiple || this.selectedFiles.length === 0;
  }

  get hasFeedbackMessageValue(): boolean {
    return !isBlank(this.args.feedbackMessage?.value);
  }

  get feedbackMessage(): FeedbackMessage | undefined {
    return this.args.feedbackMessage ?? this.localFeedbackMessage;
  }

  @action
  onInit(element: HTMLElement): void {
    this._DOMElement = element;
  }

  @action
  assignFileInput(element: HTMLInputElement): void {
    this.fileInput = element;
  }

  @action
  triggerFileBrowser(event?: MouseEvent): void {
    event?.stopPropagation();
    if (this.args.disabled) return;
    this.fileInput?.click();
  }

  @action
  onFileSelected(event: Event): void {
    const files = (<HTMLInputElement>event.target).files || [];
    if (files.length === 0) return;
    this._handleFileUpload(files[0]!);
    (<HTMLInputElement>event.target).value = '';
  }

  @action
  onFileEdition(index: number, event?: MouseEvent): void {
    event?.stopPropagation();

    this.editingFileIndex = index;
    this.triggerFileBrowser();
  }

  @action
  _allowDropEvent(event: Event): void {
    if (this.args.disabled) return;
    event.preventDefault();
  }

  @action
  _onDragEnter(): void {
    if (this.args.disabled) return;
    this.dragging = true;
    this.alreadyTriggerAnimation = true;
  }

  @action
  _onDragLeave(event: DragEvent): void {
    if (this.args.disabled) return;
    if (
      (<HTMLElement>event.target).classList.contains('oss-upload-area--dragging') &&
      !this._DOMElement.contains(<Node>event.relatedTarget)
    ) {
      this.dragging = false;
    }
  }

  @action
  _onDrop(event: DragEvent): void {
    event.preventDefault();
    const file = event.dataTransfer?.files[0];

    if (file) {
      this._handleFileUpload(file);
    }

    this.dragging = false;
  }

  @action
  _mouseEnter(): void {
    if (this.args.disabled) return;
    this.hover = true;
    this.alreadyTriggerAnimation = true;
  }

  @action
  _mouseLeave(): void {
    if (this.args.disabled) return;
    this.hover = false;
  }

  @action
  onFileDeletion(index: number, event?: MouseEvent): void {
    event?.stopPropagation();

    if (this.multiple) {
      this.selectedFiles.splice(index, 1);
      this.selectedFiles = [...this.selectedFiles];
      this.args.onFileDeletion?.(index);
    } else {
      this.selectedFiles = [];
      this.args.onFileDeletion?.();
    }
  }

  @action
  onUploadSuccess(index: number, artifact: FileArtifact): void {
    if (this.multiple) {
      this.args.onUploadSuccess(index, artifact);
    } else {
      this.args.onUploadSuccess(artifact);
    }
  }

  @action
  onUploadFailure(index: number, error: FailedUploadResponse): void {
    this.toast.error(
      this.intl.t('oss-components.upload-area.errors.upload_failed.description'),
      this.intl.t('oss-components.upload-area.errors.upload_failed.title')
    );

    if (this.multiple) {
      this.args.onUploadFailure?.(index, error);
    } else {
      this.args.onUploadFailure?.(error);
    }
  }

  private async _handleFileUpload(file: File): Promise<void> {
    if (this.args.disabled) return;
    this.args.onHandleFileUpload?.();
    this.localFeedbackMessage = undefined;
    if (await this._validateFile(file)) {
      if (this.args.onDryRun) {
        this.args.onDryRun(file);
        return;
      }

      if (this.editingFileIndex !== undefined) {
        this.selectedFiles[this.editingFileIndex] = file;
        this.selectedFiles = [...this.selectedFiles];
        this.editingFileIndex = undefined;
      } else {
        this.selectedFiles = [...this.selectedFiles, ...[file]];
      }
    }
  }

  private async _validateFile(file: File): Promise<boolean> {
    const request: UploadRequest = {
      file,
      privacy: this.filePrivacy,
      scope: this.scope
    };

    const validationResponse = await this.args.uploader.validate(request, this.args.rules || []);

    if (validationResponse.passes) {
      return true;
    }

    validationResponse.validations
      .filter((v) => !v.passes)
      .forEach((v) => {
        const intlArgs: { [key: string]: string } = {};

        if (v.rule.type === 'filesize') {
          intlArgs.max_filesize = v.rule.value;
        }

        this.localFeedbackMessage = {
          type: 'error',
          value: this.intl.t(`oss-components.upload-area.errors.${v.rule.type}.feedback`, intlArgs)
        };

        this.toast.error(
          this.intl.t(`oss-components.upload-area.errors.${v.rule.type}.description`, intlArgs),
          this.intl.t(`oss-components.upload-area.errors.${v.rule.type}.title`)
        );
      });

    this.args.onVerificationFailure?.();
    return false;
  }
}
