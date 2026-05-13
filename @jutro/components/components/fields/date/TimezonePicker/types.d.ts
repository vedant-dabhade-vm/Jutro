import type { ComboboxProps } from '../../dropdowns/Combobox/types';
import type { DropdownOnChangeEvent } from '../../dropdowns/types';
import { IANA_TIMEZONES } from './timezones';
type IANATimezone = (typeof IANA_TIMEZONES)[number];
export type JutroTimezone = {
    timezone: IANATimezone;
};
type TimezonePickerOverriddenProps = {
    /**
     * Callback fired when component value is changed.
     */
    onChange?: (event: DropdownOnChangeEvent<JutroTimezone | null>, value: JutroTimezone | null) => void;
    /**
     * Takes precedence over initialValue. If passed, the component works in controlled mode.
     * The empty value is `null`
     */
    value?: JutroTimezone | null;
    /**
     * Initial value of input.
     * If value prop is specified along with this prop, this prop's value is discarded.
     */
    initialValue?: JutroTimezone | null;
};
type TimezonePickerOwnProps = {
    /**
     * List of options in IANA format, by default all possible timezones are displayed.
     */
    availableTimezones?: IANATimezone[];
};
export type TimezonePickerProps = Omit<ComboboxProps, keyof TimezonePickerOverriddenProps> & TimezonePickerOverriddenProps & TimezonePickerOwnProps;
export {};
