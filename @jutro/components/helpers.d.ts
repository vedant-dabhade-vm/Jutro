/**
 * trackMethod
 * @param {Function | undefined} callback
 * @param {string} topic
 * @param {any} payload
 * @returns {function(): void}
 */
export declare function trackMethod<T extends Function>(callback?: T, topic?: string, payload?: unknown): (...args: unknown[]) => void;
