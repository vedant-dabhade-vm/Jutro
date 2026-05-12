/**
 * Read the package.json file from consumer application and return it.
 * If it can't be found, return null
 *
 * @param {string} source - path to read the application package from
 * @returns {object} - application package data
 */
export declare const getConsumerApplicationPackage: (source: string) => any;
