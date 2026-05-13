import { ButtonHTMLAttributes, ReactElement, ReactNode } from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
type AccordionHeaderProps = {
    /**
     *  Message rendered as the title for the AccordionCard.
     *  It becomes optional and won't be rendered by default, when the dangerouslySetHeader property is provided.
     */
    title: IntlMessageShape;
    /**
     * Custom header component to be displayed in the AccordionCard instead of title.
     * It takes precedence over title prop when both are defined
     */
    dangerouslySetHeader?: ReactNode;
} | {
    /**
     *  Message rendered as the title for the AccordionCard.
     *  It becomes optional and won't be rendered by default, when the dangerouslySetHeader property is provided.
     */
    title?: IntlMessageShape;
    /**
     * Custom header component to be displayed in the AccordionCard instead of title.
     * It takes precedence over title prop when both are defined
     */
    dangerouslySetHeader: ReactNode;
};
export type AccordionCardProps = {
    /**
     * If true, the entire AccordionCard component will be disabled and proper styles will be applied
     * @default false
     */
    disabled?: boolean;
    /**
     * If true, the AccordionCard will be expanded on initial load
     * @default false
     */
    initialExpanded?: boolean;
    /**
     * Additional className that will be passed to the root of the AccordionCard component
     */
    className?: string;
} & AccordionHeaderProps & ButtonHTMLAttributes<HTMLButtonElement>;
export type AccordionProps = {
    /**
     * Accepts one or many AccordionCards that will be rendered in context of this Accordion container
     */
    children: ReactElement<AccordionCardProps> | ReactElement<AccordionCardProps>[];
    /**
     * Additional className that will be passed to the root of the Accordion component
     */
    className?: string;
    /**
     * If true, the dividers between AccordionCards in the container will be hidden
     * @default false
     */
    hideDivider?: boolean;
    /**
     * Allows to change the position of the chevron icon for all the AccordionCards in the container
     * @default 'right'
     */
    chevronPosition?: 'left' | 'right';
    /**
     * Defines the hierarchical level of AccordionCard allowing assistive technologies to convey the correct heading structure to users.
     * Default value is 3 to position AccordionCard under h1 sections and h2 subsection in the context of a typical document structure.
     * @default 3,
     */
    cardHeadingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
};
export {};
