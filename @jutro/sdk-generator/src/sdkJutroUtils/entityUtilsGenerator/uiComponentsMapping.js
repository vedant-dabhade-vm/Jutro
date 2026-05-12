"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getImportsForField = exports.getUIdataForField = void 0;
const tsmorphUtils_1 = require("../common/tsmorphUtils");
const getUIdataForField = (fieldSymbol, fieldSchema) => {
    if (!fieldSchema || !fieldSymbol) {
        return null;
    }
    const fieldType = (0, tsmorphUtils_1.getTypeFromSymbol)({ objectType: fieldSymbol });
    const { format: schemaFormat, 'x-gw-choices': choices } = fieldSchema;
    const hasChoices = choices !== undefined;
    const isRequiredField = !fieldSymbol.isOptional();
    if (fieldType.isBoolean()) {
        return { isBooleanUI: true, isRequiredField };
    }
    if (hasChoices &&
        (isTypeKeyType(fieldType) || isProductModelChoice(fieldType))) {
        return { isSelectUI: true, castToTypeKey: true, isRequiredField };
    }
    if (hasChoices && fieldType.isString()) {
        return { isSelectUI: true, isRequiredField };
    }
    if (isMonetaryAmountType(fieldType)) {
        return { isMonetaryAmountUI: true, isRequiredField };
    }
    if (fieldType.isNumber()) {
        return { isNumberUI: true, isRequiredField };
    }
    if (fieldType.isString() && schemaFormat === 'gw-bigdecimal') {
        return { isNumberUI: true, castToString: true, isRequiredField };
    }
    if (fieldType.isString() && schemaFormat === 'date') {
        return { isDateUI: true, isRequiredField };
    }
    if (fieldType.isString() && schemaFormat === 'date-time') {
        return { isDateTimeUI: true, isRequiredField };
    }
    if (fieldType.isString()) {
        return { isTextUI: true, isRequiredField };
    }
    return null;
};
exports.getUIdataForField = getUIdataForField;
const isTypeKeyType = (fieldType) => {
    var _a, _b;
    return ((_a = fieldType.getSymbol()) === null || _a === void 0 ? void 0 : _a.getName()) === 'TypeKeyReference' ||
        ((_b = fieldType.getAliasSymbol()) === null || _b === void 0 ? void 0 : _b.getName()) === 'TypeKeyReference';
};
const isMonetaryAmountType = (fieldType) => {
    var _a, _b;
    return ((_a = fieldType.getSymbol()) === null || _a === void 0 ? void 0 : _a.getName()) === 'MonetaryAmount' ||
        ((_b = fieldType.getAliasSymbol()) === null || _b === void 0 ? void 0 : _b.getName()) === 'MonetaryAmount';
};
const isProductModelChoice = (fieldType) => {
    var _a, _b;
    return ((_a = fieldType.getSymbol()) === null || _a === void 0 ? void 0 : _a.getName()) === 'ProductModelChoice' ||
        ((_b = fieldType.getAliasSymbol()) === null || _b === void 0 ? void 0 : _b.getName()) === 'ProductModelChoice';
};
const getImportsForField = (fieldType) => {
    if ('isTextUI' in fieldType) {
        return {
            root: ['TextInput', 'TextArea', 'TextInputProps', 'TextAreaProps'],
            internal: ['TextFieldProps'],
        };
    }
    if ('isNumberUI' in fieldType) {
        return {
            root: ['NumberInput', 'NumberInputProps'],
            internal: ['NumberFieldProps'],
        };
    }
    if ('isSelectUI' in fieldType) {
        return {
            root: ['Select', 'SelectOption', 'SelectProps'],
            internal: ['SelectFieldProps', 'getChoices'],
        };
    }
    if ('isMonetaryAmountUI' in fieldType) {
        return {
            root: ['CurrencyInput', 'CurrencyInputProps'],
            internal: ['MonetaryAmountFieldProps'],
        };
    }
    if ('isDateUI' in fieldType) {
        return {
            new: ['DatePicker', 'DatePickerProps'],
            internal: ['DateFieldProps', 'useDateState'],
        };
    }
    if ('isDateTimeUI' in fieldType) {
        return {
            new: [
                'DatePicker',
                'TimePicker',
                'DatePickerProps',
                'TimePickerProps',
            ],
            internal: ['DateTimeFieldProps', 'useDateTimeState'],
        };
    }
    return {
        new: ['ToggleButtonGroup', 'ToggleButton', 'ToggleButtonGroupProps'],
        internal: ['BooleanFieldProps'],
    };
};
exports.getImportsForField = getImportsForField;
