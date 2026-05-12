export type I18nMessageObjectType = {
    [key: string]: string | I18nMessageObjectType;
};
export type I18nExtractedMessagesType = {
    id: string;
    defaultMessage: string;
    description?: string;
}[];
export type I18nExtractedMetadataMessageType = {
    filenamePattern: string;
    outputDir: string;
    globIgnores?: string[];
};
