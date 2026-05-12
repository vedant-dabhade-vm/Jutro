import React from 'react';
import { type LinkLegacyProps } from '@jutro/components/internal';
import type { IntlMessageShape } from '@jutro/prop-types';
export type BreadcrumbLinkProps = LinkLegacyProps & {
    text: IntlMessageShape;
};
export type BreadcrumbProps = {
    /**
     * Additional class to wrap the component
     */
    className?: string;
    /**
     * Takes an array of objects, each item contains props for the used Link type component
     */
    links: BreadcrumbLinkProps[];
    /**
     * RenderProp function to generate the component that makes up the breadcrumb
     */
    renderLinkTrigger?: (props: BreadcrumbLinkProps) => React.ReactNode;
    /**
     * Determines if the last item is a link
     */
    lastItemClickable?: boolean;
    /**
     * Determines if the backLink includes the word "Back" or just an "arrow" icon
     */
    backLinkWithoutText?: boolean;
};
/**
 * Displays a "breadcrumb" of links to previous pages with anchor tags or Link components
 */
export declare const Breadcrumb: React.FC<BreadcrumbProps>;
