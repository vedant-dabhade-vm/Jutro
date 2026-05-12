import React from 'react';
type AccordionContextType = {
    hideDivider: boolean;
    chevronPosition: 'left' | 'right';
    cardHeadingLevel: 1 | 2 | 3 | 4 | 5 | 6;
};
export declare const AccordionProvider: React.Provider<AccordionContextType>;
export declare const useAccordion: () => AccordionContextType;
export {};
