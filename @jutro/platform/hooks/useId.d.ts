/**
 * Returns an id. Suitable to be used on DOM elements.
 * @param args.prefix - A prefix to be prepended to the id.
 * @param args.default - Returns default as-is, without any additional generation. Prefix takes priority over default.
 * @returns A id.
 */
export declare const useId: (args?: {
    default?: string;
    prefix?: string;
}) => string;
