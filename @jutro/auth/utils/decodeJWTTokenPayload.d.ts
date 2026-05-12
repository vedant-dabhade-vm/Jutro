/**
 * Decode JWT payload from token
 *
 * @param {string} token JWT token
 * @returns {object} JTW payload
 */
export type JSONValue = string | boolean | number | null | Array<JSONValue> | {
    [key: string]: JSONValue;
};
export declare const decodeJWTTokenPayload: (token: string) => Record<string, JSONValue>;
