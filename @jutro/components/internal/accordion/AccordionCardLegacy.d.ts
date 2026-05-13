import React from 'react';
import type { AccordionCardProps } from './types';
/**
 * The `AccordionCard` component offers Card-like behavior inside an `Accordion`. It accepts
 * most of the same properties as Card (except 'isOpen' and 'onToggleOpen' which is managed
 * by the containing Accordion).
 *
 * @example
 * <Accordion>
 *     <AccordionCard id="card1">Card 1 Content</AccordionCard>
 *     <AccordionCard id="card2">Card 2 Content</AccordionCard>
 * </Accordion>
 */
export declare const AccordionCardLegacy: React.FC<AccordionCardProps>;
