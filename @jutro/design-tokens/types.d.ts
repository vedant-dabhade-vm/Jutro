import type { Config, Dictionary, TransformedToken } from 'style-dictionary';
export type ExtendedDictionary = Omit<Dictionary, 'allTokens'> & {
    allTokens: (TransformedToken & {
        originalType?: 'typography';
        compositeToken?: string;
    })[];
};
export type ConfigExtend = Omit<Config, 'source'>;
