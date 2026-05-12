import json5 from 'json5';
export declare const json5Loader: {
    test: RegExp;
    type: string;
    parser: {
        parse: typeof json5.parse;
    };
};
export declare const svgGwIconLoaderRule: {
    test: RegExp;
    use: (string | {
        loader: string;
    })[];
};
