import type { ChangeEvent, InputHTMLAttributes } from 'react';
import type { IntlMessageShape } from '@jutro/prop-types';
type SwitchOwnProps = {
    /**
     * CSS class passed to root element of the switch component
     */
    className?: string;
    /**
     * Initial checked of switch. If true, switch is checked, if false it is unchecked.
     * If `checked` prop is specified along with this prop, this prop is discarded.
     * @default false
     */
    initialChecked?: boolean;
    /**
     * State of switch. If true, switch is checked, if false it is unchecked.
     * Takes precedence over initialChecked.
     * If this prop is passed, component works in controlled mode and its value
     * will change only if this prop changes.
     */
    checked?: boolean;
    /**
     * onChange callback. Gets event as first argument and parsed input value as a second argument
     */
    onChange?: (event: ChangeEvent<HTMLInputElement>, value: boolean) => void;
    /**
     * If true, component is rendered in disabled state
     * @default false
     */
    disabled?: boolean;
    /**
     * Label associated with switch, also passed as a default value to 'aria-label'
     */
    label: IntlMessageShape;
    /**
     * Allows to select label position.
     * @default 'top'
     */
    labelPosition?: 'top' | 'left';
    /**
     * If true, the label is not visible.
     * @default false
     */
    hideLabel?: boolean;
};
type OverriddenProps = keyof SwitchOwnProps | 'type';
type SwitchNativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, OverriddenProps>;
export type SwitchProps = Omit<SwitchOwnProps & SwitchNativeProps, 'readOnly' | 'type' | 'role'>;
export {};
