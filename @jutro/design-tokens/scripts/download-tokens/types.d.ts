export type Theme = 'Consumer' | 'Enterprise' | 'Oxygen';
export type TokenLevels = {
    Component: string;
    Semantic: string;
    Global: string;
};
export type TokenPathConfig = Record<Theme, TokenLevels>;
export type GithubCommitsResponse = {
    sha: string;
    commit: {
        author: {
            date: string;
        };
    };
};
export type CommitDetails = {
    sha: string;
    commitDate: string;
};
