import { Config } from 'style-dictionary';
type BuildParams = {
    config: Config;
    customTransformsPath?: string;
    customVariableToTokenMapPath?: string;
};
export declare function build({ config, customTransformsPath, customVariableToTokenMapPath, }: BuildParams): Promise<void>;
export {};
