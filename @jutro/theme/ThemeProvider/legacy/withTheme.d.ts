import React from 'react';
/**
 * Create a HOC wrapper that injects 'theme' as a prop
 *
 * @deprecated since v10.6.0. Please use `useTheme` hook instead
 * @param {React.Component} ComponentToWrap - component to wrap
 * @returns {React.Component} wrapped component
 */
export declare const withTheme: (ComponentToWrap: React.ComponentType) => React.ComponentType;
