/**
 * Get icon classes from an icon string. If 'icon' is a string without spaces, this function will return by default solid icon class (e.g. 'gw {icon}').
 * If icon has '_' in its name it will be replaced by '-'.
 * If 'icon' is a string with spaces, it will split it and return '{icon[0]} {icon[1]} ...'.
 * In order to provide regular icon a string with spaces should be used (e.g. 'gw gw-check').
 * If a brand icon is used (e.g. 'facebook') brand prefix 'mir' will be added.
 * If the specific icon is not prefixed with 'mi-', it will be added.
 * If icon is prefixed with 'mi-' material icons round 'mir' prefix will be added.
 * If icon has 'gw-' prefix gwIcon will be generated, this icon will have "gw" class
 *
 * @param {string} icon
 * @returns {string} icon class with the appropriate variant, if provided
 */
export declare const getIconClasses: (icon: string) => string;
export declare const isGwIcon: (icon?: string) => boolean;
export declare const isCustomIcon: (icon?: string) => boolean;
export declare const isHexColor: (color?: string) => boolean;
export declare const gwIconsIconPrefix = "gw-";
export declare const gwCustomIconsIconPrefix = "cust-";
