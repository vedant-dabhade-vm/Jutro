import type { CountryCode } from 'libphonenumber-js';
/**
 * Return an example phone number for the given country code or null if a number cannot be found.
 *
 * @param {string} countryCode a valid country code, for example 'FR'
 * @returns {string} a formatted example phone number or null if cannot be found
 */
export declare const getSamplePhoneNumber: (countryCode: CountryCode | string) => string | null;
/**
 * @param {string} countryCode a valid country code, for example 'FR'
 * @returns {number}
 */
export declare const getPrefixForCountry: (countryCode: CountryCode | string) => number;
/**
 * Verify if the provided phone number is valid for the given country
 *
 * @param {string} phoneNumber phone number to validate
 * @param {string} countryCode a valid country code, for example 'FR'
 * @returns {boolean} true if the number is valid
 */
export declare const isValidatePhoneNumber: (phoneNumber: string, countryCode: CountryCode | string) => boolean;
