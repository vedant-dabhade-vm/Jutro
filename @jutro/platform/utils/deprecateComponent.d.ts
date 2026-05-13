import React from 'react';
import { LogDeprecationMessageArgTypes } from './logDeprecationMessage';
export declare function deprecateComponent<TComponent extends React.ComponentType<any>>(Component: TComponent, deprecationLogMessages: LogDeprecationMessageArgTypes): TComponent;
