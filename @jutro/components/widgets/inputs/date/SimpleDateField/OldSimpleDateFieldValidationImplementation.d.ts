import { OldFieldComponentValidationImplementation } from '../../FieldComponent/OldFieldComponentValidationImplementation';
/**
 * Implements all the validation methods used on SimpleDateField.
 */
export declare class OldSimpleDateFieldValidationImplementation extends OldFieldComponentValidationImplementation {
    bind(entityToBind: this): Partial<this>;
    getValidationMessages(): Array<string>;
}
