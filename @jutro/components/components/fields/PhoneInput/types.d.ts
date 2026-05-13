import type { InputHTMLAttributes, RefObject } from 'react';
import { DropdownOnChangeEvent } from '../dropdowns/types';
import type { UseFieldCommonProps } from '../internal/FieldLayout/types';
import type { AttributesProps, FieldOnChangeProp } from '../internal/InputGeneric/types';
import { ISOCountryCodes } from './utils/country.constants';
export type ISOCountryCode = (typeof ISOCountryCodes)[number];
export type PhoneNumber = {
    phoneNumber: string | null;
    countryCode?: ISOCountryCode;
} | null;
export type PhoneNumberInputOptions = {
    /**
     * Numeric error code delivered by 'intl-tel-number' library `getValidationError()`
     * method. For more check the docs: https://github.com/jackocnr/intl-tel-input
     */
    errorCode?: number;
};
type PhoneNumberInputCustomProps = {
    /**
     * List of ISO 3611-1 country codes to select.
     * @throws Will throw an error if country code is wrong.
     */
    countries?: Array<ISOCountryCode>;
};
type PhoneNumberInputValueProps = {
    /**
     * Initial value of input.
     * If value prop is specified along with this prop, this prop's value is discarded.
     * Accepts object with phoneNumber and optionally countryCode as default country.
     * @throws Will throw an error if country code is invalid or country code doesn't exist in `countries` when it is defined.
     */
    initialValue?: PhoneNumber;
    /**
     * Callback invoked when input value is changed
     */
    onChange?: FieldOnChangeProp<React.ChangeEvent<HTMLInputElement> | DropdownOnChangeEvent<string | null>, PhoneNumber, PhoneNumberInputOptions>;
    /**
     * Value of input. Takes precedence over initialValue.
     * If this prop is passed, component works in controlled mode and its value will change only if this prop changes.
     * Accepts object with phoneNumber and optionally countryCode.
     * @throws Will throw an error if country code is invalid or country code doesn't exist in `countries` when it is defined.
     */
    value?: PhoneNumber;
};
type OverriddenProps = keyof UseFieldCommonProps<object> | keyof AttributesProps | keyof PhoneNumberInputValueProps;
type PhoneNumberInputNativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, OverriddenProps>;
export type PhoneNumberInputProps = UseFieldCommonProps<PhoneNumberInputNativeProps & PhoneNumberInputCustomProps & PhoneNumberInputValueProps & AttributesProps>;
export type CountryDropdownProps = {
    countryCode?: ISOCountryCode;
    countries?: ISOCountryCode[];
    onCountryChange?: (countryCode: ISOCountryCode) => void;
    dropdownTriggerRef: RefObject<HTMLElement>;
    disabled?: boolean;
    fieldState?: 'error';
};
export {};
