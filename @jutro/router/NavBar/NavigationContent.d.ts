export function NavigationContent({ routes, contextSwitcher, renderContextSwitcher: RenderContextSwitcher, nestedRoutesComponent, alignment, className: classNameProp, contextSwitcherClassName, navBarRef, }: {
    routes: any;
    contextSwitcher: any;
    renderContextSwitcher: any;
    nestedRoutesComponent: any;
    alignment: any;
    className: any;
    contextSwitcherClassName: any;
    navBarRef: any;
}): React.JSX.Element;
export namespace NavigationContent {
    namespace propTypes {
        export { routesShape as routes };
        export { contextSwitcherShape as contextSwitcher };
        export const alignment: PropTypes.Requireable<string>;
        export const className: PropTypes.Requireable<string>;
        export const contextSwitcherClassName: PropTypes.Requireable<string>;
        export const renderContextSwitcher: PropTypes.Requireable<(...args: any[]) => any>;
        export const navBarRef: PropTypes.Requireable<PropTypes.InferProps<{
            current: PropTypes.Requireable<Object>;
        }>>;
    }
}
import React from "react";
import { routesShape } from "@jutro/prop-types";
import { contextSwitcherShape } from "@jutro/prop-types";
import PropTypes from "prop-types";
