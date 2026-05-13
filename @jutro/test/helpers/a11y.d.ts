import { JestAxeConfigureOptions } from 'jest-axe';
import type { ReactElement } from 'react';
import { RenderOptions } from '../render/types';
/**
 * Check if provided ReactElement has some A11Y violations.
 */
export declare const checkA11yViolations: (node: ReactElement, options?: {
    axeOptions?: JestAxeConfigureOptions;
    renderOptions?: RenderOptions;
}) => Promise<void>;
