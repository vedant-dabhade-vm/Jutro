import j from 'jscodeshift';
export declare const stripNewlines: (input: string) => string;
export declare const lastPath: (c: j.Collection<any>) => j.ASTPath;
export declare const formatWithPrettier: (input: string, parser?: string) => string;
export declare const getMemberExists: (root: j.Collection<any>, className: string, name: string) => boolean;
/**
 * Inserts statement after existing import declarations.
 * If no imports exist inserts at beginning of AST.
 *
 * @param {j.Collection} root - the AST to insert the statement into
 * @param {j.Statement} newStatement - the statement to be inserted
 */
export declare const insertAfterImports: (root: j.Collection<any>, newStatement: j.Statement | string) => void;
