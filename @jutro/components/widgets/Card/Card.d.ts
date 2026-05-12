import React, { ReactNode } from 'react';
import type { HTMLAttributes } from 'react';
import { IntlMessageShape, NestedTooltipShape } from '@jutro/prop-types';
import { CardHeaderAlignment } from './CardHeader';
export type CardHeaderProps = {
    /**
     * The header title to be displayed in the Card
     */
    title?: IntlMessageShape;
    /**
     * Subtitle of the Card
     */
    subTitle?: IntlMessageShape;
    /**
     * Alignment of the header
     */
    headerAlignment?: CardHeaderAlignment;
    /**
     * Callback to render a header title component to be displayed in the Card Header
     */
    renderHeader?: (title?: IntlMessageShape) => ReactNode;
    /**
     * Card header tooltip
     */
    tooltip?: NestedTooltipShape;
    /**
     * An additional CSS class name for header
     */
    headerClassName?: string;
};
export type CardProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & CardHeaderProps & {
    /**
     * A unique ID of this card
     */
    id?: string;
    /**
     * Callback to override default and render a custom Header for Card
     */
    renderCardHeader?: (headerProps: CardHeaderProps) => ReactNode;
    /**
     * CSS class name for this component
     */
    className?: string;
    /**
     * The children elements to render inside of the Card body
     */
    children?: ReactNode;
    /**
     * Support for legacy styling, to look like a Panel
     */
    isPanel?: boolean;
    /**
     * Content spans the entire width, applies only to the panel
     */
    fullWidth?: boolean;
};
export declare const Card: React.FC<CardProps>;
