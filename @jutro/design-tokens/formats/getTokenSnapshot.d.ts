import StyleDictionary from 'style-dictionary';
type TypographyTokenValue = Record<string, {
    value: string;
    variable: string;
}>;
export type SimpleSnapshotTokenShape = {
    value: string;
    type: string;
    variable: string;
};
export type TypographySnapshotTokenShape = {
    value: TypographyTokenValue;
    type: string;
};
export type SnapshotTokenShape = SimpleSnapshotTokenShape | TypographySnapshotTokenShape;
export declare const getTokenSnapshot: () => StyleDictionary.Named<StyleDictionary.Format>;
export {};
