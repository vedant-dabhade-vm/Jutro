import React from 'react';
export type ApplyThemeProps = {
    applyLocally?: boolean;
    appRootClassName: string;
};
export declare const ApplyTheme: React.ForwardRefExoticComponent<ApplyThemeProps & {
    children?: React.ReactNode;
} & React.RefAttributes<HTMLDivElement>>;
