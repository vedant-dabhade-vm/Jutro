export declare const assertIsInput: (element: HTMLElement | null | undefined) => asserts element is HTMLInputElement;
export declare const assertIsAnchor: (element: HTMLElement | null | undefined) => asserts element is HTMLAnchorElement;
export declare const assertIsLink: (element: HTMLElement | null | undefined) => asserts element is HTMLLinkElement;
export declare const assertIsElement: (element: HTMLElement | null | undefined) => asserts element is HTMLElement;
export declare const assertIsNotNull: <T>(value: T | null) => asserts value is NonNullable<T>;
