export declare const generateApiClassFile: ({ destinationDirPath, apiFileName, typesToImport, methods, domainName, urlPath, actionMap, generateBatchSimplified, }: {
    destinationDirPath: string;
    apiFileName: string;
    typesToImport: string[];
    methods: string;
    domainName: string;
    urlPath: string[];
    actionMap: {
        [key: string]: {
            [key: string]: string;
        };
    };
    generateBatchSimplified: boolean;
}) => Promise<void>;
