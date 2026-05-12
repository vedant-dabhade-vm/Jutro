import React, { ReactElement } from 'react';
import type { IconType } from '@jutro/components/internal';
import { IntlMessageShape } from '@jutro/prop-types';
type BurgerAppSwitcherButtonProps = {
    className?: string;
    title: IntlMessageShape;
    icon?: IconType;
    renderAppSwitcher: (onResolve?: () => void) => ReactElement;
};
/**
 * The `BurgerAppSwitcherButton` component is designed as a container for burgerMenu appSwitcherAccordion
 */
export declare const BurgerAppSwitcherButton: React.FC<BurgerAppSwitcherButtonProps>;
export {};
