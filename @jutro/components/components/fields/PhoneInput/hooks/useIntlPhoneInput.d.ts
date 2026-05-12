/// <reference types="react" />
import intlTelInput from 'intl-tel-input';
import type { IntlTelInputGlobals } from 'intl-tel-input';
import { ISOCountryCode } from '../types';
import 'intl-tel-input/build/js/utils.js';
type UseIntlPhoneInputProps = (options: {
    inputRef: React.RefObject<HTMLInputElement>;
    defaultCountryCode?: ISOCountryCode;
    isNational?: boolean;
    disabled?: boolean;
    displayOnly?: boolean;
    countries?: Array<ISOCountryCode>;
    readOnly?: boolean;
}) => {
    inputInstance?: intlTelInput.Plugin;
    intlTelInputGlobals?: IntlTelInputGlobals;
    intlTelInputUtilsObject?: typeof intlTelInputUtils;
};
export declare const useIntlPhoneInput: UseIntlPhoneInputProps;
export {};
