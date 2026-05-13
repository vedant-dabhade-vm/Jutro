import { AppSwitcherApp as App, AppSwitcherGroup as Group, AppSwitcherItem as Item, Separator } from '@jutro/prop-types';
import { AppWithId, GroupWithId, ItemWithId, SeparatorWithId } from './types';
export declare const isSeparator: (item: Item | ItemWithId) => item is Separator | SeparatorWithId;
export declare const isGroup: (item: Item | ItemWithId) => item is Group | GroupWithId;
export declare const isApp: (item: Item | ItemWithId) => item is App | AppWithId;
