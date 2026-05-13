import { Config } from '../Config';
declare class CliCommonConfig extends Config {
    get cliLogo(): string;
    get cliLogger(): string;
    get cliLogoFont(): string;
}
declare const _default: CliCommonConfig;
export default _default;
