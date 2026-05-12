import React from 'react';
export type AccordionContextValue = {
    isAccordionOpen: (id: string) => boolean;
    toggleAccordionOpen: (id: string) => void;
    stateCallBack: (id: string[]) => void;
    showFrame: boolean;
    cardHeadingLevel: 1 | 2 | 3 | 4 | 5 | 6;
};
export declare const AccordionContext: React.Context<AccordionContextValue>;
