/**
 * Lock the storage to not be modified by others
 */
export function lock(): boolean;
export function unlock(): void;
export let isLocked: boolean;
export function getTokenByKey(key: string): string;
export function setToken(key: string, token: string): void;
export function removeTokenByKey(key: string): void;
export function getAccessToken(): string;
export function getIdToken(): string;
export function clear(): void;
