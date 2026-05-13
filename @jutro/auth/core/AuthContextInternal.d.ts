import React from 'react';
import type { AuthContextInternalValue } from './types';
export declare const AuthContextInternal: React.Context<AuthContextInternalValue | undefined>;
export declare const useAuthInternal: () => AuthContextInternalValue;
