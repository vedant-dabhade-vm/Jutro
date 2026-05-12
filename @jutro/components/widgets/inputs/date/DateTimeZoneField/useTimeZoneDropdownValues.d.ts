import { IntlMessageShape } from '@jutro/prop-types';
import { TimezoneCode } from './timezones';
type TimezoneDropdownValue = {
    code: TimezoneCode;
    name?: IntlMessageShape | string;
};
/**
 *
 * @param {TimezoneCode[] | undefined} timezoneIncludeList List of IANA timezone strings that will be
 * returned in timeZoneValues.
 *
 * @returns {[TimeZoneCode, TimezoneDropdownValue[]]} The first value will be the name of
 * the first IANA timzone that matches the current user's timezone, or the current iana timezone
 * if there is no matching timezone in the list. The second value will be the list of timezones,
 * filtered if necessary in the shape of a TimeZoneValue, an object with the code of the timezone and a
 * formatted name that includes the code and the time offset agains UTC.
 *
 */
export declare const useTimeZoneDropdownValues: (timezoneIncludeList?: TimezoneCode[]) => [TimezoneCode | string, TimezoneDropdownValue[]];
export {};
