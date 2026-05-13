/// <reference types="react" />
import { SelectValue } from '../../../types';
/**
 * Hook for
 *
 * @param value value of the multiple select
 * @param isExpanded determines if the tags should be displayed without collapsing
 * @param containerRef ref to the container where ResizeObserver will connected to
 * @param tagsContainerRef ref to direct parent of the tags
 * @param setCollapsedTags function to set the number of collapsed tags in state
 */
export declare const useResize: <TValue extends SelectValue>(params: {
    value: TValue[];
    isExpanded: boolean;
    containerRef: React.MutableRefObject<HTMLDivElement | null>;
    tagsContainerRef: React.MutableRefObject<HTMLDivElement | null>;
    setCollapsedTags: React.Dispatch<React.SetStateAction<number>>;
}) => void;
