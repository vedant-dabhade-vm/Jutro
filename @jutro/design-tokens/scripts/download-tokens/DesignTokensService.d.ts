import { CommitDetails, Theme } from './types';
export declare class DesignTokensService {
    private githubToken;
    private branchName;
    private httpClient;
    constructor({ githubToken, branchName, }: {
        githubToken: string;
        branchName: string;
    });
    get authorizationHeader(): string;
    private getTokenFileUrl;
    private getTokenFilePathEntries;
    private downloadTokenFile;
    private downloadThemeTokenFiles;
    downloadEnterpriseTokenFiles(): Promise<void>;
    downloadConsumerTokenFiles(): Promise<void>;
    downloadOxygenTokenFiles(): Promise<void>;
    getLatestCommitDetails(branchName: string): Promise<CommitDetails>;
    commitThemeChanges(theme: Theme | Theme[], commitDetails: CommitDetails, skipCommit: boolean, skipGenerationScripts?: boolean): void;
}
