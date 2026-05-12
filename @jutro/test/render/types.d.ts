import type { ComponentType, PropsWithChildren } from 'react';
import type { MemoryRouterProps, RouterProps } from 'react-router-dom';
import type { RenderOptions as RenderOptionsRTL } from '@testing-library/react';
import type { BreakpointType } from '@jutro/layout';
import { ModalNextProvider } from '@jutro/components';
import { ThemeProvider } from '@jutro/theme';
import type { GlobalizationProviderProps } from '@jutro/locale';
export type BreakpointTrackerProviderProps = PropsWithChildren<{
    breakpoint?: BreakpointType | 'desktop';
}>;
export type ProviderConfig<Props = PropsWithChildren<Record<string, any>> | any> = {
    provider?: ComponentType<Props>;
    disable?: boolean;
    props?: Props;
};
export type Providers = {
    router: ProviderConfig<PropsWithChildren<MemoryRouterProps>> | ProviderConfig<RouterProps>;
    globalization: ProviderConfig<GlobalizationProviderProps>;
    modalNext: ProviderConfig<React.ComponentProps<typeof ModalNextProvider>>;
    theme: ProviderConfig<React.ComponentProps<typeof ThemeProvider>>;
    breakpointTracker: ProviderConfig<BreakpointTrackerProviderProps>;
    [key: string]: ProviderConfig;
};
export type RenderOptions = RenderOptionsRTL & {
    providers?: Partial<Providers>;
};
