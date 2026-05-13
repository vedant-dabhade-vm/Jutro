export function NavRoutes({ routes, resolveComponentMap, resolveComponent, }: {
    routes: any;
    resolveComponentMap: any;
    resolveComponent: any;
}): React.JSX.Element;
export namespace NavRoutes {
    namespace propTypes {
        const routes: PropTypes.Validator<object>;
        const resolveComponentMap: PropTypes.Validator<object>;
        const resolveComponent: PropTypes.Requireable<(...args: any[]) => any>;
    }
    namespace defaultProps {
        export { resolveComponentFromMap as resolveComponent };
    }
}
import React from "react";
import PropTypes from "prop-types";
import { resolveComponentFromMap } from "../resolveComponentFromMap";
