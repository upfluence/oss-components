import Component from '@glimmer/component';

import { type CountryData, countries } from '../../../utils/country-codes';

export interface OSSAttributePhoneNumberArgs {
  /** The country-code in alpha2 format that will be used to display the country flag if it matches the dictionary. */
  countryCode?: string;
  /** The phone number prefix to be displayed with a space before the number. (e.g. "+33") */
  prefix?: string;
  /** The phone number that will be displayed */
  number?: string;
}

export interface OSSAttributePhoneNumberSignature {
  Args: OSSAttributePhoneNumberArgs;
  Element: HTMLElement;
}

export default class OSSAttributePhoneNumber extends Component<OSSAttributePhoneNumberSignature> {
  private countryDictionnary: CountryData[] = countries;

  get formattedPhoneNumber(): string {
    return this.args.number ? `${this.formattedPrefix}${this.args.number}` : '-';
  }

  get countryCodeDictionaryMatch(): boolean {
    return !!this.countryDictionnary.find((country: CountryData) => country.alpha2 === this.args.countryCode);
  }

  private get formattedPrefix(): string {
    return this.args.prefix ? `${this.args.prefix} ` : '';
  }
}
