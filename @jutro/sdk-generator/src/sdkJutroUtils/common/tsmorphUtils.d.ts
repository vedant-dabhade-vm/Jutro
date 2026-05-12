import { Project } from 'ts-morph';
import type { Symbol, Type } from 'ts-morph';
export declare const getNamedExportType: ({ project, filePath, exportName, }: {
    project: Project;
    filePath: string;
    exportName: string;
}) => Type;
export declare const getReturnTypeFromFunctionType: ({ functionType, }: {
    functionType: Type;
}) => Type;
export declare const getFirstParameterTypeFromFunctionType: ({ functionType, }: {
    functionType: Type;
}) => Type;
export declare const getPropertyTypeFromObjectType: ({ objectType, propertyName, }: {
    objectType: Type;
    propertyName: string;
}) => Type | undefined;
export declare const getTypeFromSymbol: ({ objectType, }: {
    objectType: Symbol;
}) => Type;
