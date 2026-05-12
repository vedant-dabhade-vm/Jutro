/**
 * @typedef {typeof LookupField.propTypes} LookupFieldPropTypes
 * @extends FieldComponent<PropTypes.InferProps<LookupFieldPropTypes>>
 */
export class LookupField extends FieldComponent<PropTypes.InferProps<{
    /**
     * Array of choice objects to display
     */
    availableValues: PropTypes.Requireable<(NonNullable<PropTypes.InferProps<{
        type: PropTypes.Validator<string>;
        isDisabled: PropTypes.Requireable<boolean>;
        id?: React.Validator<string | number | null | undefined> | undefined;
        displayName?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
        iconClassName?: React.Validator<string | null | undefined> | undefined;
        iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
        iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
    }> | PropTypes.InferProps<{
        type: PropTypes.Validator<string>;
        isDisabled: PropTypes.Requireable<boolean>;
        code?: React.Validator<string | number | null | undefined> | undefined;
        name?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
        iconClassName?: React.Validator<string | null | undefined> | undefined;
        iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
        iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
    }> | null | undefined> | null | undefined)[]>;
    /**
     * Description for available option types
     */
    optionTypes: PropTypes.Requireable<(PropTypes.InferProps<{
        type: PropTypes.Validator<string>;
        icon: PropTypes.Validator<NonNullable<NonNullable<PropTypes.ReactComponentLike | PropTypes.ReactElementLike | null | undefined>>>;
        className: PropTypes.Requireable<string>;
        displayName: PropTypes.Validator<NonNullable<import("@jutro/prop-types").IntlMessageShape>>;
    }> | null | undefined)[]>;
    /**
     * The message to display when a new option is being created by the user
     */
    createNewMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    /**
     * Sets the default field value on render if there is a default value; needs `onValueChange` to work
     */
    defaultValue: PropTypes.Requireable<NonNullable<PropTypes.InferProps<{
        type: PropTypes.Validator<string>;
        isDisabled: PropTypes.Requireable<boolean>;
        id?: React.Validator<string | number | null | undefined> | undefined;
        displayName?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
        iconClassName?: React.Validator<string | null | undefined> | undefined;
        iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
        iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
    }> | PropTypes.InferProps<{
        type: PropTypes.Validator<string>;
        isDisabled: PropTypes.Requireable<boolean>;
        code?: React.Validator<string | number | null | undefined> | undefined;
        name?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
        iconClassName?: React.Validator<string | null | undefined> | undefined;
        iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
        iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
    }> | null | undefined>>;
    /**
     * If true, ClearIndicator will be shown
     */
    isClearable: PropTypes.Requireable<boolean>;
    /**
     * Function for asynchronous data loading
     */
    onLoadValues: PropTypes.Requireable<(...args: any[]) => any>;
    /**
     * Callback when a new item is created
     */
    onAddNew: PropTypes.Requireable<(...args: any[]) => any>;
    /**
     * If true, the "recently viewed" bar will be shown
     */
    showRecentlyViewed: PropTypes.Requireable<boolean>;
    /**
     * The message to display for the "recently viewed" bar.
     */
    recentlyViewedMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    /**
     * Value to display in the component
     */
    value: PropTypes.Requireable<NonNullable<PropTypes.InferProps<{
        type: PropTypes.Validator<string>;
        isDisabled: PropTypes.Requireable<boolean>;
        id?: React.Validator<string | number | null | undefined> | undefined;
        displayName?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
        iconClassName?: React.Validator<string | null | undefined> | undefined;
        iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
        iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
    }> | PropTypes.InferProps<{
        type: PropTypes.Validator<string>;
        isDisabled: PropTypes.Requireable<boolean>;
        code?: React.Validator<string | number | null | undefined> | undefined;
        name?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
        iconClassName?: React.Validator<string | null | undefined> | undefined;
        iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
        iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
    }> | null | undefined>>;
    /**
     * Should dropdown be initially opened
     */
    isInitiallyOpen: PropTypes.Requireable<boolean>;
    /**
     * Map of CSS class names for overriding individual parts of the component's styles
     */
    internalClassNames: PropTypes.Requireable<object>;
    /**
     * The format of the value
     */
    dataType: React.Requireable<string>;
    id: PropTypes.Validator<string>;
    label: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    secondaryLabel: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    secondaryLabelId: PropTypes.Requireable<string>;
    tooltip: PropTypes.Requireable<NonNullable<string | PropTypes.InferProps<React.WeakValidationMap<import("@jutro/prop-types").NestedTooltipShape>> | null | undefined>>;
    placeholder: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    required: PropTypes.Requireable<boolean | (unknown[] & {
        0: boolean;
        1: import("@jutro/prop-types").IntlMessageShape | null | undefined;
        length: number;
    })>;
    schemaRequired: PropTypes.Requireable<boolean>; /**
     * Should dropdown be initially opened
     */
    readOnly: PropTypes.Requireable<boolean>;
    disabled: PropTypes.Requireable<boolean>;
    nullable: PropTypes.Requireable<boolean>;
    visible: PropTypes.Requireable<boolean>;
    autoTrim: PropTypes.Requireable<boolean>;
    onValueChange: PropTypes.Requireable<(...args: any[]) => any>;
    onValidationChange: PropTypes.Requireable<(...args: any[]) => any>;
    onBlur: PropTypes.Requireable<(...args: any[]) => any>;
    onFocus: PropTypes.Requireable<(...args: any[]) => any>;
    model: PropTypes.Requireable<object>;
    path: PropTypes.Requireable<string>;
    showErrors: PropTypes.Requireable<boolean>;
    showRequired: PropTypes.Requireable<boolean>;
    showOptional: PropTypes.Requireable<boolean>;
    validationMessages: PropTypes.Requireable<(import("@jutro/prop-types").IntlMessageShape | null | undefined)[]>;
    layout: PropTypes.Requireable<string>;
    hideLabel: PropTypes.Requireable<boolean>;
    className: PropTypes.Requireable<string>;
    contentContainerClassName: PropTypes.Requireable<string>;
    controlClassName: PropTypes.Requireable<string>;
    labelClassName: PropTypes.Requireable<string>;
    secondaryLabelClassName: PropTypes.Requireable<string>;
    labelContainerClassName: PropTypes.Requireable<string>;
    showValidationIcon: PropTypes.Requireable<boolean>;
    dataPath: PropTypes.Requireable<string>;
    validator: PropTypes.Requireable<PropTypes.InferProps<{
        pattern: PropTypes.Validator<string>;
        message: PropTypes.Validator<NonNullable<import("@jutro/prop-types").IntlMessageShape>>;
    }>>;
    requiredFieldValidationMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    successMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    messageProps: PropTypes.Requireable<PropTypes.InferProps<{
        requiredField: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
    }>>;
    labelPosition: PropTypes.Requireable<string>;
    phone: PropTypes.Requireable<object>;
    phoneWide: PropTypes.Requireable<object>;
    tablet: PropTypes.Requireable<object>;
    inputType: PropTypes.Requireable<string>;
    testId: PropTypes.Requireable<string>;
    registerValidation: PropTypes.Validator<any>;
    enableMultipleValidation: PropTypes.Validator<any>;
    validateOnUnmount: PropTypes.Requireable<boolean>;
}>> {
    static propTypes: {
        /**
         * Array of choice objects to display
         */
        availableValues: PropTypes.Requireable<(NonNullable<PropTypes.InferProps<{
            type: PropTypes.Validator<string>;
            isDisabled: PropTypes.Requireable<boolean>;
            id?: React.Validator<string | number | null | undefined> | undefined;
            displayName?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
            iconClassName?: React.Validator<string | null | undefined> | undefined;
            iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
            iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
        }> | PropTypes.InferProps<{
            type: PropTypes.Validator<string>;
            isDisabled: PropTypes.Requireable<boolean>;
            code?: React.Validator<string | number | null | undefined> | undefined;
            name?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
            iconClassName?: React.Validator<string | null | undefined> | undefined;
            iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
            iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
        }> | null | undefined> | null | undefined)[]>;
        /**
         * Description for available option types
         */
        optionTypes: PropTypes.Requireable<(PropTypes.InferProps<{
            type: PropTypes.Validator<string>;
            icon: PropTypes.Validator<NonNullable<NonNullable<PropTypes.ReactComponentLike | PropTypes.ReactElementLike | null | undefined>>>;
            className: PropTypes.Requireable<string>;
            displayName: PropTypes.Validator<NonNullable<import("@jutro/prop-types").IntlMessageShape>>;
        }> | null | undefined)[]>;
        /**
         * The message to display when a new option is being created by the user
         */
        createNewMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        /**
         * Sets the default field value on render if there is a default value; needs `onValueChange` to work
         */
        defaultValue: PropTypes.Requireable<NonNullable<PropTypes.InferProps<{
            type: PropTypes.Validator<string>;
            isDisabled: PropTypes.Requireable<boolean>;
            id?: React.Validator<string | number | null | undefined> | undefined;
            displayName?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
            iconClassName?: React.Validator<string | null | undefined> | undefined;
            iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
            iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
        }> | PropTypes.InferProps<{
            type: PropTypes.Validator<string>;
            isDisabled: PropTypes.Requireable<boolean>;
            code?: React.Validator<string | number | null | undefined> | undefined;
            name?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
            iconClassName?: React.Validator<string | null | undefined> | undefined;
            iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
            iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
        }> | null | undefined>>;
        /**
         * If true, ClearIndicator will be shown
         */
        isClearable: PropTypes.Requireable<boolean>;
        /**
         * Function for asynchronous data loading
         */
        onLoadValues: PropTypes.Requireable<(...args: any[]) => any>;
        /**
         * Callback when a new item is created
         */
        onAddNew: PropTypes.Requireable<(...args: any[]) => any>;
        /**
         * If true, the "recently viewed" bar will be shown
         */
        showRecentlyViewed: PropTypes.Requireable<boolean>;
        /**
         * The message to display for the "recently viewed" bar.
         */
        recentlyViewedMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        /**
         * Value to display in the component
         */
        value: PropTypes.Requireable<NonNullable<PropTypes.InferProps<{
            type: PropTypes.Validator<string>;
            isDisabled: PropTypes.Requireable<boolean>;
            id?: React.Validator<string | number | null | undefined> | undefined;
            displayName?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
            iconClassName?: React.Validator<string | null | undefined> | undefined;
            iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
            iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
        }> | PropTypes.InferProps<{
            type: PropTypes.Validator<string>;
            isDisabled: PropTypes.Requireable<boolean>;
            code?: React.Validator<string | number | null | undefined> | undefined;
            name?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
            iconClassName?: React.Validator<string | null | undefined> | undefined;
            iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
            iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
        }> | null | undefined>>;
        /**
         * Should dropdown be initially opened
         */
        isInitiallyOpen: PropTypes.Requireable<boolean>;
        /**
         * Map of CSS class names for overriding individual parts of the component's styles
         */
        internalClassNames: PropTypes.Requireable<object>;
        /**
         * The format of the value
         */
        dataType: React.Requireable<string>;
        id: PropTypes.Validator<string>;
        label: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        secondaryLabel: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        secondaryLabelId: PropTypes.Requireable<string>;
        tooltip: PropTypes.Requireable<NonNullable<string | PropTypes.InferProps<React.WeakValidationMap<import("@jutro/prop-types").NestedTooltipShape>> | null | undefined>>;
        placeholder: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        required: PropTypes.Requireable<boolean | (unknown[] & {
            0: boolean;
            1: import("@jutro/prop-types").IntlMessageShape | null | undefined;
            length: number;
        })>;
        schemaRequired: PropTypes.Requireable<boolean>; /**
         * Should dropdown be initially opened
         */
        readOnly: PropTypes.Requireable<boolean>;
        disabled: PropTypes.Requireable<boolean>;
        nullable: PropTypes.Requireable<boolean>;
        visible: PropTypes.Requireable<boolean>;
        autoTrim: PropTypes.Requireable<boolean>;
        onValueChange: PropTypes.Requireable<(...args: any[]) => any>;
        onValidationChange: PropTypes.Requireable<(...args: any[]) => any>;
        onBlur: PropTypes.Requireable<(...args: any[]) => any>;
        onFocus: PropTypes.Requireable<(...args: any[]) => any>;
        model: PropTypes.Requireable<object>;
        path: PropTypes.Requireable<string>;
        showErrors: PropTypes.Requireable<boolean>;
        showRequired: PropTypes.Requireable<boolean>;
        showOptional: PropTypes.Requireable<boolean>;
        validationMessages: PropTypes.Requireable<(import("@jutro/prop-types").IntlMessageShape | null | undefined)[]>;
        layout: PropTypes.Requireable<string>;
        hideLabel: PropTypes.Requireable<boolean>;
        className: PropTypes.Requireable<string>;
        contentContainerClassName: PropTypes.Requireable<string>;
        controlClassName: PropTypes.Requireable<string>;
        labelClassName: PropTypes.Requireable<string>;
        secondaryLabelClassName: PropTypes.Requireable<string>;
        labelContainerClassName: PropTypes.Requireable<string>;
        showValidationIcon: PropTypes.Requireable<boolean>;
        dataPath: PropTypes.Requireable<string>;
        validator: PropTypes.Requireable<PropTypes.InferProps<{
            pattern: PropTypes.Validator<string>;
            message: PropTypes.Validator<NonNullable<import("@jutro/prop-types").IntlMessageShape>>;
        }>>;
        requiredFieldValidationMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        successMessage: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        messageProps: PropTypes.Requireable<PropTypes.InferProps<{
            requiredField: PropTypes.Requireable<import("@jutro/prop-types").IntlMessageShape>;
        }>>;
        labelPosition: PropTypes.Requireable<string>;
        phone: PropTypes.Requireable<object>;
        phoneWide: PropTypes.Requireable<object>;
        tablet: PropTypes.Requireable<object>;
        inputType: PropTypes.Requireable<string>;
        testId: PropTypes.Requireable<string>;
        registerValidation: PropTypes.Validator<any>;
        enableMultipleValidation: PropTypes.Validator<any>;
        validateOnUnmount: PropTypes.Requireable<boolean>;
    };
    static defaultProps: {
        createNewMessage: {
            id: string;
            defaultMessage: string;
        };
        isClearable: boolean;
        dataType: string;
        autoTrim: boolean;
        required: boolean;
        schemaRequired: boolean;
        readOnly: boolean;
        disabled: boolean;
        showErrors: boolean;
        hideLabel: boolean;
        showValidationIcon: boolean;
        dataPath: string;
        labelPosition: string;
    };
    constructor(props: any);
    noDeprecationWarnings: string;
    translateObjectValue: (targetValue: any) => any;
    /**
     * handle value change
     * @param {object} value
     */
    handleValueChange: (value: object) => void;
    beforeValue: any;
    getMatchedValue: (value: any, availableValues: any) => any;
    renderControlReadOnly(breakpointProps: any): any;
    renderLabel(breakpointProps: any): React.ReactElement<any, string | React.JSXElementConstructor<any>>;
    renderValidationIcon(...args: any[]): React.JSX.Element | null;
    renderValidationMessagesContainer(...args: any[]): React.JSX.Element | null;
    renderControl(breakpointProps: any, { isValid, labelId }: {
        isValid: any;
        labelId: any;
    }): React.JSX.Element;
    recent: (NonNullable<PropTypes.InferProps<{
        type: PropTypes.Validator<string>;
        isDisabled: PropTypes.Requireable<boolean>;
        id?: React.Validator<string | number | null | undefined> | undefined;
        displayName?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
        iconClassName?: React.Validator<string | null | undefined> | undefined;
        iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
        iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
    }> | PropTypes.InferProps<{
        type: PropTypes.Validator<string>;
        isDisabled: PropTypes.Requireable<boolean>;
        code?: React.Validator<string | number | null | undefined> | undefined;
        name?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
        iconClassName?: React.Validator<string | null | undefined> | undefined;
        iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
        iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
    }> | null | undefined> | null | undefined)[] | null | undefined;
    state: {
        recent: (NonNullable<PropTypes.InferProps<{
            type: PropTypes.Validator<string>;
            isDisabled: PropTypes.Requireable<boolean>;
            id?: React.Validator<string | number | null | undefined> | undefined;
            displayName?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
            iconClassName?: React.Validator<string | null | undefined> | undefined;
            iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
            iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
        }> | PropTypes.InferProps<{
            type: PropTypes.Validator<string>;
            isDisabled: PropTypes.Requireable<boolean>;
            code?: React.Validator<string | number | null | undefined> | undefined;
            name?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
            icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
            iconClassName?: React.Validator<string | null | undefined> | undefined;
            iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
            iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
        }> | null | undefined> | null | undefined)[] | null | undefined;
    };
    loadValues: (onLoadValues: any) => (...args: any[]) => Promise<(NonNullable<PropTypes.InferProps<{
        type: PropTypes.Validator<string>;
        isDisabled: PropTypes.Requireable<boolean>;
        id?: React.Validator<string | number | null | undefined> | undefined;
        displayName?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
        iconClassName?: React.Validator<string | null | undefined> | undefined;
        iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
        iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
    }> | PropTypes.InferProps<{
        type: PropTypes.Validator<string>;
        isDisabled: PropTypes.Requireable<boolean>;
        code?: React.Validator<string | number | null | undefined> | undefined;
        name?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        subtitle?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        secondaryLabel?: React.Validator<import("@jutro/prop-types").IntlMessageShape | null | undefined> | undefined;
        icon?: React.Validator<string | React.ComponentType<{}> | null | undefined> | undefined;
        iconClassName?: React.Validator<string | null | undefined> | undefined;
        iconPosition?: React.Validator<"left" | "right" | null | undefined> | undefined;
        iconSize?: React.Validator<"small" | "medium" | "large" | null | undefined> | undefined;
    }> | null | undefined> | null | undefined)[] | null | undefined>;
    onMenuClose: () => void;
}
export type LookupFieldPropTypes = typeof LookupField.propTypes;
import PropTypes from "prop-types";
import React from "react";
import { FieldComponent } from "../FieldComponent/FieldComponent_DEPRECATED";
