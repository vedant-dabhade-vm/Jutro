import React from 'react';
import { ProgressBarType } from './types';
type OverrideWizardConfig = {
    onStartWizard?: () => void;
    onFinishWizard?: () => void;
    onCancelWizard?: () => void;
};
export declare const overrideWizardHandlers: (config: OverrideWizardConfig) => any;
export declare const WizardStepProgressBar: (stepNames?: string[]) => React.ComponentClass<Pick<any, string | number | symbol>, any> & import("react-router").WithRouterStatics<({ basePath, steps, location }: any) => React.JSX.Element>;
export declare const CustomProgressBar: (renderProgressBar: any, progressPropName: string) => React.ComponentClass<Pick<any, string | number | symbol>, any> & import("react-router").WithRouterStatics<({ basePath, steps, location }: any) => React.DetailedReactHTMLElement<{
    [x: string]: number;
}, HTMLElement>>;
export declare const handleEditorRenderProgressBar: (progressBarType: ProgressBarType, renderProgressBar: any, progressPropName: string, stepNames?: string[]) => false | (React.ComponentClass<Pick<any, string | number | symbol>, any> & import("react-router").WithRouterStatics<({ basePath, steps, location }: any) => React.JSX.Element>) | undefined;
export declare const handleEditorRenderActionBar: (renderActionBar: any) => (actions: any, actionsLayout: any) => React.JSX.Element;
export {};
