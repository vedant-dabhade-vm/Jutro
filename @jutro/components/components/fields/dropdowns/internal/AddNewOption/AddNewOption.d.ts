import React from 'react';
type AddNewOptionProps = {
    addNewValue: string;
    onAddNew: (value: string) => void;
    setSelection: (value: boolean) => void;
};
export declare const AddNewOption: React.FC<AddNewOptionProps>;
export {};
