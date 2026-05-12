import { FC } from 'react';
import type { GetUserConfirmation, RoutingContentProps } from './types';
export declare const RouterWithHistory: FC<Partial<RoutingContentProps> & {
    getUserConfirmation: GetUserConfirmation;
}>;
