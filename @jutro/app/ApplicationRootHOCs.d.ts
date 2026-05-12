import type { ReactNode } from 'react';
export type RootHOCType = (body: ReactNode) => ReactNode;
export type RootHOCsType = RootHOCType | Array<RootHOCType>;
/**
 * Applies the HOCs to the body of the application.
 *
 * @param {React.ReactNode} body - The application body
 * @param {RootHOCsType} rootHOCs - HOC which provides store, e.g. Redux composing function
 * @returns {React.ReactNode} - The wrapped application body
 */
export declare function applyHOCs(body: ReactNode, rootHOCs?: RootHOCsType): ReactNode;
