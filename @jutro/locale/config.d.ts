import { CountryKey } from './locale';
/**
 * It reads timezone values in order - browser timezone, process.env.TZ or returns UTC if both of them are not present
 */
export declare const getTimeZoneFallback: () => string;
/**
 * Get all available languages provided by the application specific config
 */
export declare function getDefaultLanguages(): Array<string>;
/**
 * Get all available locales provided by the application specific config
 */
export declare function getDefaultLocales(): Array<string>;
/**
 * Finds the best match language for the user.
 * 1. Use the browser language if it is an available locale.
 * (note available browser props do not distinguish between locale and language)
 * 2. Use the preferred application language from the config.
 */
export declare function getDefaultLanguage(): string;
/**
 * Finds the best match locale for the user.
 * 1. Use the browser locale if it is an available locale.
 * (note available browser props do not distinguish between locale and language)
 * 2. Use the preferred application locale from the config.
 */
export declare function getDefaultLocale(): string;
/**
 * Returns the default country code to use, e.g., in an address in the view model.
 */
export declare function getDefaultCountry(): CountryKey;
/**
 * Returns the default currency code from the config.
 */
export declare function getDefaultCurrency(): string;
/**
 * Returns the default timezone from the config.
 */
export declare function getDefaultTimeZone(): string;
