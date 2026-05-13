import { DependenciesTypes } from '@jutro/types-cli';
export declare const jutroPlatformPackages: string[];
/**
 * Retrieve the application version from the package file
 *
 * @param {string} packageSource - path to the package.json file of the app
 * @returns {string} - consumer application version
 */
export declare const getDependencyVersion: (packageSource: string, dependencyFilter: (dependency: string) => boolean) => string | null;
/**
 * Returns missing dependencies from package.json from any key (e.g., dependencies, devDependencies and peerDependencies)
 *
 * @param {string} packageSource - path to the package.json file of the app
 * @param {keyof DependenciesTypes} key - package.json key (dependencies, devDependencies and peerDependencies)
 * @param {DependenciesTypes[key]} values - all the dependencies declared in that key
 * @returns {DependenciesTypes[key]} - missing dependencies that are not already declared in the package.json
 */
export declare const checkDependencies: <T extends never>(packageSource: string, key: T, values: DependenciesTypes[T]) => DependenciesTypes[T] | null;
/**
 * Retrieves the consumer jutro-core version from the package.json file
 *
 * @returns {string} - consumer jutro-core version
 */
export declare const getJutroVersion: (packageJsonPath?: string) => string | null;
/**
 * Given an array of string dependencies return the first @jutro package found
 * or undefined if none are found
 *
 * @param {string[]} dependencies - a string array of dependencies
 * @returns {string|undefined} - the first instance of a @jutro package in the array
 */
export declare const getJutroDependency: (dependencies: string[]) => string | undefined;
/**
 * Determines if a dependency is a @jutro package
 *
 * @param {string} dependency - the dependency to test
 * @returns {boolean} - if the dependency is a @jutro package
 */
export declare const isAJutroDependency: (dependency: string) => boolean;
