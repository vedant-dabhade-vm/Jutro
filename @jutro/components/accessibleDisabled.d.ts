export declare const muteCallbacks: <TProps extends Record<string, unknown>, TKeys extends keyof TProps & `on${string}`>(props: TProps) => { [TKey in TKeys]: TProps[TKey]; };
export declare const isAccessibleDisabled: (configPath: string) => boolean;
