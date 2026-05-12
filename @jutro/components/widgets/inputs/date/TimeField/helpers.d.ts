import { Time, TimeFieldSelectOption } from './types';
export declare function generateTimeIntervals(intervalPeriod: number, format: string, min?: Time | boolean, max?: Time | boolean): Array<TimeFieldSelectOption>;
export declare function filterOptions<T extends Pick<TimeFieldSelectOption, 'value'>>({ value }: T, rawInput: string): boolean;
export declare function isInRange(value?: Date | Time, min?: Time | boolean, max?: Time | boolean): boolean;
