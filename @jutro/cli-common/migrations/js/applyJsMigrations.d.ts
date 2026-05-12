import { JsMigrationScriptType, MigrationBundleType, MigratorApiVersionEnum } from '@jutro/types-cli';
/**
 * Applies JavaScript migrations to files matching a specified pattern.
 *
 * This higher-order function takes a file name pattern and optional ignore patterns,
 * and returns a function that applies the provided JavaScript migration scripts
 * to all matching files. It utilizes `jscodeshift` to perform the codemod operations.
 *
 * @param {string} jsFileNamePattern - The glob pattern to match JavaScript/TypeScript files (e.g., '**\/*.js').
 * @param {string[]} [ignorePathPatterns] - Optional array of glob patterns to exclude from migration (e.g., ['node_modules/**']).
 * @returns {(jsMigrations: JsMigrationScriptType<MigratorApiVersionEnum>[], parser?: string) => void}
 *          A function that accepts an array of migration scripts and an optional parser,
 *          then applies the migrations to the matched files.
 *
 * @example
 * applyJsMigrations('src/**\/*.js', ['node_modules/**'])([
 *   {
 *     description: 'Add new import statement',
 *     action: (source) => {
 *       source.insertImportSpecifier('newFunction', 'new-module');
 *       return source;
 *     },
 *   },
 * ]);
 */
export declare const applyJsMigrations: (jsFileNamePattern: string, ignorePathPatterns?: string[]) => (jsMigrations: JsMigrationScriptType<MigratorApiVersionEnum>[], parser?: string) => void;
export declare const applyJsMigration: (fileNamePattern: string) => (migrationBundle: MigrationBundleType<MigratorApiVersionEnum>, fromVersion: string | null, packagePath?: string) => void;
