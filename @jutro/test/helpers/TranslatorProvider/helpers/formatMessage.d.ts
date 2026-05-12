import { TranslatorArgs } from '@jutro/locale';
/**
 * Function formats a message string by replacing placeholders with corresponding values provided in the args object.
 * It includes a runtime check to ensure that the args parameter conforms to the expected type.
 * Exported only for tests!
 */
export declare const formatMessage: (message: string, args?: TranslatorArgs | Record<string, unknown>) => string;
