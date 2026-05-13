import { AppSwitcherApp, AppSwitcherGroup, Separator } from '@jutro/prop-types';
export type SeparatorWithId = Separator & {
    id: string;
};
type GroupItemsWithId = AppSwitcherApp & {
    id: string;
};
export type GroupWithId = (Omit<AppSwitcherGroup, 'items'> & {
    items: GroupItemsWithId[];
}) & {
    id: string;
};
export type AppWithId = AppSwitcherApp & {
    id: string;
};
export type ItemWithId = GroupWithId | AppWithId | SeparatorWithId;
export type ItemOrSeparatorWithId = AppWithId | SeparatorWithId;
export {};
