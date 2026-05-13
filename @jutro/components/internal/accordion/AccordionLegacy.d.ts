import React, { ReactElement } from 'react';
import { AccordionCardProps } from './types';
export type AccordionProps = {
    /**
     * Used to identify the accordion
     */
    id?: string;
    /**
     * An array containing the ids of accordion cards which should be expanded
     */
    accordionStates?: string[];
    /**
     * Changes the font weight of the accordion header to bold, set to `true` by default
     */
    boldFont?: boolean;
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * The children elements to render inside this component
     */
    children?: ReactElement<AccordionCardProps> | ReactElement<AccordionCardProps>[];
    /**
     * Optional flag indicating whether other accordion cards should be collapsed when one is expanded
     */
    closeOthers?: boolean;
    /**
     * The optional id of the accordion card to be opened by default
     */
    defaultOpenedId?: string;
    /**
     * Disables the accordion
     */
    disabled?: boolean;
    /**
     * Shows the accordion borders when true, set to `true` by default
     */
    showFrame?: boolean;
    /**
     * A function called when an accordion card is expanded by the user
     */
    onUpdateAccordionStates?: (openedAccordions: string[]) => void;
    /**
     * Defines the hierarchical level of AccordionCard allowing assistive technologies to convey the correct heading structure to users.
     * Default value is 3 to position AccordionCard under h1 sections and h2 subsection in the context of a typical document structure.
     * @default 3,
     */
    cardHeadingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
};
/**
 * The `Accordion` component is used to surround a set of `Card` components so that the user can open or close them.
 *
 * @typedef {typeof AccordionLegacy.propTypes} AccordionPropTypes
 */
export declare const AccordionLegacy: React.FC<AccordionProps>;
