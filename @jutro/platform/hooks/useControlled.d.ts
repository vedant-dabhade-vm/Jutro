/**
 * Hook to handle state for both controlled and uncontrolled components.
 * If value is passed (controlled component), it returns from the hook. `setState` function do nothing in that case.
 * If value is not passed (uncontrolled component), it works as `useState` and keeps internal state of the component
 * @returns same tuple as `useState`
 */
export declare const useControlled: <ControlledValue extends unknown, DefaultValue extends unknown = undefined>({ value: controlledValue, defaultValue, }: {
    value: ControlledValue | undefined;
    defaultValue: DefaultValue;
}) => [value: ControlledValue | DefaultValue, setValue: (newValue: ControlledValue | DefaultValue) => void];
