/// <reference types="react" />
import { Wizard, WizardPage } from './__editor__/Wizard.editor';
export declare const EditorConfigurations: {
    WizardPageEditorConfig: import("@jutro/components/jutro-editor").EditorComponentConfig<{
        children: import("react").ReactNode;
        id: string;
        knockoutPath?: string | undefined;
        location: object;
        subTitle?: string | undefined;
        title?: string | undefined;
        className?: string | undefined;
        customHeader?: boolean | undefined;
        customPanel?: boolean | undefined;
        renderHeader?: import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>> | undefined;
        renderPanel?: import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>> | undefined;
    }>;
    WizardEditorConfig: import("@jutro/components/jutro-editor").EditorComponentConfig<{
        actionBarLayout: "default" | "spaceEvenly";
        basePath: string;
        baseRoute: string;
        className?: string | undefined;
        buttonProps: object;
        cancelPath: string;
        finishPath: string;
        knockoutPath: string;
        location: object;
        history: object;
        match: object;
        staticContext: object;
        componentMap: object;
        children: import("react").ReactElement<{
            children: import("react").ReactNode;
            id: string;
            knockoutPath?: string | undefined;
            location: object;
            subTitle?: string | undefined;
            title?: string | undefined;
            className?: string | undefined;
            customHeader?: boolean | undefined;
            customPanel?: boolean | undefined;
            renderHeader?: import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>> | undefined;
            renderPanel?: import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>> | undefined;
        }, string | import("react").JSXElementConstructor<any>>;
        renderProgressBar?: any;
        renderActionBar?: any;
        progressPropName: any;
        progressBarType: import("./__editor__/types").ProgressBarType;
        customActionBar?: boolean | undefined;
        stepNames?: string[] | undefined;
        configureStepsMode?: boolean | undefined;
    }>;
};
export { WizardPage, Wizard };
