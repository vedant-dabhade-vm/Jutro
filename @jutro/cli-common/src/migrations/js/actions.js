"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.copyCallExpressionArguments = exports.addPropertyDefinitionToClass = exports.addMethodDefinitionToClass = exports.addComponentProp = void 0;
exports.customJutroAction = customJutroAction;
exports.wrapComponentChildren = exports.replaceUseContextWithHook = exports.replaceImportSpecifierAndUsages = exports.replaceImportSpecifier = exports.replaceCallExpressionWithJSX = exports.replaceCallExpression = exports.renameLocalSpecifier = exports.renameImportDeclaration = exports.renameIdentifier = exports.renameComponentProp = exports.renameComponent = exports.renameCallExpressionObjectProperty = exports.renameCallExpression = exports.removeVariableDeclaration = exports.removeImportSpecifierIfNotUsed = exports.removeImportSpecifier = exports.removeImportDeclaration = exports.removeImportBySource = exports.removeIdentifier = exports.removeComponentWrapperUsage = exports.removeComponentUsage = exports.removeComponentProp = exports.removeCallExpression = exports.registerCodemodActions = exports.migrateImportSpecifier = exports.insertVariableDeclaration = exports.insertImportSpecifier = exports.insertImportDeclaration = exports.insertFunctionDeclaration = exports.insertDefaultImportSpecifier = exports.insertCallExpression = exports.insertArrowFunctionDeclaration = exports.getNewName = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
require("core-js/modules/web.dom-collections.iterator.js");
require("core-js/modules/es.string.replace.js");
var _jscodeshift = _interopRequireDefault(require("jscodeshift"));
var _cloneDeep = _interopRequireDefault(require("lodash/cloneDeep"));
var _flatten = _interopRequireDefault(require("lodash/flatten"));
var _get = _interopRequireDefault(require("lodash/get"));
var _noop = _interopRequireDefault(require("lodash/noop"));
var _set = _interopRequireDefault(require("lodash/set"));
var _helpers = require("./helpers");
const registerCodemodActions = () => {
  if (_jscodeshift.default.codemodActionsRegistered) {
    return;
  }
  if (_jscodeshift.default && _jscodeshift.default.registerMethods) {
    _jscodeshift.default.registerMethods({
      customJutroAction,
      addComponentProp,
      addMethodDefinitionToClass,
      addPropertyDefinitionToClass,
      insertDefaultImportSpecifier,
      insertImportSpecifier,
      migrateImportSpecifier,
      removeComponentProp,
      removeImportDeclaration,
      removeImportSpecifier,
      renameComponentProp,
      renameComponent,
      renameImportDeclaration,
      removeImportBySource,
      replaceImportSpecifier,
      replaceImportSpecifierAndUsages,
      copyCallExpressionArguments,
      insertArrowFunctionDeclaration,
      insertCallExpression,
      insertFunctionDeclaration,
      insertImportDeclaration,
      insertVariableDeclaration,
      removeCallExpression,
      removeComponentUsage,
      removeComponentWrapperUsage,
      removeIdentifier,
      removeImportSpecifierIfNotUsed,
      removeVariableDeclaration,
      renameCallExpression,
      renameCallExpressionObjectProperty,
      replaceCallExpression,
      replaceCallExpressionWithJSX,
      replaceUseContextWithHook,
      wrapComponentChildren,
      getNewName,
      renameIdentifier,
      renameLocalSpecifier
    });
    _jscodeshift.default.codemodActionsRegistered = true;
  }
};
exports.registerCodemodActions = registerCodemodActions;
const addComponentProp = function (componentName, propName, propValue) {
  let options = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {
    noShorthandTrue: false,
    filter: () => true,
    valueAsString: false
  };
  const noShorthandTrue = options.noShorthandTrue,
    filter = options.filter,
    valueAsString = options.valueAsString;
  const canBeShortTrue = !noShorthandTrue && propValue === true;
  const propWithExplicitValue = valueAsString ? "".concat(propName, "=\"").concat(propValue, "\"") : "".concat(propName, "={").concat(propValue, "}");
  const newProp = canBeShortTrue ? propName : propWithExplicitValue;
  this.find(_jscodeshift.default.JSXOpeningElement, n => n.name.name === componentName).filter(filter).forEach(n => {
    var _n$node$attributes;
    (_n$node$attributes = n.node.attributes) === null || _n$node$attributes === void 0 ? void 0 : _n$node$attributes.push(newProp);
  });
  return this;
};
exports.addComponentProp = addComponentProp;
const addMethodDefinitionToClass = function (className, methodName, methodBody) {
  let methodParams = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : [];
  const allClassDeclarations = this.find(_jscodeshift.default.ClassDeclaration, n => n.id.name === className);
  if (allClassDeclarations.size() && !(0, _helpers.getMemberExists)(this, className, methodName)) {
    const newClassMethod = _jscodeshift.default.classMethod('method', _jscodeshift.default.identifier(methodName), methodParams, methodBody);
    allClassDeclarations.find(_jscodeshift.default.ClassBody).get().node.body.push(newClassMethod);
  }
  return this;
};
exports.addMethodDefinitionToClass = addMethodDefinitionToClass;
const addPropertyDefinitionToClass = function (className, propertyName, propertyValue) {
  const allClassDeclarations = this.find(_jscodeshift.default.ClassDeclaration, n => n.id.name === className);
  if (allClassDeclarations.size() && !(0, _helpers.getMemberExists)(this, className, propertyName)) {
    const newClassProperty = _jscodeshift.default.classProperty(_jscodeshift.default.identifier(propertyName), propertyValue);
    allClassDeclarations.find(_jscodeshift.default.ClassBody).get().node.body.unshift(newClassProperty);
  }
  return this;
};
exports.addPropertyDefinitionToClass = addPropertyDefinitionToClass;
const removeComponentProp = function (matcher, propName) {
  let options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {
    filter: undefined
  };
  const filter = options.filter;
  this.find(_jscodeshift.default.JSXOpeningElement, n => {
    const isFuncMatcher = typeof matcher === 'function';
    return isFuncMatcher ? matcher(n) : n.name.name === matcher;
  }).find(_jscodeshift.default.JSXAttribute, n => n.name.name === propName).forEach(attribPath => {
    if (!filter) {
      attribPath.prune();
      return;
    }
    const attribRoot = (0, _jscodeshift.default)(attribPath);
    const valueCollection = attribRoot.find(_jscodeshift.default.Expression, n => !['JSXExpressionContainer', 'JSXIdentifier'].includes(n.type));
    const isShorthand = !valueCollection.length;
    const filterArg = isShorthand ? null : valueCollection.get();
    if (filter(filterArg)) {
      attribRoot.remove();
    }
  });
  return this;
};
exports.removeComponentProp = removeComponentProp;
const renameComponentProp = function (matcher, oldProp, newProp) {
  let options = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {
    onConflict: 'remove-old'
  };
  const onConflict = options.onConflict;
  if (!['do-nothing', 'replace-new', 'remove-old'].includes(onConflict)) {
    throw new Error('Invalid onConflict option value. Must be `do-nothing` or `replace-new` or `remove-old`.');
  }
  const componentCollection = this.find(_jscodeshift.default.JSXOpeningElement, n => {
    const isFuncMatcher = typeof matcher === 'function';
    return isFuncMatcher ? matcher(n) : n.name.name === matcher;
  });
  const oldPropCollection = componentCollection.find(_jscodeshift.default.JSXAttribute, n => n.name.name === oldProp);
  const newPropCollection = componentCollection.find(_jscodeshift.default.JSXAttribute, n => n.name.name === newProp);
  const oldPropExists = Boolean(oldPropCollection.length);
  const newPropExists = Boolean(newPropCollection.length);
  const renameOldProp = () => oldPropCollection.find(_jscodeshift.default.JSXIdentifier).replaceWith(() => _jscodeshift.default.jsxIdentifier(newProp));
  const conflictBehaviorMap = {
    'do-nothing': () => {},
    'remove-old': () => removeComponentProp.call(this, matcher, oldProp),
    'replace-new': () => {
      removeComponentProp.call(this, matcher, newProp);
      renameOldProp();
    }
  };
  if (oldPropExists && newPropExists) {
    conflictBehaviorMap[onConflict]();
  } else {
    renameOldProp();
  }
  return this;
};
exports.renameComponentProp = renameComponentProp;
const removeImportSpecifier = function (specifierName, source) {
  const specifiers = this.find(_jscodeshift.default.ImportSpecifier, n => n.imported.name === specifierName);
  if (specifiers.size()) {
    specifiers.forEach(specifier => {
      const declaration = specifier.parent;
      const declarationSource = declaration.node.source.value;
      const localName = (0, _get.default)(specifier, 'node.local.name');
      if (!source || source === declarationSource) {
        this.find(_jscodeshift.default.ImportSpecifier, n => n.start === specifier.node.start).remove();
        (0, _set.default)(this, "removedImportSpecifiers.".concat(specifierName), {
          source: declarationSource,
          localName
        });
        if (!declaration.node.specifiers.length) {
          declaration.prune();
        }
      }
    });
  }
  return this;
};
exports.removeImportSpecifier = removeImportSpecifier;
const insertImportSpecifier = function (newImportSpecifier, source) {
  let importKind = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'value';
  let localSpecifier = arguments.length > 3 ? arguments[3] : undefined;
  const importDeclaration = this.find(_jscodeshift.default.ImportDeclaration, n => n.source.value === source);
  const specifierArgs = localSpecifier ? [_jscodeshift.default.identifier(newImportSpecifier), _jscodeshift.default.identifier(localSpecifier)] : [_jscodeshift.default.identifier(newImportSpecifier)];
  const specifier = _jscodeshift.default.importSpecifier(...specifierArgs);
  if (importDeclaration.size()) {
    if (this.find(_jscodeshift.default.ImportSpecifier, n => n.imported.name === newImportSpecifier).size()) {
      return this;
    }
    const ImportSpecifiers = importDeclaration.find(_jscodeshift.default.ImportSpecifier);
    if ((0, _helpers.lastPath)(ImportSpecifiers)) {
      (0, _helpers.lastPath)(ImportSpecifiers).insertAfter(specifier);
    } else {
      importDeclaration.get(0).node.specifiers.push(specifier);
    }
  } else {
    const newStatement = _jscodeshift.default.importDeclaration([specifier], _jscodeshift.default.literal(source), importKind);
    (0, _helpers.insertAfterImports)(this, newStatement);
  }
  return this;
};
exports.insertImportSpecifier = insertImportSpecifier;
const migrateImportSpecifier = function (specifierName, toSource, fromSource) {
  let importKind = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 'value';
  let localSpecifier = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : undefined;
  removeImportSpecifier.bind(this, specifierName, fromSource)();
  const removedImportSpecifier = (0, _get.default)(this, "removedImportSpecifiers.".concat(specifierName));
  const removedImportRelatedWithFromSource = fromSource && removedImportSpecifier && removedImportSpecifier.source === fromSource;
  if (removedImportRelatedWithFromSource || removedImportSpecifier && !fromSource) {
    insertImportSpecifier.bind(this, specifierName, toSource, importKind, localSpecifier)();
  }
  return this;
};
exports.migrateImportSpecifier = migrateImportSpecifier;
const removeImportBySource = function (importSource) {
  this.find(_jscodeshift.default.ImportDeclaration, {
    source: {
      value: importSource
    }
  }).remove();
  return this;
};
exports.removeImportBySource = removeImportBySource;
const replaceImportSpecifier = function (specifierName, newSpecifierName, source) {
  this.find(_jscodeshift.default.ImportSpecifier, n => n.imported.name === specifierName).filter(n => n.parent.node.source.value === source).forEach(n => {
    n.value.imported.name = newSpecifierName;
  });
  return this;
};
exports.replaceImportSpecifier = replaceImportSpecifier;
const replaceImportSpecifierAndUsages = function (specifierName, newSpecifierName, source) {
  const specifiers = this.find(_jscodeshift.default.ImportSpecifier, n => n.imported.name === specifierName).filter(n => n.parent.node.source.value === source);
  if (specifiers.size()) {
    this.find(_jscodeshift.default.Identifier, i => i.name === specifierName).forEach(n => {
      n.value.name = newSpecifierName;
    });
    specifiers.forEach(n => {
      n.value.imported.name = newSpecifierName;
    });
  }
  return this;
};
exports.replaceImportSpecifierAndUsages = replaceImportSpecifierAndUsages;
const removeImportDeclaration = function (fromModuleName, fromModuleRegex) {
  this.find(_jscodeshift.default.ImportDeclaration, n => {
    var _n$source;
    return n.source.value === fromModuleName || (fromModuleRegex === null || fromModuleRegex === void 0 ? void 0 : fromModuleRegex.test(n === null || n === void 0 ? void 0 : (_n$source = n.source) === null || _n$source === void 0 ? void 0 : _n$source.value)) || false;
  }).remove();
  return this;
};
exports.removeImportDeclaration = removeImportDeclaration;
const renameImportDeclaration = function (fromModuleName, toModuleName) {
  const toModuleDeclaration = this.find(_jscodeshift.default.ImportDeclaration, n => n.source.value === toModuleName);
  if (toModuleDeclaration.size()) {
    const fromModuleSpecifierNames = [];
    this.find(_jscodeshift.default.ImportDeclaration, n => n.source.value === fromModuleName).find(_jscodeshift.default.ImportSpecifier).forEach(path => {
      var _path$value, _path$value$local;
      if (path !== null && path !== void 0 && (_path$value = path.value) !== null && _path$value !== void 0 && (_path$value$local = _path$value.local) !== null && _path$value$local !== void 0 && _path$value$local.name) {
        var _path$value2, _path$value2$local;
        fromModuleSpecifierNames.push(path === null || path === void 0 ? void 0 : (_path$value2 = path.value) === null || _path$value2 === void 0 ? void 0 : (_path$value2$local = _path$value2.local) === null || _path$value2$local === void 0 ? void 0 : _path$value2$local.name);
      }
    });
    this.removeImportDeclaration(fromModuleName);
    fromModuleSpecifierNames.forEach(name => {
      this.insertImportSpecifier(name, toModuleName);
    });
  } else {
    this.find(_jscodeshift.default.ImportDeclaration, n => n.source.value === fromModuleName).forEach(path => {
      path.value.source.value = toModuleName;
    });
  }
  return this;
};
exports.renameImportDeclaration = renameImportDeclaration;
const insertDefaultImportSpecifier = function (newImportSpecifier, source) {
  let importKind = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'value';
  if (this.find(_jscodeshift.default.ImportDefaultSpecifier, n => n.local.name === newImportSpecifier).size()) {
    return this;
  }
  const importDeclaration = this.find(_jscodeshift.default.ImportDeclaration, n => n.source.value === source);
  if (importDeclaration.size()) {
    const ImportSpecifiers = importDeclaration.find(_jscodeshift.default.ImportDefaultSpecifier);
    const newDefaultSpecifier = _jscodeshift.default.importDefaultSpecifier(_jscodeshift.default.identifier(newImportSpecifier));
    if (ImportSpecifiers.size()) {
      (0, _helpers.lastPath)(ImportSpecifiers).replace(newDefaultSpecifier);
    } else {
      (0, _helpers.lastPath)(importDeclaration).value.specifiers.push(newDefaultSpecifier);
    }
  } else {
    const newStatement = _jscodeshift.default.importDeclaration([_jscodeshift.default.importDefaultSpecifier(_jscodeshift.default.identifier(newImportSpecifier))], _jscodeshift.default.literal(source), importKind);
    (0, _helpers.insertAfterImports)(this, newStatement);
  }
  return this;
};
exports.insertDefaultImportSpecifier = insertDefaultImportSpecifier;
const copyCallExpressionArguments = function (matcher, key) {
  const callExpressions = this.find(_jscodeshift.default.CallExpression, matcher);
  if (callExpressions.length > 1) {
    callExpressions.forEach((expression, index) => {
      (0, _set.default)(this, "arguments.".concat(key, ".").concat(index), expression.value.arguments);
    });
  } else {
    const callExpression = callExpressions.at(0).nodes()[0];
    if (callExpression) {
      (0, _set.default)(this, "arguments.".concat(key), callExpression.arguments);
    }
  }
  return this;
};
exports.copyCallExpressionArguments = copyCallExpressionArguments;
function customJutroAction() {
  return (0, _noop.default)();
}
const insertArrowFunctionDeclaration = function (functionToInsert, functionParams) {
  const functionString = functionToInsert.toString();
  const functionBody = functionString.slice(functionString.indexOf('{'), functionString.lastIndexOf('}') + 1);
  const functionParamsString = functionParams.length === 1 ? "".concat(functionParams.toString()) : "(".concat(functionParams.join(', '), ")");
  const allFunctionDeclarations = this.find(_jscodeshift.default.FunctionDeclaration);
  const newFunctionDeclaration = "const ".concat(functionToInsert.name, " = ").concat(functionParamsString, " => ").concat(functionBody, ";");
  if (allFunctionDeclarations.size()) {
    (0, _helpers.lastPath)(allFunctionDeclarations).insertAfter(newFunctionDeclaration);
  } else {
    (0, _helpers.insertAfterImports)(this, newFunctionDeclaration);
  }
  return this;
};
exports.insertArrowFunctionDeclaration = insertArrowFunctionDeclaration;
function createCallExpression(_ref) {
  let CallExpressionName = _ref.CallExpressionName,
    rawArguments = _ref.rawArguments,
    copiedArguments = _ref.copiedArguments,
    _ref$transformArgs = _ref.transformArgs,
    transformArgs = _ref$transformArgs === void 0 ? args => (0, _flatten.default)(Object.entries(args).map(_ref2 => {
      let _ref3 = (0, _slicedToArray2.default)(_ref2, 2),
        val = _ref3[1];
      return val;
    })) : _ref$transformArgs;
  const astArguments = rawArguments || transformArgs(copiedArguments || {});
  const call = _jscodeshift.default.callExpression(_jscodeshift.default.identifier(CallExpressionName), []);
  call.arguments = astArguments;
  return _jscodeshift.default.expressionStatement(call);
}
function appendToBody(root, newStatement) {
  const program = root.find(_jscodeshift.default.Program).at(0).nodes()[0];
  program.body.push(newStatement);
}
const insertCallExpression = function (CallExpressionName, rawArguments, transformArgs) {
  let shouldInsert = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : () => true;
  if (shouldInsert(this)) {
    const call = createCallExpression({
      CallExpressionName,
      rawArguments,
      copiedArguments: this.arguments,
      transformArgs: transformArgs
    });
    appendToBody(this, call);
  }
  return this;
};
exports.insertCallExpression = insertCallExpression;
const insertFunctionDeclaration = function (functionToInsert, functionParams) {
  const functionString = functionToInsert.toString();
  const functionBody = functionString.slice(functionString.indexOf('{'), functionString.lastIndexOf('}') + 1);
  const allFunctionDeclarations = this.find(_jscodeshift.default.FunctionDeclaration);
  const newFunctionDeclaration = "function ".concat(functionToInsert.name, "(").concat(functionParams.join(', '), ") ").concat(functionBody);
  if (allFunctionDeclarations.size()) {
    (0, _helpers.lastPath)(allFunctionDeclarations).insertAfter(newFunctionDeclaration);
  } else {
    (0, _helpers.insertAfterImports)(this, newFunctionDeclaration);
  }
  return this;
};
exports.insertFunctionDeclaration = insertFunctionDeclaration;
const insertImportDeclaration = function (importSpecifiers, source, defaultSpecifier) {
  let importKind = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 'value';
  const specifierArray = importSpecifiers.map(specifier => _jscodeshift.default.importSpecifier(_jscodeshift.default.identifier(specifier)));
  if (defaultSpecifier) {
    specifierArray.unshift(_jscodeshift.default.importDefaultSpecifier(_jscodeshift.default.identifier(defaultSpecifier)));
  }
  const newImport = _jscodeshift.default.importDeclaration(specifierArray, _jscodeshift.default.literal(source), importKind);
  (0, _helpers.insertAfterImports)(this, newImport);
  return this;
};
exports.insertImportDeclaration = insertImportDeclaration;
const insertVariableDeclaration = function (variableName, variableValue) {
  let declarationKind = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'const';
  const variableDeclaration = "".concat(declarationKind, " ").concat(variableName, " = ").concat(variableValue, ";");
  (0, _helpers.insertAfterImports)(this, variableDeclaration);
  return this;
};
exports.insertVariableDeclaration = insertVariableDeclaration;
const removeCallExpression = function (CallExpressionName, matcher) {
  const getCallExpressions = () => this.find(_jscodeshift.default.CallExpression, call => matcher ? matcher(call) : call.callee.type === 'Identifier' && call.callee.name === CallExpressionName);
  const expressions = getCallExpressions();
  const size = expressions.size();
  expressions.remove();
  if (size && getCallExpressions().size() === 0) {
    (0, _set.default)(this, "removedCallExpressions.".concat(CallExpressionName), true);
  }
  return this;
};
exports.removeCallExpression = removeCallExpression;
const removeComponentUsage = function (componentName) {
  this.find(_jscodeshift.default.JSXElement, n => n.openingElement.name.name === componentName).remove();
  this.removeImportSpecifier(componentName);
  return this;
};
exports.removeComponentUsage = removeComponentUsage;
const removeComponentWrapperUsage = function (componentName) {
  this.find(_jscodeshift.default.JSXElement, {
    openingElement: {
      name: {
        name: componentName
      }
    }
  }).replaceWith(path => path.node.children && path.node.children.filter(child => child.type === 'JSXElement'));
  this.removeImportSpecifierIfNotUsed(componentName);
  return this;
};
exports.removeComponentWrapperUsage = removeComponentWrapperUsage;
const removeIdentifier = function (identifierName) {
  this.find(_jscodeshift.default.Identifier, i => i.name === identifierName).remove();
  return this;
};
exports.removeIdentifier = removeIdentifier;
const removeImportSpecifierIfNotUsed = function (specifierName, source) {
  const usages = this.find(_jscodeshift.default.Identifier, n => n.name === specifierName).filter(node => !node.parent || node.parent.value.type !== 'ImportSpecifier').length;
  if (!usages) {
    this.removeImportSpecifier(specifierName, source);
  }
  return this;
};
exports.removeImportSpecifierIfNotUsed = removeImportSpecifierIfNotUsed;
const removeVariableDeclaration = function (variableName) {
  const declarators = this.find(_jscodeshift.default.VariableDeclarator, n => n.id.name === variableName);
  const declarations = [];
  declarators.forEach(n => {
    declarations.push(n.parentPath.parentPath.value);
  });
  declarators.remove();
  declarations.forEach(n => {
    if (!n.declarations.length) {
      n = {};
    }
  });
  return this;
};
exports.removeVariableDeclaration = removeVariableDeclaration;
const renameCallExpression = function (CallExpressionName, newCallExpressionName, matcher) {
  this.find(_jscodeshift.default.CallExpression, call => matcher ? matcher(call, CallExpressionName) : call.callee.name === CallExpressionName).forEach(n => {
    if (n.value.callee.property) {
      n.value.callee.property.name = newCallExpressionName;
    } else {
      n.value.callee.name = newCallExpressionName;
    }
  });
  return this;
};
exports.renameCallExpression = renameCallExpression;
const replaceCallExpression = function (_ref4) {
  let replaceMatch = _ref4.replaceMatch,
    rawArguments = _ref4.rawArguments,
    transformArgs = _ref4.transformArgs,
    newCallExpressionName = _ref4.newCallExpressionName;
  const expressionToReplace = this.find(_jscodeshift.default.CallExpression, n => replaceMatch(n));
  if (expressionToReplace.size()) {
    const newStatement = createCallExpression({
      CallExpressionName: newCallExpressionName,
      rawArguments,
      copiedArguments: this.arguments,
      transformArgs
    });
    expressionToReplace.get(0).parent.replace(newStatement);
  }
  return this;
};
exports.replaceCallExpression = replaceCallExpression;
const replaceCallExpressionWithJSX = function (_ref5) {
  let replaceMatch = _ref5.replaceMatch,
    rawAttributes = _ref5.rawAttributes,
    transformArgsToJSXAttributes = _ref5.transformArgsToJSXAttributes,
    elementName = _ref5.elementName;
  const expressionToReplace = this.find(_jscodeshift.default.CallExpression, n => replaceMatch(n));
  expressionToReplace.forEach((expression, index) => {
    const attributes = rawAttributes || transformArgsToJSXAttributes(this.arguments, index, expressionToReplace);
    const newStatement = _jscodeshift.default.jsxElement(_jscodeshift.default.jsxOpeningElement(_jscodeshift.default.jsxIdentifier(elementName), attributes, true));
    if (expression.parent.value.type === 'JSXExpressionContainer') {
      expression.parent.replace(newStatement);
    } else {
      expression.replace(newStatement);
    }
  });
  return this;
};
exports.replaceCallExpressionWithJSX = replaceCallExpressionWithJSX;
const renameCallExpressionObjectProperty = function (callExpressionName, argIndex, propertyName, newPropertyName) {
  this.copyCallExpressionArguments(call => call.callee.name === callExpressionName, callExpressionName).replaceCallExpression({
    replaceMatch: call => call.callee.name === callExpressionName,
    newCallExpressionName: callExpressionName,
    transformArgs: args => args[callExpressionName].map((arg, index) => {
      if (index === argIndex) {
        (0, _jscodeshift.default)(arg).find(_jscodeshift.default.Identifier, i => i.name === propertyName).forEach(n => {
          n.value.name = newPropertyName;
        });
      }
      return arg;
    })
  });
  return this;
};
exports.renameCallExpressionObjectProperty = renameCallExpressionObjectProperty;
const renameComponent = function (componentName, newComponentName) {
  this.find(_jscodeshift.default.JSXElement, n => n.openingElement.name.name === componentName).forEach(_ref6 => {
    let element = _ref6.value;
    element.openingElement.name.name = newComponentName;
    if (element.closingElement) {
      element.closingElement.name.name = newComponentName;
    }
  });
  this.find(_jscodeshift.default.ImportSpecifier, n => n.imported.name === componentName).forEach(_ref7 => {
    let i = _ref7.value;
    i.imported.name = newComponentName;
  });
  return this;
};
exports.renameComponent = renameComponent;
const renameIdentifier = function (identifierName, newIdentifierName, shouldRename) {
  this.find(_jscodeshift.default.Identifier, i => i.name === identifierName).forEach(n => {
    if (shouldRename) {
      if (shouldRename(n)) {
        n.value.name = newIdentifierName;
      }
    } else {
      n.value.name = newIdentifierName;
    }
  });
  return this;
};
exports.renameIdentifier = renameIdentifier;
const renameLocalSpecifier = function (local, imported, source) {
  this.removeImportSpecifier(imported, source);
  const removedSpecifier = (0, _get.default)(this, "removedImportSpecifiers.".concat(imported));
  const removedSource = (0, _get.default)(removedSpecifier, 'source');
  if (removedSource) {
    this.insertImportSpecifier(imported, removedSource, 'value', local);
  }
  return this;
};
exports.renameLocalSpecifier = renameLocalSpecifier;
const replaceUseContextWithHook = function (_ref8) {
  let contextName = _ref8.contextName,
    contextSource = _ref8.contextSource,
    hookName = _ref8.hookName,
    hookSource = _ref8.hookSource;
  const callExpressionOccurrences = this.find(_jscodeshift.default.CallExpression, path => {
    var _path$callee, _path$arguments$;
    const isUseContext = ((_path$callee = path.callee) === null || _path$callee === void 0 ? void 0 : _path$callee.name) === 'useContext';
    const hasProperArgument = ((_path$arguments$ = path.arguments[0]) === null || _path$arguments$ === void 0 ? void 0 : _path$arguments$.name) === contextName;
    return isUseContext && hasProperArgument;
  }).replaceWith(() => _jscodeshift.default.callExpression(_jscodeshift.default.identifier(hookName), []));
  if (callExpressionOccurrences.size() > 0) {
    this.insertImportSpecifier(hookName, hookSource, 'value');
    this.removeImportSpecifierIfNotUsed('useContext', 'react');
    this.removeImportSpecifierIfNotUsed(contextName, contextSource);
  }
  return this;
};
exports.replaceUseContextWithHook = replaceUseContextWithHook;
const wrapComponentChildren = function (componentName, wrapperComponentName, source) {
  this.find(_jscodeshift.default.JSXElement, n => n.openingElement.name.name === componentName).forEach(_ref9 => {
    let element = _ref9.value;
    element.extra = {
      ...element.extra,
      parenthesized: false
    };
    const newChild = (0, _cloneDeep.default)(element);
    newChild.openingElement.name.name = wrapperComponentName;
    if (newChild.closingElement) {
      newChild.closingElement.name.name = wrapperComponentName;
    }
    newChild.openingElement.attributes = [];
    element.children = [newChild];
  });
  this.insertImportSpecifier(wrapperComponentName, source);
  return this;
};
exports.wrapComponentChildren = wrapComponentChildren;
const getNewName = function (preferredName) {
  const postfix = '_jutroCodemod';
  const names = this.find(_jscodeshift.default.Identifier).nodes().map(node => node.name);
  if (!names.includes(preferredName)) {
    return preferredName;
  }
  const postfixedName = "".concat(preferredName).concat(postfix);
  if (!names.includes(postfixedName)) {
    return postfixedName;
  }
  for (let i = 2;; i += 1) {
    const postfixedIndexedName = "".concat(preferredName).concat(postfix).concat(i);
    if (!names.includes(postfixedIndexedName)) {
      return postfixedIndexedName;
    }
  }
};
exports.getNewName = getNewName;