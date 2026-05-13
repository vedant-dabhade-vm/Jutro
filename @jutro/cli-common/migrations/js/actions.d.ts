import { AddComponentPropType, AddMethodDefinitionToClassType, AddPropertyDefinitionToClassType, CopyCallExpressionArgumentsType, GetNewNameType, InsertArrowFunctionDeclarationType, InsertCallExpressionType, InsertDefaultImportSpecifierType, InsertFunctionDeclarationType, InsertImportDeclarationType, InsertImportSpecifierType, InsertVariableDeclarationType, MigrateImportSpecifierType, RemoveCallExpressionType, RemoveComponentPropType, RemoveComponentUsageType, RemoveIdentifierType, RemoveImportBySourceType, RemoveImportDeclarationType, RemoveImportSpecifierIfNotUsedType, RemoveImportSpecifierType, RemoveVariableDeclarationType, RenameCallExpressionObjectPropertyType, RenameCallExpressionType, RenameComponentPropType, RenameComponentType, RenameIdentifierType, RenameImportDeclarationType, RenameLocalSpecifierType, ReplaceCallExpressionType, ReplaceCallExpressionWithJSXType, ReplaceImportSpecifierAndUsagesType, ReplaceImportSpecifierType, ReplaceUseContextWithHookType, WrapComponentChildrenType } from '@jutro/types-cli';
export declare const registerCodemodActions: () => void;
/**
 * Add a prop to all instances of a Component
 * When passing a string literal the value must be wrapped in quotes
 * e.g. '"my literal value"'
 */
export declare const addComponentProp: AddComponentPropType;
export declare const addMethodDefinitionToClass: AddMethodDefinitionToClassType;
export declare const addPropertyDefinitionToClass: AddPropertyDefinitionToClassType;
export declare const removeComponentProp: RemoveComponentPropType;
export declare const renameComponentProp: RenameComponentPropType;
/**
 * Removes an import specifier from an import declaration.
 * If the import declaration would be empty after the removal - remove the declaration.
 * An import specifier is a named entity within an import block e.g. { Component }
 */
export declare const removeImportSpecifier: RemoveImportSpecifierType;
/**
 * Inserts an import specifier for a given source module.
 * If no matching source is found, will attempt to insert as a new import declaration.
 * An import specifier is a named entity within an import block e.g. { Component }
 */
export declare const insertImportSpecifier: InsertImportSpecifierType;
export declare const migrateImportSpecifier: MigrateImportSpecifierType;
export declare const removeImportBySource: RemoveImportBySourceType;
export declare const replaceImportSpecifier: ReplaceImportSpecifierType;
export declare const replaceImportSpecifierAndUsages: ReplaceImportSpecifierAndUsagesType;
/**
 * Removes an import declaration from the AST.
 * An import declaration is an entire import block e.g. import React, { Component } from 'react';.
 */
export declare const removeImportDeclaration: RemoveImportDeclarationType;
export declare const renameImportDeclaration: RenameImportDeclarationType;
/**
 * Inserts a default import specifier for a given source module.
 * If no matching source is found, will attempt to insert as a new import declaration.
 * Will replace an existing default specifier if one exists.
 * A default import specifier is the first specifier in an import block e.g. import React from ...
 */
export declare const insertDefaultImportSpecifier: InsertDefaultImportSpecifierType;
/**
 * copy the arguments in the AST node for a call expression and store it in the codeshift
 */
export declare const copyCallExpressionArguments: CopyCallExpressionArgumentsType;
/**
 * Used to determine if the Jutro custom actions have been registered to the jscodeshift instance
 */
export declare function customJutroAction(): void;
/**
 * Inserts a new arrow function declaration into the AST.
 * Will insert the function after other existing functions, or if no
 * function declarations exist after any imports.
 */
export declare const insertArrowFunctionDeclaration: InsertArrowFunctionDeclarationType;
export declare const insertCallExpression: InsertCallExpressionType;
/**
 * Inserts a new function declaration into the AST.
 * Will insert the function after other existing functions, or if no
 * function declarations exist after any imports.
 */
export declare const insertFunctionDeclaration: InsertFunctionDeclarationType;
/**
 * Inserts a new import declaration into the AST.
 * Attempts to insert the new declaration after the last existing declaration,
 * or if no other declaration exists as the first program statement.
 * An import declaration is an entire import block e.g. import React, { Component } from 'react';
 * NOTE - when importing with 'require' use insertVariableDeclaration
 */
export declare const insertImportDeclaration: InsertImportDeclarationType;
/**
 * Inserts a variable declaration in the top level scope of the AST.
 * Will insert beneath any import declarations.
 */
export declare const insertVariableDeclaration: InsertVariableDeclarationType;
export declare const removeCallExpression: RemoveCallExpressionType;
export declare const removeComponentUsage: RemoveComponentUsageType;
export declare const removeComponentWrapperUsage: RemoveComponentUsageType;
export declare const removeIdentifier: RemoveIdentifierType;
/**
 * Removes an import specifier from an import declaration, if specifier is not used in the app
 * If the import declaration would be empty after the removal - remove the declaration.
 * An import specifier is a named entity within an import block e.g. { Component }
 * It performs only simplest check, on identifiers with the same name, but doesn't take scopes into
 * account. That means, that if any variable with the same name exists in the file, import would stay as well.
 * Assumption here is that we won't have any variables with the same name because of https://eslint.org/docs/rules/no-shadow rule
 */
export declare const removeImportSpecifierIfNotUsed: RemoveImportSpecifierIfNotUsedType;
/**
 * Removes all variable declarations with the given name. Does not remove usages.
 * Will leave any remaining declarators within the declaration.
 * A declarator is the variable name and init e.g.
 * const <myVar = 'value'>;
 * let <myVar1>, <myVar2 = 'value'>;
 */
export declare const removeVariableDeclaration: RemoveVariableDeclarationType;
export declare const renameCallExpression: RenameCallExpressionType;
export declare const replaceCallExpression: ReplaceCallExpressionType;
export declare const replaceCallExpressionWithJSX: ReplaceCallExpressionWithJSXType;
export declare const renameCallExpressionObjectProperty: RenameCallExpressionObjectPropertyType;
export declare const renameComponent: RenameComponentType;
export declare const renameIdentifier: RenameIdentifierType;
export declare const renameLocalSpecifier: RenameLocalSpecifierType;
export declare const replaceUseContextWithHook: ReplaceUseContextWithHookType;
export declare const wrapComponentChildren: WrapComponentChildrenType;
/**
 *
 * Returns a name guaranteed not to conflict with any other name in the file.
 *
 * If the preferred name conflicts, postfixes are generated.
 *
 * @example
 * export default [
 *   {
 *     description: "Insert useModal() and call `show`",
 *     execute: (source) => {
 *       const newName = source.getNewName("modal");
 *
 *       source.insertSomewhere(
 *         j.variableDeclaration(
 *           "const",
 *           j.variableDeclarator(
 *             j.identifier(newName),
 *             j.callExpression(j.identifier("useModal"), [])
 *           )
 *         )
 *       );
 *
 *       source.insertSomewhere(
 *         j.expressionStatement(
 *           j.callExpression(
 *             j.memberExpression(j.identifier(newName), j.identifier("show")),
 *             []
 *           )
 *         )
 *       );
 *
 *       return source;
 *     },
 *   },
 * ];
 *
 * // Result:
 * const modal = useModal();
 * modal.show();
 *
 * // if `modal` already in the file:
 * const modal_jutroCodemod = useModal();
 * modal_jutroCodemod.show();
 */
export declare const getNewName: GetNewNameType;
