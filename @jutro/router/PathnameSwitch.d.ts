import React from 'react';
type PathnameSwitchProps = {
    children: React.ReactNode;
};
/**
 * This component optimizes React router's Switch component by not mutating the matched routes,
 * avoiding unnecessary React tree renderings. Also, we listen only for path changes, not Location key changes.
 */
export declare const PathnameSwitch: React.FC<PathnameSwitchProps>;
export {};
