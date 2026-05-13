/**
 * Given the path to a package's root directory examines the package.json to ensure
 * - no unused or missing dependencies
 * - there are no duplicate dependencies
 * - dependencies are strictly versioned
 *
 * Expects a .depcheckrc.js to exist at the same level as each package.json
 * which contains a list of dependencies to be ignored by the validation.
 *
 * @param packageRoot - the path to the packages root directory
 */
declare const validateDependencies: (packageRoot: string) => Promise<void>;
export { validateDependencies };
