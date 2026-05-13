import React from 'react';
import type { ThemeContextValue } from '../types';
/**
 * Render by invoking a render prop with 'theme'.
 * This is an alternative to using ThemeContext.Consumer directly. Useful for consuming without
 * using a HOC.
 *
 * @deprecated since v10.6.0. Please use `useTheme` hook instead
 * @param {Function} renderProp - render method to be invoked by the ThemeContext
 * @returns {React.ReactNode} returns JSX wrapping the invocation of the 'renderProp'
 */
export declare const renderWithTheme: (renderProp: (theme: ThemeContextValue) => React.ReactNode) => React.ReactNode;
