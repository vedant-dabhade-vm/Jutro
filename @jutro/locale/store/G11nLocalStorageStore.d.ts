import type { G11nData, G11nStore } from './types';
type G11nLocalStorageStoreOptions = {
    /**
     * Unique name
     */
    name: string;
};
/**
 * Persistent globalization data store. Uses localStorage as a storage.
 */
export declare const createG11nLocalStorageStore: ({ name }: G11nLocalStorageStoreOptions, initialState?: Partial<G11nData>) => G11nStore;
export {};
