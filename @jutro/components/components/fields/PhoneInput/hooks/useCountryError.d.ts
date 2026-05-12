import { ISOCountryCode, PhoneNumber } from '../types';
type useCountryErrorOptions = (countries?: Array<ISOCountryCode>, value?: PhoneNumber, initialValue?: PhoneNumber) => void;
export declare const useCountryError: useCountryErrorOptions;
export {};
