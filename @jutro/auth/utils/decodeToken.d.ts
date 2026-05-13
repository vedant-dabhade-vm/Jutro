export type JWTObject = {
    header: Record<string, string>;
    payload: Record<string, string>;
    signature: string;
};
export declare const decodeToken: (token: string) => JWTObject | null;
