export type CheckboxViewProps = {
    /**
     * If true, component is rendered in disabled state
     * @default false
     */
    disabled?: boolean;
    /**
     * State of checkbox. If true, checkbox is checked, if false it is unchecked.
     * Takes precedence over initialChecked.
     * If this prop is passed, component works in controlled mode and its value
     * will change only if this prop changes.
     */
    checked?: boolean;
};
