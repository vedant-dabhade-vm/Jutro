import type { Translator } from '@jutro/locale';
export declare const TEST_TRANSLATION_PREFIX = "Tx: ";
export declare const TEST_TRANSLATION_SUFFIX = "-translated";
export declare const isIgnoredTranslation: (key?: string | Record<string, unknown>) => boolean;
/**
 *  Function that returns dummy implementation of translator for tests.
 *  Exported only for tests!
 */
export declare const getTranslatorForTests: (prefix?: string, suffix?: string) => Translator;
/**
 * Translator function for testing.
 * If the key provided is in the intlMessageShape format it simply prepends 'Tx: ' onto the defaultMessage of the object provided by key.
 * If a string is provided it just returns the key as this would not be translated.
 * Dummy implementation of jutro-translator.
 */
export declare const translatorForTests: Translator;
/**
 * Translator function for testing cases when adding prefix to translation is not an option, for example when testing link href.
 * If the key provided is in the intlMessageShape format it simply appends '-translated' onto the defaultMessage of the object provided by key.
 * If a string is provided it just returns the key as this would not be translated.
 * Dummy implementation of jutro-translator.
 */
export declare const translatorForTestsWithSuffix: Translator;
