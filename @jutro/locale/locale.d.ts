import { countries, languages } from 'countries-list';
import { Locale } from 'date-fns';
export type LanguageKey = keyof typeof languages;
export type CountryKey = keyof typeof countries;
export declare const getLanguageSubtag: (locale: string) => LanguageKey | undefined;
/**
 * Extracts the country code from the given locale. Returns `undefined` if country code
 * is not defined in locale argument.
 * @param {string} locale - The locale, e.g. `en-US`
 * @returns {CountryKey|undefined} - The locale country code, or undefined if no country in locale argument
 */
export declare const getCountryCodeFromLocale: (locale: string) => CountryKey | undefined;
export declare const getLanguageFromLocale: (locale: string) => LanguageKey | undefined;
/**
 * Returns the browser language, or undefined if the browser locale cannot be found.
 * @returns {string} - The locale
 */
export declare const getBrowserLanguage: () => string;
/**
 * @param {string} locale
 * @returns {string}
 */
export declare const normalizeToUnderscoreLocale: (locale: string) => string;
/**
 * Quick validation if object is intlShape object
 *
 * @param {object} content - intl message id
 * @returns {boolean}
 */
export declare const isIntlShape: (content: any) => boolean;
/**
 * Provides a list of the long month names for a given date-fns locale
 *
 * @param {object} locale - the date-fns locale object
 * @returns {Array<any>} - an array of the long month names for the provided locale
 */
export declare const getFormattedMonthsForLocale: (locale: Locale) => Array<string>;
/**
 * Maps the locale codes to the native language translation of the locale.
 * Checks if language code only first and if not, checks for language code with country code.
 *
 * @param {string} locale - The preferred locale
 * @returns {string} - locale translated to native language with option of region specific
 */
export declare const getNativeLocaleLanguage: (locale: LanguageKey) => string | undefined;
