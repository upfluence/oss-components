import Controller from '@ember/controller';
import { action, set } from '@ember/object';
import { tracked } from '@glimmer/tracking';

import type { OSSFeatureCardArgs, OSSFeatureCardImage } from '@upfluence/oss-components/components/o-s-s/feature-card';
import type { FeedbackMessage } from '@upfluence/oss-components/components/o-s-s/input-container';
import type { ModeSwitchOption } from '@upfluence/oss-components/components/o-s-s/mode-switch';

export default class Visual extends Controller {
  @tracked toggleValue: boolean = false;
  @tracked disabled: boolean = true;
  @tracked selectedToggle: string = 'first';
  @tracked isChecked: boolean = true;
  @tracked radio1: boolean = true;
  @tracked radio2: boolean = false;
  @tracked dynamicProgress: number = 0;
  @tracked avatars: { image: string; initials: string }[] = [
    {
      image: 'https://reachr-assets.s3.us-west-2.amazonaws.com/influencer-server/influencer/7219681.png',
      initials: 'TS'
    },
    { image: 'https://images.frandroid.com/wp-content/uploads/2019/11/jony-ive-apple.jpg', initials: 'JI' },
    {
      image: 'https://cdn.dribbble.com/users/485347/screenshots/2983299/8_most_influential_people_dribble-01.jpg',
      initials: 'SF'
    }
  ];
  @tracked media: { key: string; active: boolean }[] = [
    {
      key: 'article',
      active: false
    },
    {
      key: 'pin',
      active: false
    },
    {
      key: 'tweet',
      active: false
    },
    {
      key: 'instagram_media',
      active: false
    },
    {
      key: 'instagram_reel',
      active: false
    },
    {
      key: 'story',
      active: false
    },
    {
      key: 'youtube_video',
      active: false
    },
    {
      key: 'youtube_short',
      active: false
    },
    {
      key: 'twitch_stream',
      active: false
    },
    {
      key: 'tiktok_video',
      active: false
    },
    {
      key: 'facebook_status',
      active: false
    }
  ];
  @tracked rating: number = 3;
  @tracked sliderValue: number | undefined = undefined;
  @tracked sliderValue2: number = 60;
  @tracked sliderValue3: number = 30;
  @tracked toggles: { value: string; label: string }[] = [
    {
      value: 'first',
      label: 'First'
    },
    {
      value: 'second',
      label: 'Second'
    }
  ];

  modeSwitchOptions1: ModeSwitchOption[] = [
    {
      key: 'default',
      label: 'Default',
      icon: 'fa-exclamation-circle'
    },
    {
      key: 'smart_results_v1',
      label: 'Smart results',
      tag: {
        label: 'Tag',
        skin: 'chat-gpt',
        plain: true,
        size: 'xs'
      }
    }
  ];
  @tracked modeSwitchSelected1: string = 'default';
  @tracked modeSwitchDisabled: boolean = true;
  modeSwitchOptions2: ModeSwitchOption[] = [
    { key: 'or', label: 'OR', skin: 'xtd-blue' },
    { key: 'and', label: 'AND', skin: 'xtd-violet', icon: 'fa-exclamation-circle' }
  ];
  @tracked modeSwitchSelected2: string = 'or';
  @tracked selectedPill: boolean = true;
  @tracked feedbackMessageError: FeedbackMessage = { type: 'error', value: '' };
  @tracked feedbackMessageWarning: FeedbackMessage = { type: 'warning', value: '' };
  @tracked feedbackMessageSuccess: FeedbackMessage = { type: 'success', value: '' };

  featureCardImage: OSSFeatureCardImage = {
    src: '/@upfluence/oss-components/assets/images/no-image.svg',
    alt: 'No image illustration'
  };

