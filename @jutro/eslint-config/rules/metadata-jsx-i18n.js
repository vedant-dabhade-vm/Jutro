"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
const htmlSchema = require('@jutro/uimetadata/common/html-schema/html.schema.json');
function getI18nComponentProps() {
  const i18nComponentPropsMap = {};
  const componentKeys = htmlSchema && htmlSchema.definitions ? Object.keys(htmlSchema === null || htmlSchema === void 0 ? void 0 : htmlSchema.definitions) : [];
  componentKeys.forEach(component => {
    var _htmlSchema$definitio, _htmlSchema$definitio2;
    const propKeys = (_htmlSchema$definitio = htmlSchema.definitions[component]) !== null && _htmlSchema$definitio !== void 0 && _htmlSchema$definitio.props ? Object.keys((_htmlSchema$definitio2 = htmlSchema.definitions[component]) === null || _htmlSchema$definitio2 === void 0 ? void 0 : _htmlSchema$definitio2.props) : [];
    propKeys.forEach(prop => {
      var _htmlSchema$definitio3, _htmlSchema$definitio4;
      if (((_htmlSchema$definitio3 = htmlSchema.definitions[component]) === null || _htmlSchema$definitio3 === void 0 ? void 0 : (_htmlSchema$definitio4 = _htmlSchema$definitio3.props[prop]) === null || _htmlSchema$definitio4 === void 0 ? void 0 : _htmlSchema$definitio4.type) === 'intlMessageShape') {
        if (i18nComponentPropsMap[component]) {
          i18nComponentPropsMap[component].push(prop);
        } else {
          i18nComponentPropsMap[component] = [prop];
        }
      }
    });
  });
  return i18nComponentPropsMap;
}
function checkMetadata(context, node, i18nComponentPropsMap) {
  var _node$value;
  const componentToCheck = node === null || node === void 0 ? void 0 : (_node$value = node.value) === null || _node$value === void 0 ? void 0 : _node$value.value;
  const componentShouldBeChecked = !!i18nComponentPropsMap[componentToCheck];
  if (componentShouldBeChecked) {
    const parentPropsObject = node.parent.properties;
    parentPropsObject.map(parentProps => {
      var _parentProps$key;
      const isComponentPropsKey = (parentProps === null || parentProps === void 0 ? void 0 : (_parentProps$key = parentProps.key) === null || _parentProps$key === void 0 ? void 0 : _parentProps$key.value) === 'componentProps';
      if (isComponentPropsKey) {
        var _parentProps$value;
        const componentPropsValues = parentProps === null || parentProps === void 0 ? void 0 : (_parentProps$value = parentProps.value) === null || _parentProps$value === void 0 ? void 0 : _parentProps$value.properties;
        const propsToCheck = i18nComponentPropsMap[componentToCheck];
        componentPropsValues.map(prop => {
          propsToCheck.map(propToCheck => {
            var _prop$key, _prop$value;
            if ((prop === null || prop === void 0 ? void 0 : (_prop$key = prop.key) === null || _prop$key === void 0 ? void 0 : _prop$key.value) === propToCheck && typeof (prop === null || prop === void 0 ? void 0 : (_prop$value = prop.value) === null || _prop$value === void 0 ? void 0 : _prop$value.value) === 'string') {
              context.report({
                node,
                messageId: 'invalidI18nProp',
                data: {
                  propToCheck,
                  componentToCheck
                }
              });
            }
            return undefined;
          });
          return undefined;
        });
      }
      return undefined;
    });
  }
}
function getType(propToCheck) {
  var _propToCheck$value, _propToCheck$value2, _propToCheck$value2$e, _propToCheck$value3, _propToCheck$value3$e, _propToCheck$value4, _propToCheck$value4$e;
  const isAHardCodedValue = (propToCheck === null || propToCheck === void 0 ? void 0 : propToCheck.type) === 'Literal' || (propToCheck === null || propToCheck === void 0 ? void 0 : (_propToCheck$value = propToCheck.value) === null || _propToCheck$value === void 0 ? void 0 : _propToCheck$value.type) === 'Literal';
  const isAVariable = (propToCheck === null || propToCheck === void 0 ? void 0 : propToCheck.type) === 'Identifier' || (propToCheck === null || propToCheck === void 0 ? void 0 : (_propToCheck$value2 = propToCheck.value) === null || _propToCheck$value2 === void 0 ? void 0 : (_propToCheck$value2$e = _propToCheck$value2.expression) === null || _propToCheck$value2$e === void 0 ? void 0 : _propToCheck$value2$e.type) === 'Identifier';
  const isAnObject = (propToCheck === null || propToCheck === void 0 ? void 0 : propToCheck.type) == 'ObjectExpression' || (propToCheck === null || propToCheck === void 0 ? void 0 : (_propToCheck$value3 = propToCheck.value) === null || _propToCheck$value3 === void 0 ? void 0 : (_propToCheck$value3$e = _propToCheck$value3.expression) === null || _propToCheck$value3$e === void 0 ? void 0 : _propToCheck$value3$e.type) === 'ObjectExpression';
  const isAFunction = (propToCheck === null || propToCheck === void 0 ? void 0 : propToCheck.type) == 'CallExpression' || (propToCheck === null || propToCheck === void 0 ? void 0 : (_propToCheck$value4 = propToCheck.value) === null || _propToCheck$value4 === void 0 ? void 0 : (_propToCheck$value4$e = _propToCheck$value4.expression) === null || _propToCheck$value4$e === void 0 ? void 0 : _propToCheck$value4$e.type) === 'CallExpression';
  return {
    isAHardCodedValue,
    isAVariable,
    isAnObject,
    isAFunction
  };
}
function searchParentByProperty(node, property) {
  let nodeParent = node.parent;
  while (!((_nodeParent = nodeParent) !== null && _nodeParent !== void 0 && _nodeParent[property])) {
    var _nodeParent, _nodeParent2, _nodeParent3;
    if (((_nodeParent2 = nodeParent) === null || _nodeParent2 === void 0 ? void 0 : _nodeParent2.type) === 'Program' || ((_nodeParent3 = nodeParent) === null || _nodeParent3 === void 0 ? void 0 : _nodeParent3.parent) === null) {
      return null;
    }
    nodeParent = nodeParent.parent;
  }
  return nodeParent;
}
function searchParentByType(node, type) {
  let nodeParent = node.parent;
  while (nodeParent.type !== type) {
    var _nodeParent4, _nodeParent5;
    if (((_nodeParent4 = nodeParent) === null || _nodeParent4 === void 0 ? void 0 : _nodeParent4.type) === 'Program' || ((_nodeParent5 = nodeParent) === null || _nodeParent5 === void 0 ? void 0 : _nodeParent5.parent) === null) {
      return null;
    }
    nodeParent = nodeParent.parent;
  }
  return nodeParent;
}
function getRootProgram(node) {
  let nodeParent = node.parent;
  while (nodeParent.type !== 'Program') {
    nodeParent = nodeParent.parent;
  }
  return nodeParent;
}
function getNodeInScopesByType(context, type) {
  var _scope, _scope$block, _scope$block$body;
  let scope = context.getScope();
  while (scope.type !== 'global') {
    scope = scope.upper;
  }
  return (_scope = scope) === null || _scope === void 0 ? void 0 : (_scope$block = _scope.block) === null || _scope$block === void 0 ? void 0 : (_scope$block$body = _scope$block.body) === null || _scope$block$body === void 0 ? void 0 : _scope$block$body.filter(node => (node === null || node === void 0 ? void 0 : node.type) === type);
}
function variablesInScope(context) {
  let scope = context.getScope();
  let _scope2 = scope,
    variables = _scope2.variables;
  while (scope.type !== 'global') {
    scope = scope.upper;
    variables = scope.variables.concat(variables);
  }
  if (scope.childScopes.length) {
    variables = scope.childScopes[0].variables.concat(variables);
    if (scope.childScopes[0].childScopes.length) {
      variables = scope.childScopes[0].childScopes[0].variables.concat(variables);
    }
  }
  variables.reverse();
  return variables;
}
function checkFunction(context, functionName) {
  var _variableDefinition$d, _variableDefinition$d2, _variable$callee, _variable$callee2, _variable$callee2$obj, _variable$callee3, _variable$callee3$pro, _variable$arguments$, _variable$arguments$2, _variable$arguments$3, _variable$arguments$4, _variable$arguments$5, _variable$callee4, _variable$callee5, _variable$callee5$obj, _variable$callee6, _variable$callee6$pro;
  const scopeVariables = variablesInScope(context);
  const translatorContextImportName = getImportedLibLocalName(context, 'TranslatorContext', '@jutro/locale');
  const useTranslatorImportName = getImportedLibLocalName(context, 'useTranslator', '@jutro/locale');
  const translatorDefaultImportName = getImportedLibLocalName(context, null, '@jutro/locale');
  const variableDefinition = scopeVariables.find(item => item.name === functionName);
  const variable = variableDefinition === null || variableDefinition === void 0 ? void 0 : (_variableDefinition$d = variableDefinition.defs[0]) === null || _variableDefinition$d === void 0 ? void 0 : (_variableDefinition$d2 = _variableDefinition$d.node) === null || _variableDefinition$d2 === void 0 ? void 0 : _variableDefinition$d2.init;
  if (!variable) {
    return true;
  }
  const isUsingUseContextHook = ((variable === null || variable === void 0 ? void 0 : (_variable$callee = variable.callee) === null || _variable$callee === void 0 ? void 0 : _variable$callee.name) === 'useContext' || (variable === null || variable === void 0 ? void 0 : (_variable$callee2 = variable.callee) === null || _variable$callee2 === void 0 ? void 0 : (_variable$callee2$obj = _variable$callee2.object) === null || _variable$callee2$obj === void 0 ? void 0 : _variable$callee2$obj.name) === 'React' && (variable === null || variable === void 0 ? void 0 : (_variable$callee3 = variable.callee) === null || _variable$callee3 === void 0 ? void 0 : (_variable$callee3$pro = _variable$callee3.property) === null || _variable$callee3$pro === void 0 ? void 0 : _variable$callee3$pro.name) === 'useContext') && ((variable === null || variable === void 0 ? void 0 : (_variable$arguments$ = variable.arguments[0]) === null || _variable$arguments$ === void 0 ? void 0 : _variable$arguments$.name) === translatorContextImportName || (variable === null || variable === void 0 ? void 0 : (_variable$arguments$2 = variable.arguments[0]) === null || _variable$arguments$2 === void 0 ? void 0 : (_variable$arguments$3 = _variable$arguments$2.object) === null || _variable$arguments$3 === void 0 ? void 0 : _variable$arguments$3.name) === translatorDefaultImportName && (variable === null || variable === void 0 ? void 0 : (_variable$arguments$4 = variable.arguments[0]) === null || _variable$arguments$4 === void 0 ? void 0 : (_variable$arguments$5 = _variable$arguments$4.property) === null || _variable$arguments$5 === void 0 ? void 0 : _variable$arguments$5.name) === 'TranslatorContext');
  const isUsingUseTranslator = (variable === null || variable === void 0 ? void 0 : (_variable$callee4 = variable.callee) === null || _variable$callee4 === void 0 ? void 0 : _variable$callee4.name) === useTranslatorImportName || (variable === null || variable === void 0 ? void 0 : (_variable$callee5 = variable.callee) === null || _variable$callee5 === void 0 ? void 0 : (_variable$callee5$obj = _variable$callee5.object) === null || _variable$callee5$obj === void 0 ? void 0 : _variable$callee5$obj.name) === translatorDefaultImportName && (variable === null || variable === void 0 ? void 0 : (_variable$callee6 = variable.callee) === null || _variable$callee6 === void 0 ? void 0 : (_variable$callee6$pro = _variable$callee6.property) === null || _variable$callee6$pro === void 0 ? void 0 : _variable$callee6$pro.name) === 'useTranslator';
  const isPropValid = isUsingUseContextHook || isUsingUseTranslator;
  if (!isPropValid) {
    return true;
  }
  return false;
}
function getImportedLibLocalName(context, importedName, importedFrom) {
  var _selectedImportDeclar, _selectedImportDeclar3, _namedSpecifier$local;
  const importDeclarations = getNodeInScopesByType(context, 'ImportDeclaration');
  const selectedImportDeclaration = importDeclarations === null || importDeclarations === void 0 ? void 0 : importDeclarations.find(importDeclaration => {
    var _importDeclaration$so;
    return (importDeclaration === null || importDeclaration === void 0 ? void 0 : (_importDeclaration$so = importDeclaration.source) === null || _importDeclaration$so === void 0 ? void 0 : _importDeclaration$so.value) === importedFrom;
  });
  if (!(selectedImportDeclaration !== null && selectedImportDeclaration !== void 0 && (_selectedImportDeclar = selectedImportDeclaration.specifiers) !== null && _selectedImportDeclar !== void 0 && _selectedImportDeclar.length)) {
    return null;
  }
  if (importedName === null) {
    var _selectedImportDeclar2, _defaultSpecifier$loc;
    const defaultSpecifier = selectedImportDeclaration === null || selectedImportDeclaration === void 0 ? void 0 : (_selectedImportDeclar2 = selectedImportDeclaration.specifiers) === null || _selectedImportDeclar2 === void 0 ? void 0 : _selectedImportDeclar2.find(specifier => specifier.type === 'ImportDefaultSpecifier');
    return defaultSpecifier === null || defaultSpecifier === void 0 ? void 0 : (_defaultSpecifier$loc = defaultSpecifier.local) === null || _defaultSpecifier$loc === void 0 ? void 0 : _defaultSpecifier$loc.name;
  }
  const namedSpecifier = selectedImportDeclaration === null || selectedImportDeclaration === void 0 ? void 0 : (_selectedImportDeclar3 = selectedImportDeclaration.specifiers) === null || _selectedImportDeclar3 === void 0 ? void 0 : _selectedImportDeclar3.find(specifier => specifier.type === 'ImportSpecifier' && specifier.imported.name === importedName);
  return namedSpecifier === null || namedSpecifier === void 0 ? void 0 : (_namedSpecifier$local = namedSpecifier.local) === null || _namedSpecifier$local === void 0 ? void 0 : _namedSpecifier$local.name;
}
function checkPropTypes(context, propToCheck) {
  var _propToCheck$value5, _propToCheck$value5$e, _propTypesDefinition$, _propTypesDefinition$2, _i18nPropToCheck$valu, _i18nPropToCheck$valu2, _propInsidePropTypes$, _propInsidePropTypes$2, _propInsidePropTypes$3, _propInsidePropTypes$4, _propInsidePropTypes$5;
  const propName = propToCheck === null || propToCheck === void 0 ? void 0 : (_propToCheck$value5 = propToCheck.value) === null || _propToCheck$value5 === void 0 ? void 0 : (_propToCheck$value5$e = _propToCheck$value5.expression) === null || _propToCheck$value5$e === void 0 ? void 0 : _propToCheck$value5$e.name;
  const propTypesImportLocalName = getImportedLibLocalName(context, null, 'prop-types');
  const intlMessageObjectLocalName = getImportedLibLocalName(context, 'intlMessageObject', '@jutro/prop-types');
  const expressionStatements = getNodeInScopesByType(context, 'ExpressionStatement');
  const propTypesDefinition = expressionStatements === null || expressionStatements === void 0 ? void 0 : expressionStatements.find(expressionStatement => {
    var _expressionStatement$, _expressionStatement$2, _expressionStatement$3;
    return (expressionStatement === null || expressionStatement === void 0 ? void 0 : (_expressionStatement$ = expressionStatement.expression) === null || _expressionStatement$ === void 0 ? void 0 : (_expressionStatement$2 = _expressionStatement$.left) === null || _expressionStatement$2 === void 0 ? void 0 : (_expressionStatement$3 = _expressionStatement$2.property) === null || _expressionStatement$3 === void 0 ? void 0 : _expressionStatement$3.name) === 'propTypes';
  });
  const propTypesValuesArray = propTypesDefinition === null || propTypesDefinition === void 0 ? void 0 : (_propTypesDefinition$ = propTypesDefinition.expression) === null || _propTypesDefinition$ === void 0 ? void 0 : (_propTypesDefinition$2 = _propTypesDefinition$.right) === null || _propTypesDefinition$2 === void 0 ? void 0 : _propTypesDefinition$2.properties;
  const i18nPropToCheck = propTypesValuesArray === null || propTypesValuesArray === void 0 ? void 0 : propTypesValuesArray.find(prop => {
    var _prop$key2;
    return (prop === null || prop === void 0 ? void 0 : (_prop$key2 = prop.key) === null || _prop$key2 === void 0 ? void 0 : _prop$key2.name) === propName;
  });
  const propInsidePropTypes = (i18nPropToCheck === null || i18nPropToCheck === void 0 ? void 0 : (_i18nPropToCheck$valu = i18nPropToCheck.value) === null || _i18nPropToCheck$valu === void 0 ? void 0 : _i18nPropToCheck$valu.type) === 'MemberExpression' ? i18nPropToCheck === null || i18nPropToCheck === void 0 ? void 0 : (_i18nPropToCheck$valu2 = i18nPropToCheck.value) === null || _i18nPropToCheck$valu2 === void 0 ? void 0 : _i18nPropToCheck$valu2.object : i18nPropToCheck === null || i18nPropToCheck === void 0 ? void 0 : i18nPropToCheck.value;
  const isPropValid = (propInsidePropTypes === null || propInsidePropTypes === void 0 ? void 0 : (_propInsidePropTypes$ = propInsidePropTypes.callee) === null || _propInsidePropTypes$ === void 0 ? void 0 : (_propInsidePropTypes$2 = _propInsidePropTypes$.object) === null || _propInsidePropTypes$2 === void 0 ? void 0 : _propInsidePropTypes$2.name) === propTypesImportLocalName && (propInsidePropTypes === null || propInsidePropTypes === void 0 ? void 0 : (_propInsidePropTypes$3 = propInsidePropTypes.callee) === null || _propInsidePropTypes$3 === void 0 ? void 0 : (_propInsidePropTypes$4 = _propInsidePropTypes$3.property) === null || _propInsidePropTypes$4 === void 0 ? void 0 : _propInsidePropTypes$4.name) === 'shape' && (propInsidePropTypes === null || propInsidePropTypes === void 0 ? void 0 : (_propInsidePropTypes$5 = propInsidePropTypes.arguments[0]) === null || _propInsidePropTypes$5 === void 0 ? void 0 : _propInsidePropTypes$5.name) === intlMessageObjectLocalName;
  return isPropValid;
}
function checkObject(objectDefinition) {
  const hasAtLeastId = objectDefinition.find(prop => {
    var _prop$key3;
    return (prop === null || prop === void 0 ? void 0 : (_prop$key3 = prop.key) === null || _prop$key3 === void 0 ? void 0 : _prop$key3.name) === 'id';
  });
  if (!hasAtLeastId) {
    return true;
  }
  return false;
}
function searchVariableRecursively(context, propToCheck) {
  var _propToCheck$value6, _propToCheck$value6$e;
  const variableName = propToCheck === null || propToCheck === void 0 ? void 0 : (_propToCheck$value6 = propToCheck.value) === null || _propToCheck$value6 === void 0 ? void 0 : (_propToCheck$value6$e = _propToCheck$value6.expression) === null || _propToCheck$value6$e === void 0 ? void 0 : _propToCheck$value6$e.name;
  if (!variableName) {
    return true;
  }
  const variable = variablesInScope(context).find(item => item.name === variableName);
  const variableDefinition = variable.defs[0].node.init;
  const _getType = getType(variableDefinition),
    isAHardCodedValue = _getType.isAHardCodedValue,
    isAVariable = _getType.isAVariable,
    isAnObject = _getType.isAnObject,
    isAFunction = _getType.isAFunction;
  if (isAVariable) {
    const variableValue = variableDefinition === null || variableDefinition === void 0 ? void 0 : variableDefinition.name;
    return searchVariableRecursively(context, variableValue);
  }
  if (isAHardCodedValue) {
    return true;
  }
  if (isAFunction) {
    var _variableDefinition$c;
    const functionName = variableDefinition === null || variableDefinition === void 0 ? void 0 : (_variableDefinition$c = variableDefinition.callee) === null || _variableDefinition$c === void 0 ? void 0 : _variableDefinition$c.name;
    return checkFunction(context, functionName);
  }
  if (isAnObject) {
    const objectDefinition = variableDefinition === null || variableDefinition === void 0 ? void 0 : variableDefinition.properties;
    return checkObject(objectDefinition);
  }
  if (checkTypeScriptType(context, propToCheck)) {
    return false;
  }
  if (checkPropTypes(context, propToCheck)) {
    return false;
  }
  return true;
}
function checkArrowFunctions(context, declarationStatement, propToCheck) {
  var _functionDeclaration$, _functionDeclaration$2;
  const _declarationStatement = declarationStatement === null || declarationStatement === void 0 ? void 0 : declarationStatement.declarations,
    _declarationStatement2 = (0, _slicedToArray2.default)(_declarationStatement, 1),
    functionDeclaration = _declarationStatement2[0];
  const isTypeDefinedBeforeInput = functionDeclaration === null || functionDeclaration === void 0 ? void 0 : (_functionDeclaration$ = functionDeclaration.id) === null || _functionDeclaration$ === void 0 ? void 0 : _functionDeclaration$.typeAnnotation;
  if (isTypeDefinedBeforeInput) {
    var _propToCheck$name;
    return checkParamTypeBeforeInput(context, functionDeclaration, propToCheck === null || propToCheck === void 0 ? void 0 : (_propToCheck$name = propToCheck.name) === null || _propToCheck$name === void 0 ? void 0 : _propToCheck$name.name);
  }
  const params = functionDeclaration === null || functionDeclaration === void 0 ? void 0 : (_functionDeclaration$2 = functionDeclaration.init) === null || _functionDeclaration$2 === void 0 ? void 0 : _functionDeclaration$2.params;
  if (params !== null && params !== void 0 && params.length) {
    var _propToCheck$name2;
    return checkParamType(context, params, propToCheck === null || propToCheck === void 0 ? void 0 : (_propToCheck$name2 = propToCheck.name) === null || _propToCheck$name2 === void 0 ? void 0 : _propToCheck$name2.name);
  }
  return false;
}
function checkTypeScriptType(context, propToCheck) {
  const declarationStatement = searchParentByProperty(propToCheck, 'declarations');
  const functionDeclaration = searchParentByType(propToCheck, 'FunctionDeclaration');
  if (declarationStatement) {
    return checkArrowFunctions(context, declarationStatement, propToCheck);
  }
  if (functionDeclaration) {
    const params = functionDeclaration === null || functionDeclaration === void 0 ? void 0 : functionDeclaration.params;
    if (params !== null && params !== void 0 && params.length) {
      var _propToCheck$name3;
      return checkParamType(context, params, propToCheck === null || propToCheck === void 0 ? void 0 : (_propToCheck$name3 = propToCheck.name) === null || _propToCheck$name3 === void 0 ? void 0 : _propToCheck$name3.name);
    }
  }
  return false;
}
function checkParamTypeBeforeInput(context, functionDeclaration, paramName) {
  var _functionDeclaration$3, _functionDeclaration$4, _functionDeclaration$5, _functionDeclaration$6, _functionDeclaration$7, _functionDeclaration$8, _functionDeclaration$9, _functionDeclaration$10, _functionDeclaration$11, _functionDeclaration$12, _functionDeclaration$13;
  const intlMessageObjectLocalName = getImportedLibLocalName(context, 'IntlMessageObject', '@jutro/prop-types');
  const literalTypeName = functionDeclaration === null || functionDeclaration === void 0 ? void 0 : (_functionDeclaration$3 = functionDeclaration.id) === null || _functionDeclaration$3 === void 0 ? void 0 : (_functionDeclaration$4 = _functionDeclaration$3.typeAnnotation) === null || _functionDeclaration$4 === void 0 ? void 0 : (_functionDeclaration$5 = _functionDeclaration$4.typeAnnotation) === null || _functionDeclaration$5 === void 0 ? void 0 : (_functionDeclaration$6 = _functionDeclaration$5.typeParameters) === null || _functionDeclaration$6 === void 0 ? void 0 : (_functionDeclaration$7 = _functionDeclaration$6.params[0]) === null || _functionDeclaration$7 === void 0 ? void 0 : (_functionDeclaration$8 = _functionDeclaration$7.typeName) === null || _functionDeclaration$8 === void 0 ? void 0 : _functionDeclaration$8.name;
  if (literalTypeName) {
    return checkGenericType(functionDeclaration, literalTypeName, paramName, intlMessageObjectLocalName);
  }
  const params = (functionDeclaration === null || functionDeclaration === void 0 ? void 0 : (_functionDeclaration$9 = functionDeclaration.id) === null || _functionDeclaration$9 === void 0 ? void 0 : (_functionDeclaration$10 = _functionDeclaration$9.typeAnnotation) === null || _functionDeclaration$10 === void 0 ? void 0 : (_functionDeclaration$11 = _functionDeclaration$10.typeAnnotation) === null || _functionDeclaration$11 === void 0 ? void 0 : (_functionDeclaration$12 = _functionDeclaration$11.typeParameters) === null || _functionDeclaration$12 === void 0 ? void 0 : (_functionDeclaration$13 = _functionDeclaration$12.params[0]) === null || _functionDeclaration$13 === void 0 ? void 0 : _functionDeclaration$13.members) || [];
  const _getSelectedParam = getSelectedParam(params, paramName),
    _getSelectedParam2 = (0, _slicedToArray2.default)(_getSelectedParam, 1),
    selectedParam = _getSelectedParam2[0];
  if (selectedParam !== null && selectedParam !== void 0 && selectedParam.length) {
    var _selectedParam$key, _selectedParam$typeAn, _selectedParam$typeAn2, _selectedParam$typeAn3;
    return (selectedParam === null || selectedParam === void 0 ? void 0 : (_selectedParam$key = selectedParam.key) === null || _selectedParam$key === void 0 ? void 0 : _selectedParam$key.name) === paramName && (selectedParam === null || selectedParam === void 0 ? void 0 : (_selectedParam$typeAn = selectedParam.typeAnnotation) === null || _selectedParam$typeAn === void 0 ? void 0 : (_selectedParam$typeAn2 = _selectedParam$typeAn.typeAnnotation) === null || _selectedParam$typeAn2 === void 0 ? void 0 : (_selectedParam$typeAn3 = _selectedParam$typeAn2.typeName) === null || _selectedParam$typeAn3 === void 0 ? void 0 : _selectedParam$typeAn3.name) === intlMessageObjectLocalName;
  }
}
function getSelectedParam(params, paramName) {
  if (!Array.isArray(params)) {
    return [];
  }
  return params === null || params === void 0 ? void 0 : params.filter(param => {
    if ((param === null || param === void 0 ? void 0 : param.type) == 'TSPropertySignature') {
      var _param$key;
      return (param === null || param === void 0 ? void 0 : (_param$key = param.key) === null || _param$key === void 0 ? void 0 : _param$key.name) === paramName;
    }
    if ((param === null || param === void 0 ? void 0 : param.type) === 'Identifier') {
      return (param === null || param === void 0 ? void 0 : param.name) === paramName;
    }
    if ((param === null || param === void 0 ? void 0 : param.type) === 'ObjectPattern') {
      var _param$properties;
      const isPropDefined = param === null || param === void 0 ? void 0 : (_param$properties = param.properties) === null || _param$properties === void 0 ? void 0 : _param$properties.filter(prop => {
        var _prop$key4;
        return (prop === null || prop === void 0 ? void 0 : (_prop$key4 = prop.key) === null || _prop$key4 === void 0 ? void 0 : _prop$key4.name) === paramName;
      });
      return isPropDefined === null || isPropDefined === void 0 ? void 0 : isPropDefined.length;
    }
    return false;
  });
}
function checkParamType(context, params, paramName) {
  const selectedParams = getSelectedParam(params, paramName);
  if (selectedParams !== null && selectedParams !== void 0 && selectedParams.length) {
    const intlMessageObjectLocalName = getImportedLibLocalName(context, 'IntlMessageObject', '@jutro/prop-types');
    const _selectedParams = (0, _slicedToArray2.default)(selectedParams, 1),
      selectedParam = _selectedParams[0];
    if ((selectedParam === null || selectedParam === void 0 ? void 0 : selectedParam.type) === 'Identifier') {
      var _selectedParam$typeAn4, _selectedParam$typeAn5, _selectedParam$typeAn6;
      return (selectedParam === null || selectedParam === void 0 ? void 0 : selectedParam.name) === paramName && (selectedParam === null || selectedParam === void 0 ? void 0 : (_selectedParam$typeAn4 = selectedParam.typeAnnotation) === null || _selectedParam$typeAn4 === void 0 ? void 0 : (_selectedParam$typeAn5 = _selectedParam$typeAn4.typeAnnotation) === null || _selectedParam$typeAn5 === void 0 ? void 0 : (_selectedParam$typeAn6 = _selectedParam$typeAn5.typeName) === null || _selectedParam$typeAn6 === void 0 ? void 0 : _selectedParam$typeAn6.name) === intlMessageObjectLocalName;
    }
    if ((selectedParam === null || selectedParam === void 0 ? void 0 : selectedParam.type) === 'ObjectPattern') {
      var _selectedParam$typeAn7, _selectedParam$typeAn8;
      const typeAnnotationType = selectedParam === null || selectedParam === void 0 ? void 0 : (_selectedParam$typeAn7 = selectedParam.typeAnnotation) === null || _selectedParam$typeAn7 === void 0 ? void 0 : (_selectedParam$typeAn8 = _selectedParam$typeAn7.typeAnnotation) === null || _selectedParam$typeAn8 === void 0 ? void 0 : _selectedParam$typeAn8.type;
      if (typeAnnotationType === 'TSTypeLiteral') {
        var _selectedParam$typeAn9, _selectedParam$typeAn10, _selectedParam$typeAn11;
        const typeFound = selectedParam === null || selectedParam === void 0 ? void 0 : (_selectedParam$typeAn9 = selectedParam.typeAnnotation) === null || _selectedParam$typeAn9 === void 0 ? void 0 : (_selectedParam$typeAn10 = _selectedParam$typeAn9.typeAnnotation) === null || _selectedParam$typeAn10 === void 0 ? void 0 : (_selectedParam$typeAn11 = _selectedParam$typeAn10.members) === null || _selectedParam$typeAn11 === void 0 ? void 0 : _selectedParam$typeAn11.filter(param => {
          var _param$key2, _param$typeAnnotation, _param$typeAnnotation2, _param$typeAnnotation3;
          return (param === null || param === void 0 ? void 0 : (_param$key2 = param.key) === null || _param$key2 === void 0 ? void 0 : _param$key2.name) === paramName && (param === null || param === void 0 ? void 0 : (_param$typeAnnotation = param.typeAnnotation) === null || _param$typeAnnotation === void 0 ? void 0 : (_param$typeAnnotation2 = _param$typeAnnotation.typeAnnotation) === null || _param$typeAnnotation2 === void 0 ? void 0 : (_param$typeAnnotation3 = _param$typeAnnotation2.typeName) === null || _param$typeAnnotation3 === void 0 ? void 0 : _param$typeAnnotation3.name) === intlMessageObjectLocalName;
        });
        return typeFound === null || typeFound === void 0 ? void 0 : typeFound.length;
      }
      if (typeAnnotationType === 'TSTypeReference') {
        var _selectedParam$typeAn12, _selectedParam$typeAn13, _selectedParam$typeAn14;
        const typeReferenceName = selectedParam === null || selectedParam === void 0 ? void 0 : (_selectedParam$typeAn12 = selectedParam.typeAnnotation) === null || _selectedParam$typeAn12 === void 0 ? void 0 : (_selectedParam$typeAn13 = _selectedParam$typeAn12.typeAnnotation) === null || _selectedParam$typeAn13 === void 0 ? void 0 : (_selectedParam$typeAn14 = _selectedParam$typeAn13.typeName) === null || _selectedParam$typeAn14 === void 0 ? void 0 : _selectedParam$typeAn14.name;
        return checkGenericType(selectedParam, typeReferenceName, paramName, intlMessageObjectLocalName);
      }
    }
    return false;
  }
  return false;
}
function checkGenericType(node, typeReferenceName, paramName, intlMessageObjectLocalName) {
  var _rootProgram$body;
  const rootProgram = getRootProgram(node);
  const typeObject = rootProgram === null || rootProgram === void 0 ? void 0 : (_rootProgram$body = rootProgram.body) === null || _rootProgram$body === void 0 ? void 0 : _rootProgram$body.find(_dec => {
    if ((_dec === null || _dec === void 0 ? void 0 : _dec.type) === 'ExportNamedDeclaration') {
      var _dec$declaration$id, _dec$declaration;
      return (_dec === null || _dec === void 0 ? void 0 : (_dec$declaration$id = _dec.declaration.id) === null || _dec$declaration$id === void 0 ? void 0 : _dec$declaration$id.name) === typeReferenceName && (_dec === null || _dec === void 0 ? void 0 : (_dec$declaration = _dec.declaration) === null || _dec$declaration === void 0 ? void 0 : _dec$declaration.type) === 'TSTypeAliasDeclaration';
    }
    if ((_dec === null || _dec === void 0 ? void 0 : _dec.type) === 'TSTypeAliasDeclaration') {
      var _dec$id;
      return (_dec === null || _dec === void 0 ? void 0 : (_dec$id = _dec.id) === null || _dec$id === void 0 ? void 0 : _dec$id.name) === typeReferenceName;
    }
  });
  if (typeObject) {
    var _members;
    let members;
    if ((typeObject === null || typeObject === void 0 ? void 0 : typeObject.type) === 'ExportNamedDeclaration') {
      var _typeObject$declarati, _typeObject$declarati2;
      members = typeObject === null || typeObject === void 0 ? void 0 : (_typeObject$declarati = typeObject.declaration) === null || _typeObject$declarati === void 0 ? void 0 : (_typeObject$declarati2 = _typeObject$declarati.typeAnnotation) === null || _typeObject$declarati2 === void 0 ? void 0 : _typeObject$declarati2.members;
    }
    if ((typeObject === null || typeObject === void 0 ? void 0 : typeObject.type) === 'TSTypeAliasDeclaration') {
      var _typeObject$typeAnnot;
      members = typeObject === null || typeObject === void 0 ? void 0 : (_typeObject$typeAnnot = typeObject.typeAnnotation) === null || _typeObject$typeAnnot === void 0 ? void 0 : _typeObject$typeAnnot.members;
    }
    return (_members = members) === null || _members === void 0 ? void 0 : _members.find(_type => {
      var _type$key, _type$typeAnnotation, _type$typeAnnotation$, _type$typeAnnotation$2;
      return (_type === null || _type === void 0 ? void 0 : (_type$key = _type.key) === null || _type$key === void 0 ? void 0 : _type$key.name) === paramName && (_type === null || _type === void 0 ? void 0 : (_type$typeAnnotation = _type.typeAnnotation) === null || _type$typeAnnotation === void 0 ? void 0 : (_type$typeAnnotation$ = _type$typeAnnotation.typeAnnotation) === null || _type$typeAnnotation$ === void 0 ? void 0 : (_type$typeAnnotation$2 = _type$typeAnnotation$.typeName) === null || _type$typeAnnotation$2 === void 0 ? void 0 : _type$typeAnnotation$2.name) === intlMessageObjectLocalName;
    });
  }
  return false;
}
function checkComponentPropsErrors(context, i18nProp, componentProps) {
  const filteredProps = componentProps === null || componentProps === void 0 ? void 0 : componentProps.filter(prop => {
    var _prop$name;
    return (prop === null || prop === void 0 ? void 0 : (_prop$name = prop.name) === null || _prop$name === void 0 ? void 0 : _prop$name.name) === i18nProp;
  });
  if (!filteredProps.length) {
    return false;
  }
  const _filteredProps = (0, _slicedToArray2.default)(filteredProps, 1),
    propToCheck = _filteredProps[0];
  const _getType2 = getType(propToCheck),
    isAHardCodedValue = _getType2.isAHardCodedValue,
    isAVariable = _getType2.isAVariable,
    isAnObject = _getType2.isAnObject,
    isAFunction = _getType2.isAFunction;
  if (isAHardCodedValue) {
    return true;
  }
  if (isAFunction) {
    var _propToCheck$value7, _propToCheck$value7$e, _propToCheck$value7$e2;
    const functionName = propToCheck === null || propToCheck === void 0 ? void 0 : (_propToCheck$value7 = propToCheck.value) === null || _propToCheck$value7 === void 0 ? void 0 : (_propToCheck$value7$e = _propToCheck$value7.expression) === null || _propToCheck$value7$e === void 0 ? void 0 : (_propToCheck$value7$e2 = _propToCheck$value7$e.callee) === null || _propToCheck$value7$e2 === void 0 ? void 0 : _propToCheck$value7$e2.name;
    return checkFunction(context, functionName);
  }
  if (isAnObject) {
    var _propToCheck$value8, _propToCheck$value8$e;
    const objectDefinition = propToCheck === null || propToCheck === void 0 ? void 0 : (_propToCheck$value8 = propToCheck.value) === null || _propToCheck$value8 === void 0 ? void 0 : (_propToCheck$value8$e = _propToCheck$value8.expression) === null || _propToCheck$value8$e === void 0 ? void 0 : _propToCheck$value8$e.properties;
    return checkObject(objectDefinition);
  }
  if (isAVariable) {
    return searchVariableRecursively(context, propToCheck);
  }
  return false;
}
function checkJSX(context, node, i18nComponentPropsMap) {
  var _node$openingElement, _node$openingElement$;
  const componentToCheck = node === null || node === void 0 ? void 0 : (_node$openingElement = node.openingElement) === null || _node$openingElement === void 0 ? void 0 : (_node$openingElement$ = _node$openingElement.name) === null || _node$openingElement$ === void 0 ? void 0 : _node$openingElement$.name;
  const componentShouldBeChecked = !!i18nComponentPropsMap[componentToCheck];
  if (componentShouldBeChecked) {
    var _node$openingElement2;
    const i18nPropsToCheck = i18nComponentPropsMap[componentToCheck];
    const nodeComponentProps = node === null || node === void 0 ? void 0 : (_node$openingElement2 = node.openingElement) === null || _node$openingElement2 === void 0 ? void 0 : _node$openingElement2.attributes;
    i18nPropsToCheck.map(i18nProp => {
      const foundError = checkComponentPropsErrors(context, i18nProp, nodeComponentProps);
      if (foundError) {
        context.report({
          node,
          messageId: 'invalidI18nProp',
          data: {
            propToCheck: i18nProp,
            componentToCheck
          }
        });
      }
    });
  }
}
const i18nComponentPropsMap = getI18nComponentProps();
module.exports = {
  meta: {
    messages: {
      invalidI18nProp: "The prop '{{propToCheck}}' on the component '{{componentToCheck}}' should be an i18n shape message"
    }
  },
  create(context) {
    return {
      JSONProperty(node) {
        checkMetadata(context, node, i18nComponentPropsMap);
      },
      JSXElement(node) {
        checkJSX(context, node, i18nComponentPropsMap);
      }
    };
  }
};