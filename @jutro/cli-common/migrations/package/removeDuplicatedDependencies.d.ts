import { PackageJson } from 'type-fest';
/**
 * Given an applications package source, returns an updated package removing all duplicated dependencies.
 * If no dependencies are duplicated the function will return the original package.json.
 * If dependencies are duplicated in devDependencies or peerDependencies they will be removed from that
 * field and be included only as a normal dependency.
 *
 * @param {PackageJson} packageSource - the package.json to remove duplicates from
 *
 * @returns {PackageJson} - Updated version of the package.json
 */
export declare const removeDuplicatedDependencies: (packageSource: PackageJson) => PackageJson;
