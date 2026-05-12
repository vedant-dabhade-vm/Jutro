import React from 'react';
type AccordionCardContextType = {
    expanded: boolean;
    disabled: boolean;
    title?: string;
};
export declare const AccordionCardProvider: React.Provider<AccordionCardContextType>;
export declare const useAccordionCardState: () => {
    expanded: boolean;
    disabled: boolean;
    title?: string;
};
export {};
