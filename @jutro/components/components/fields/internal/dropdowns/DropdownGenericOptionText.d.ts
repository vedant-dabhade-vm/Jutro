import React from 'react';
type DropdownGenericOptionTextProps = {
    type?: 'normal' | 'symbol';
    /**
     * If passed will truncate overflowed text
     */
    truncated?: boolean;
    align?: 'right' | 'left';
    children?: React.ReactNode;
};
export declare const DropdownGenericOptionText: React.FC<DropdownGenericOptionTextProps>;
export {};
