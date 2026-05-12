import type { KeyboardEvent } from 'react';
export declare function moveFocusToNextField(event: KeyboardEvent<HTMLInputElement>, inputs: {
    current: HTMLInputElement | null;
    next: HTMLInputElement | null;
}): void;
export declare function moveFocusToPrevField(event: KeyboardEvent<HTMLInputElement>, inputs: {
    current: HTMLInputElement | null;
    prev: HTMLInputElement | null;
}): void;
