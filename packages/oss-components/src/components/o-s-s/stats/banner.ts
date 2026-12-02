import { assert } from '@ember/debug';
import { action } from '@ember/object';
import Component from '@glimmer/component';

import type IntlService from 'ember-intl/services/intl';

import type { OSSBadgeArgs } from '../badge';
import type { OSSIconArgs } from '../icon';
import type { OSSTagArgs } from '../tag';

export type StatsBannerBadgeArgs = Pick<OSSBadgeArgs, 'icon' | 'image' | 'text' | 'skin'>;
export type StatsBannerExtraIconArgs = Pick<OSSIconArgs, 'icon'> & { color?: string };
export type StatsBannerTag = Pick<OSSTagArgs, 'label' | 'skin' | 'icon' | 'plain'>;
export type StatsBannerTitle = {
  text: string;
  infoCircle?: string;
};
export type StatsBannerStatValue = {
  label: ReturnType<IntlService['t']> | string;
  suffix?: ReturnType<IntlService['t']> | string;
  tags?: StatsBannerTag[];
};
export type StatsBannerBadge = StatsBannerBadgeArgs & {
  extraIcon?: StatsBannerExtraIconArgs;
};

export interface OSSStatsBannerArgs {
  /** Header object: { text, infoCircle }. Optional when a "title" named block is passed instead. */
  titleConfig?: StatsBannerTitle;
  /** Badge object passed to OSS::Badge, with optional extraIcon: StatsBannerExtraIconArgs */
  badge?: StatsBannerBadge;
  /**
   * Displays skeletons in place of title and KPI values
   * @default false
   */
  loading?: boolean;
  /** Stat object: { label, suffix?, tags?: StatsBannerTag[] } */
  statValue?: StatsBannerStatValue;
}

export interface OSSStatsBannerSignature {
  Args: OSSStatsBannerArgs;
  Blocks: {
    /** Replaces the title from `@titleConfig` */
    title: [];
    /** Content rendered after the title */
    'title-suffix': [];
    /** Badges rendered next to the main badge, hidden while loading */
    'extra-badges': [];
    /** Call to action rendered at the end of the banner */
    cta: [];
  };
  Element: HTMLElement;
}

export default class OSSStatsBanner extends Component<OSSStatsBannerSignature> {
  @action
  ensureBlockPresence(hasTitleBlock: boolean): void {
    assert(
      '[component][OSS::Stats::Banner] You must pass a title via @titleConfig.text or the "title" named block.',
      hasTitleBlock || Boolean(this.args.titleConfig?.text)
    );
  }
}
