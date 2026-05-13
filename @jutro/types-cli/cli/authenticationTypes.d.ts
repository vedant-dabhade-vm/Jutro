export declare enum MFAOptions {
    NONE = "NONE",
    CODE_ONLY = "CODE_ONLY",
    CODE_AND_PUSH = "CODE_AND_PUSH"
}
export declare enum SelectedMFA {
    CODE = "code",
    PUSH = "push"
}
export type AuthenticationResponseType = {
    failed?: boolean;
    mfaType: MFAOptions;
    isOIE?: boolean;
};
export type MFAPromptResponseType = {
    type: SelectedMFA.PUSH;
} | {
    type: SelectedMFA.CODE;
    code: string;
};
