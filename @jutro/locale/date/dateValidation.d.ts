import { DateValueShape } from '@jutro/prop-types';
/**
 * @deprecated since v10.6.0
 */
export declare function isDateInRange(date: Date, minDateShape?: DateValueShape, maxDateShape?: DateValueShape, includeTime?: boolean): {
    fulfillMinRequirement: boolean;
    fulfillMaxRequirement: boolean;
};
/**
 * @deprecated since v10.6.0
 */
export declare function validateDateUserInput(input: string | undefined, patterns: string[]): boolean;
