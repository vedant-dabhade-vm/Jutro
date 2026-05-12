export declare const createOnAuthHandler: (getAccessToken: () => Promise<string | undefined> | string | undefined) => (() => Promise<{
    headers: {
        Authorization: string;
    };
}>);
