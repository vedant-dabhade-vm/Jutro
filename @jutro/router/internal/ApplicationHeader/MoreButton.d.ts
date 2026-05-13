export function createMoreButton({ routes }: {
    routes: any;
}): {
    nestedRoutesComponent: ({ focused, id }: {
        focused: any;
        id: any;
    }) => React.JSX.Element;
    routes: {
        path: string;
    }[];
};
import React from "react";
