import { action } from '@ember/object';
import type Owner from '@ember/owner';
import { htmlSafe } from '@ember/template';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import {
  type default as Uploader,
  type FailedUploadResponse,
  type FileArtifact,
  type FilePrivacy,
  type FileValidator,
  type UploadRequest
} from '../../types/uploader';
import { humanizeFilesize } from '../../utils/filesize-parser';

export interface OSSUploadItemArgs {
  /** The uploader instance. The uploader can extend BaseUploader class in service/base-uploader.ts */
  uploader: Uploader;
  /** The definition of uploaded file */
  file: File | FileArtifact;
  /** The rules to upload a file. There are two rules types: filesize and filetype */
  rules: FileValidator[];
  /**
   * The privacy value of uploaded file. If the value is public, it will be visible by everyone, otherwise it will only
   * be visible by logged-in users
   */
  privacy: `${FilePrivacy}`;
  /** The scope value */
  scope: string;
  /**
   * Whether or not the image should be displayed in the badge after a successful upload.
   * @default false
   */
  displayPreview?: boolean;
  /** Action triggered when the user clicks on the edition button */
  onEdition(): void;
  /** Action triggered when the user clicks on the deletion button */
  onDeletion(): void;
  /** Action triggered when a new file is uploaded */
  onUploadSuccess(artifact: FileArtifact): void;
  /** Action triggered when the upload fails */
  onUploadFailure?(error: FailedUploadResponse): void;
}

export interface OSSUploadItemSignature<T extends OSSUploadItemArgs = OSSUploadItemArgs> {
  Args: T;
}

const FA_ICON_PER_TYPE: { [key: string]: string } = {
  image: 'far fa-image',
  video: 'far fa-file-video',
  pdf: 'far fa-file-pdf'
};

const DEFAULT_FA_ICON = 'far fa-file-alt';

export default class OSSUploadItem<T extends OSSUploadItemArgs = OSSUploadItemArgs> extends Component<
  OSSUploadItemSignature<T>
> {
  @tracked fileUrl: string = '';
  @tracked uploading: boolean = false;
  @tracked uploadProgress: number = 0;
  @tracked error?: FailedUploadResponse;

  request?: UploadRequest;

  constructor(owner: Owner, args: T) {
    super(owner, args);

    if (args.file instanceof File) {
      this.request = {
        file: args.file,
        privacy: args.privacy as FilePrivacy,
        scope: args.scope,
        onSuccess: this.onUploadSuccess,
        onFailure: this.onUploadFailure,
        onProgress: this.onProgress
      };

      this.performUpload();
    } else {
      this.fileUrl = (<FileArtifact>this.args.file).url;
    }
  }

  get icon(): string {
    const filetypeIconCategory = this._extractFileTypeCategory();
    return filetypeIconCategory ? FA_ICON_PER_TYPE[filetypeIconCategory]! : DEFAULT_FA_ICON;
  }

  get filename(): string {
    return decodeURI(this.args.file instanceof File ? this.args.file.name : this.args.file.filename);
  }

  get filesize(): string | null {
    return this.args.file.size ? humanizeFilesize(this.args.file.size) : null;
  }

  get loaderStyle(): ReturnType<typeof htmlSafe> {
    const angle = (this.uploadProgress / 100) * 360;

    return htmlSafe(`
        background-image: conic-gradient(var(--color-primary-500) ${angle}deg, transparent ${angle + 0.5}deg 100%),
                          conic-gradient(var(--color-border-default) 360deg 100%);`);
  }

  get displayPreview(): boolean {
    return this.args.displayPreview || false;
  }

  get shouldDisplayPreview(): boolean {
    return this.displayPreview && Boolean(this.fileUrl) && this._extractFileTypeCategory() === 'image';
  }

  get dynamicBackgroundImage(): string {
    return `background-image: url(${this.fileUrl}); background-position: center; background-size: cover;`;
  }

  @action
  onUploadSuccess(artifact: FileArtifact): void {
    this.fileUrl = artifact.url;
    this.args.onUploadSuccess(artifact);
    this.uploadProgress = 0;
    this.uploading = false;
  }

  @action
  onUploadFailure(error: FailedUploadResponse): void {
    this.uploading = false;
    this.uploadProgress = 0;
    this.error = error;
    this.args.onUploadFailure?.(error);
  }

  @action
  onProgress(event: ProgressEvent): void {
    this.uploadProgress = Math.trunc((event.loaded / event.total) * 100);
  }

  @action
  performUpload(event?: PointerEvent): void {
    event?.stopPropagation();

    if (this.request) {
      this.uploading = true;
      this.error = undefined;
      this.args.uploader.upload(this.request, this.args.rules);
    }
  }

  @action
  viewItem(url: string): void {
    window.open(url, '_blank');
  }

  private _extractFileTypeCategory(): string | null {
    const mimetype = this.args.file instanceof File ? this.args.file.type : this.args.file.content_type;

    if (!mimetype) return null;
    if (mimetype.startsWith('image')) return 'image';
    if (mimetype.startsWith('video')) return 'video';
    if (mimetype === 'application/pdf') return 'pdf';

    return null;
  }
}
