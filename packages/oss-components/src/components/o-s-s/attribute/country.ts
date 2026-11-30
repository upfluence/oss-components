import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

import { type CountryData, countries } from '../../../utils/country-codes';

export interface OSSAttributeCountryArgs {
  /** The country-code in alpha2 format that will be used to display the flag and country name. */
  countryCode?: string;
}

export interface OSSAttributeCountrySignature {
  Args: OSSAttributeCountryArgs;
  Element: HTMLElement;
}

export default class OSSAttributeCountry extends Component<OSSAttributeCountrySignature> {
  @tracked displayCopyBtn: boolean = false;

  private countryDictionnary: CountryData[] = countries;

  get countryName(): string {
    return (
      this.countryDictionnary.find((country: CountryData) => country.alpha2 === this.args.countryCode)?.name || '-'
    );
  }
}
