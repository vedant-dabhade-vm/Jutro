import React from 'react';
export type ChildrenProp<TSlot = Record<string, unknown>, TElement = React.ReactNode> = (TElement | TElement[]) | ((bag: TSlot) => React.ReactElement);
