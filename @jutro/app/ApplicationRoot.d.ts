import React from 'react';
import type { ErrorBoundaryProps } from '@jutro/components';
import type { IntlMessageShape } from '@jutro/prop-types';
import type { GlobalizedContentProps } from './internationalization/GlobalizedContent';
import type { AuthRouteProps } from './routing/AuthRoute';
import type { RoutingContentProps } from './routing/types';
import type { ApplicationContentProps } from './ApplicationContent';
import type { RootHOCsType } from './ApplicationRootHOCs';
type RenamedRoutingProps = Partial<Omit<RoutingContentProps, 'routerComponent'> & {
    Router: RoutingContentProps['routerComponent'];
}>;
type RenamedGlobalizationProps = Partial<Omit<GlobalizedContentProps, 'persistToLocalStorage' | 'persistToURL' | 'store'> & {
    g11nStore: GlobalizedContentProps['store'];
}>;
type RenamedAuthProps = Partial<Pick<AuthRouteProps, 'authComponent' | 'authErrorComponent' | 'disableAuthErrorsHandling'> & {
    disableAuthForApplicationRoot: boolean;
}>;
type RenamedApplicationProps = Partial<Omit<ApplicationContentProps, 'isAuthenticated' | 'mainComponent'>> & {
    main: ApplicationContentProps['mainComponent'];
};
export type ApplicationRootProps = {
    appName: IntlMessageShape;
    errorBoundary?: React.ComponentClass<ErrorBoundaryProps>;
    onError?: ErrorBoundaryProps['onError'];
    rootHOCs?: RootHOCsType;
} & RenamedRoutingProps & RenamedGlobalizationProps & RenamedAuthProps & RenamedApplicationProps;
/**
 * A root-level component that takes care of application-level
 * concerns for you:
 * -- internationalization
 * -- routing
 * -- error handling (uncaught)
 * If the application requires a custom HOC, rootHOCs render prop
 * can be used, e.g. <ApplicationRoot rootHOCs={composeRedux(store)} />.
 * Array of HOCs are applied in order starting with first to last and then
 * ErrorBoundary is added.
 *
 * @param messages
 */
export declare const ApplicationRoot: React.FC<ApplicationRootProps>;
export {};
