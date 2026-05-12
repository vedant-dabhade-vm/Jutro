import React from 'react';
/**
 * This hook is creating helper functions to help with focus management
 * in the multiple selection kind of dropdown selects
 * @param triggerRef - dropdown button trigger React ref
 */
export declare const useMultipleSelectionFocusUtils: (triggerRef: React.MutableRefObject<HTMLElement | null>, containerRef: React.MutableRefObject<HTMLDivElement | null>, optionsRef?: React.MutableRefObject<HTMLUListElement | null>) => {
    moveFocusToFirstTag: () => void;
    moveFocusToLastTag: () => void;
    moveFocusDropdownTriggerElement: () => void;
    moveFocusToOptionsElement: () => void;
    moveTagFocusToLeft: (event: React.KeyboardEvent<HTMLElement>) => void;
    moveTagFocusToRight: (event: React.KeyboardEvent<HTMLElement>) => void;
    moveFocusToPreviousTag: (event: React.KeyboardEvent<HTMLElement>, tagsContainerRef: React.MutableRefObject<HTMLDivElement | null>) => void;
    moveFocusToTagAtIndex: (tagIndex: number, tagsContainerRef: React.MutableRefObject<HTMLDivElement | null>) => void;
};
