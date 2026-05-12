import { ReactElement } from 'react';
import { IntlMessageShape } from '@jutro/prop-types';
export type AccordionCardProps = {
    /**
     * Used to identify the header
     */
    id: string;
    /**
     * Shows a chevron in the header
     */
    chevron?: boolean;
    /**
     * Position of the chevron
     */
    chevronAlignment?: 'left' | 'right';
    /**
     * Additional styles for the whole card
     */
    className?: string;
    /**
     * Additional styles for Collapse
     */
    collapseClassName?: string;
    /**
     * Additional styles for card body inside Collapse
     */
    cardBodyClassName?: string;
    /**
     * Additional styles for card header title
     */
    cardTitleClassName?: string;
    /**
     * Additional styles for the card header
     */
    cardHeadingClassName?: string;
    /**
     * Additional props passed to card header
     */
    cardHeadingProps?: Record<string, unknown>;
    /**
     * Indicates if there is an error within the card contents. Changes visual appearience if set to true.
     */
    errorState?: boolean;
    /**
     *  Message rendered as the title for the header
     */
    title?: IntlMessageShape;
    /**
     * Callback to render a custom header to be displayed in the Accordion
     */
    renderHeader?: (isOpen: boolean, id: string, headerClassName: string) => ReactElement;
    /**
     * Indicates if the card should be collapsible
     */
    isCollapsible?: boolean;
    /**
     * Allow content to overflow container size
     */
    allowOverflowContent?: boolean;
    /**
     * Custom callback when card heading is clicked
     */
    onCardHeadingClicked?: () => void;
    children?: React.ReactNode;
};