  twoFeatureCards: OSSFeatureCardArgs[] = [
    {
      title: 'Creator discovery at scale',
      description:
        'Discover and enrich creators via API using platform, region, and key attributes to power precise, data-driven scouting.',
      image: this.featureCardImage
    },
    {
      title: 'Audience & content insights',
      description: 'Pull demographics and media performance into your BI to target smarter and report faster.',
      image: this.featureCardImage
    }
  ];
  threeFeatureCards: OSSFeatureCardArgs[] = [
    {
      title: 'Creator discovery at scale',
      description:
        'Discover and enrich creators via API using platform, region, and key attributes to power precise, data-driven scouting.',
      image: this.featureCardImage
    },
    {
      title: 'Audience & content insights',
      description: 'Pull demographics and media performance into your BI to target smarter and report faster.',
      image: this.featureCardImage
    },
    {
      title: 'Campaign performance tracking',
      description: 'Track contribution stages, orders and discount-code ROI, then sync results to your CRM.',
      image: this.featureCardImage
    }
  ];
  featureCard: OSSFeatureCardArgs = this.threeFeatureCards[1]!;

  @tracked progressBarSuccess: number = 30;
  @tracked progressBarWarning: number = 25;
  @tracked progressBarDanger: number = 15;

  @tracked progressBarSuccess2: number = 30;
  @tracked progressBarWarning2: number = 25;
  @tracked progressBarDanger2: number = 15;

  constructor() {
    super();
    this.liveProgressBar();
    this.liveProgressBarZero();
  }

  get progressBarSkins(): Record<string, number> {
    return {
      success: this.progressBarSuccess,
      warning: this.progressBarWarning,
      danger: this.progressBarDanger
    };
  }

  get progressBarSkins2(): Record<string, number> {
    return {
      success: this.progressBarSuccess2,
      warning: this.progressBarWarning2,
      danger: this.progressBarDanger2
    };
  }

  liveProgressBar = (negative: boolean = false): void => {
    const value = negative ? -1 : 1;
    setTimeout(() => {
      this.progressBarSuccess += 20 * value;
      this.progressBarWarning += 5 * value;
      this.progressBarDanger += 5 * value;

      this.liveProgressBar(!negative);
    }, 2000);
  };

  liveProgressBarZero = (negative: boolean = false): void => {
    const value = negative ? -1 : 1;
    setTimeout(() => {
      this.progressBarSuccess2 = value === 1 ? 0 : 20;
      this.progressBarWarning2 = value === 1 ? 0 : 10;
      this.progressBarDanger2 = value === 1 ? 0 : 5;

      this.liveProgressBarZero(!negative);
    }, 2000);
  };

  @action
  redirectTo(route: string): void {
    console.log('Redirect to', route);
  }

  @action
  triggerSelection(value: string): void {
    console.log('selected toggle value : ', value);
    this.selectedToggle = value;
  }

  @action
  onCheck(value: boolean): void {
    this.isChecked = value;
  }

  @action
  onRadioBtnChange(radioButtonKey: 'radio1' | 'radio2', newValue: boolean): void {
    this[radioButtonKey] = newValue;
  }

  @action
  toggleMedia(key: string): void {
    console.log('toggled key', key);
    const index = this.media.findIndex((element) => element.key === key) as number;
    this.media[index]!.active = !this.media[index]?.active;
  }

  @action
  onCrossChipClick(): void {
    console.log('onCrossChipClick');
  }

  @action
  onRatingClick(rating: number): void {
    console.log(`You have rated with: ${rating}`);
    this.rating = rating;
  }

  @action onChangeSlider(value: number): void {
    this.sliderValue = value;
  }

  @action onChangeSlider2(value: number): void {
    this.sliderValue2 = value;
  }

  @action onChangeSlider3(value: number): void {
    this.sliderValue3 = value;
  }

  @action
  countDownAction(): void {
    console.log('countDownAction');
  }

  @action onChangeMode1(selectedMode: string): void {
    this.modeSwitchSelected1 = selectedMode;
  }

  @action onChangeMode2(selectedMode: string): void {
    this.modeSwitchSelected2 = selectedMode;
  }

  @action
  increaseProgress(): void {
    if (!(this.dynamicProgress < 100)) return;

    set(this, 'dynamicProgress', this.dynamicProgress + 10);
    setTimeout(() => this.increaseProgress(), 1000);
  }

  @action
  onPillClick(): void {
    this.selectedPill = !this.selectedPill;
  }
}
