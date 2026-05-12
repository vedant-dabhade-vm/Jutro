import type { StateCreator } from 'zustand/vanilla';
import { G11nData, G11nState } from './types';
export declare const getG11nStateCreator: (initialState?: Partial<G11nData>) => StateCreator<G11nState>;
