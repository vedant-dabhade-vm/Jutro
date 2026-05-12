import React, { ReactNode } from 'react';
/**
 * This component is used to annouce currently selected grid item in calendar components - date, month or year.
 * This is done because NVDA have some problems with reading elements with tabIndex=-1, and we must have -1
 * because calendar have to be navigated by arrows, not by tabs. So, we set aria-hidden on our grid, and instead
 * render the currently focused element in the GridFocusAnnouncer component. It's invisible and doesn't take any space,
 * but it read it's content on every change similar to aria-live
 */
export declare const GridFocusAnnouncer: React.FC<{
    children: ReactNode;
}>;
