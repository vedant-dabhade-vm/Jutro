import type { G11nData, G11nStore } from './types';
/**
 * Store globalization data in memory.
 */
export declare const createG11nMemoryStore: (initialState?: Partial<G11nData>) => G11nStore;
