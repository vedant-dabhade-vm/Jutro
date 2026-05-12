import type { SdkConfiguration } from '@digitalsdk/generator';
import { BaseCommand } from '@jutro/cli-common';
import type { CliConfiguration, Credentials } from '../../types/index';
export default class JutroSdkCli extends BaseCommand {
    static description: string;
    static flags: any;
    init(): Promise<void>;
    catch(err: Error): Promise<void>;
    private promptForCredentials;
    private promptForAllCredentials;
    getAllCredentials(configs: Array<CliConfiguration>, basicUsername?: string, basicPassword?: string): Promise<Credentials>;
    run(): Promise<void>;
}
export declare const mergeConfigWithCredentials: (sdkConfig: CliConfiguration[], credentials: Credentials) => SdkConfiguration[];
