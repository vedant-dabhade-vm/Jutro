export declare const notInstalledMessage = "Your application is not installed. Please be sure to install it via npm or yarn.";
/**
 * Checks if the application has a 'node_modules' folder to infer if its installation.
 *
 * @returns {boolean} - True if the application is installed, false otherwise
 */
export declare const checkAppInstallation: (path?: string) => boolean;
