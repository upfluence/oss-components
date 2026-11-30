import { assert } from '@ember/debug';
import type Owner from '@ember/owner';
import Component from '@glimmer/component';

import { isSafeString } from '../../utils';

export interface OSSOnboardingStateArgs {
  /** The title of the onboarding state */
  title: string;
  /** The subtitle of the onboarding state */
  subtitle: string;
  /** The imageUrl of the onboarding state illustration */
  imageUrl: string;
}

export interface OSSOnboardingStateSignature {
  Args: OSSOnboardingStateArgs;
  Blocks: {
    /** Content rendered after the title */
    tag: [];
    /** Content rendered below the subtitle */
    actions: [];
  };
  Element: HTMLElement;
}

export default class OSSOnboardingStateComponent extends Component<OSSOnboardingStateSignature> {
  constructor(owner: Owner, args: OSSOnboardingStateArgs) {
    super(owner, args);

    assert(
      '[OSS::OnboardingState] The @title parameter is mandatory',
      typeof args.title === 'string' || isSafeString(args.title)
    );
    assert(
      '[OSS::OnboardingState] The @subtitle parameter is mandatory',
      typeof args.subtitle === 'string' || isSafeString(args.subtitle)
    );
    assert(
      '[OSS::OnboardingState] The @imageUrl parameter is mandatory',
      typeof args.imageUrl === 'string' || isSafeString(args.imageUrl)
    );
  }
}
