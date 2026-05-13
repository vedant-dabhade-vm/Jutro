"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getNames = getNames;
exports.setUpFilters = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
require("core-js/modules/web.dom-collections.iterator.js");
require("core-js/modules/es.array.unscopables.flat.js");
var _indexOf = _interopRequireDefault(require("lodash/indexOf"));
var _path = require("path");
var traverseTypes = _interopRequireWildcard(require("@babel/traverse"));
var _cliCommon = require("@jutro/cli-common");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
function getNames(propToCheck) {
  if (propToCheck.type === 'JSXIdentifier' || propToCheck.type === 'JSXNamespacedName') {
    return propToCheck === null || propToCheck === void 0 ? void 0 : propToCheck.name;
  }
  if (propToCheck.type === 'JSXMemberExpression') {
    var _propToCheck$property;
    return propToCheck === null || propToCheck === void 0 ? void 0 : (_propToCheck$property = propToCheck.property) === null || _propToCheck$property === void 0 ? void 0 : _propToCheck$property.name;
  }
  return undefined;
}
function getCalleeName(propToCheck) {
  if (propToCheck.type === 'Identifier') {
    return propToCheck === null || propToCheck === void 0 ? void 0 : propToCheck.name;
  }
  return undefined;
}
function getProps(JSXElement) {
  const props = {};
  JSXElement === null || JSXElement === void 0 ? void 0 : JSXElement.attributes.forEach(attribute => {
    var _attribute$name;
    if (attribute.type === 'JSXAttribute' && attribute !== null && attribute !== void 0 && (_attribute$name = attribute.name) !== null && _attribute$name !== void 0 && _attribute$name.name) {
      var _attribute$name2;
      props[attribute === null || attribute === void 0 ? void 0 : (_attribute$name2 = attribute.name) === null || _attribute$name2 === void 0 ? void 0 : _attribute$name2.name] = extractValueFromAttribute(attribute);
    }
  });
  return props;
}
function updatePropertyArray(propertyArray, propertyToAdd) {
  if (propertyArray && propertyArray.length > 0) {
    return [...propertyArray, propertyToAdd];
  }
  return [propertyToAdd];
}
function getExpressionChilds(expression, children) {
  const expressionType = expression === null || expression === void 0 ? void 0 : expression.type;
  if (expressionType === 'LogicalExpression') {
    children.expression = updatePropertyArray(children.expression, 'CONDITIONAL');
  } else if (expressionType === 'ArrayExpression') {
    children.expression = updatePropertyArray(children.expression, 'ARRAY');
  } else if (expressionType === 'Identifier') {
    children.variableIdentifier = updatePropertyArray(children.variableIdentifier, expression === null || expression === void 0 ? void 0 : expression.name);
  } else if (expressionType === 'ArrowFunctionExpression') {
    children.expression = updatePropertyArray(children.expression, 'ARROW_FUNCTION');
  } else if (expressionType === 'OptionalCallExpression') {
    const memberExpression = expression.callee;
    const property = memberExpression.property;
    if ((property === null || property === void 0 ? void 0 : property.name) === 'map') {
      children.expression = updatePropertyArray(children.expression, 'ARRAY');
    }
  } else if (expressionType === 'CallExpression') {
    const memberExpression = expression.callee;
    const property = memberExpression.property;
    if ((property === null || property === void 0 ? void 0 : property.name) === 'map') {
      children.expression = updatePropertyArray(children.expression, 'ARRAY');
    }
  } else if (expressionType === 'StringLiteral') {
    children.text = updatePropertyArray(children.text, expression === null || expression === void 0 ? void 0 : expression.value);
  } else if (expressionType === 'BooleanLiteral') {
    children.boolean = updatePropertyArray(children.boolean, expression === null || expression === void 0 ? void 0 : expression.value);
  }
  return children;
}
function getChildren(JSXElement) {
  const children = {};
  JSXElement === null || JSXElement === void 0 ? void 0 : JSXElement.children.forEach(child => {
    const childType = child === null || child === void 0 ? void 0 : child.type;
    if (childType === 'JSXElement') {
      const jsxOpeningElement = child === null || child === void 0 ? void 0 : child.openingElement.name;
      const jsxIdentifier = jsxOpeningElement;
      if (jsxIdentifier.type === 'JSXIdentifier') {
        children.jsxElement = updatePropertyArray(children.jsxElement, jsxIdentifier.name);
      } else if (jsxIdentifier.type === 'JSXMemberExpression') {
        const memberExpressionType = jsxOpeningElement;
        const expressionProperty = memberExpressionType === null || memberExpressionType === void 0 ? void 0 : memberExpressionType.property;
        if (expressionProperty.name === 'Fragment') {
          children.jsxElement = updatePropertyArray(children.jsxElement, 'REACT_FRAGMENT');
        }
      }
    } else if (childType === 'JSXExpressionContainer') {
      const expressionType = child === null || child === void 0 ? void 0 : child.expression;
      return getExpressionChilds(expressionType, children);
    }
    return children;
  });
  return children;
}
function extractValueFromAttribute(attribute) {
  var _attribute$value, _attribute$value2;
  switch ((_attribute$value = attribute.value) === null || _attribute$value === void 0 ? void 0 : _attribute$value.type) {
    case 'StringLiteral':
      return (_attribute$value2 = attribute.value) === null || _attribute$value2 === void 0 ? void 0 : _attribute$value2.value;
    case 'JSXExpressionContainer':
      const expression = attribute.value.expression;
      if (expression.type === 'ArrowFunctionExpression') {
        return 'ARROW_FUNCTION';
      }
      if (expression.type === 'ObjectExpression') {
        return 'OBJECT';
      }
      if (expression.type === 'CallExpression') {
        return 'FUNCTION_CALL';
      }
      return 'VARIABLE';
    case undefined:
      return 'true';
    default:
      return 'UNKNOWN';
  }
}
const setUpFilters = (ast, projectPath) => {
  const jutroImportsList = getJutroImportsList(ast);
  const jutroPlatformImportsList = getJutroPlatformImportsList(ast);
  const jutroSpecifiersList = Object.values(jutroImportsList).flat();
  const jutroPlatformSpecifiersList = Object.values(jutroPlatformImportsList).flat();
  const externalLibImportsList = getExternalLibImportsList(ast, projectPath);
  const externalLibSpecifiersList = Object.values(externalLibImportsList).flat();
  const jutroJSXFilter = path => {
    if (path.isJSXElement()) {
      var _path$node;
      const openingElementName = (_path$node = path.node) === null || _path$node === void 0 ? void 0 : _path$node.openingElement.name;
      const name = getNames(openingElementName);
      if (name && jutroSpecifiersList.includes(name)) {
        var _path$node2;
        const componentProps = getProps((_path$node2 = path.node) === null || _path$node2 === void 0 ? void 0 : _path$node2.openingElement);
        const children = getChildren(path.node);
        return {
          component: name,
          props: componentProps,
          children
        };
      }
    }
    return undefined;
  };
  const jutroAPIFilter = path => {
    if (path.isCallExpression()) {
      var _path$node3;
      const calleeObject = (_path$node3 = path.node) === null || _path$node3 === void 0 ? void 0 : _path$node3.callee;
      const name = getCalleeName(calleeObject);
      if (name && jutroSpecifiersList.includes(name)) {
        return name;
      }
    }
    return undefined;
  };
  const jutroPlatformJSXFilter = path => {
    if (path.isJSXElement()) {
      var _path$node4;
      const openingElementName = (_path$node4 = path.node) === null || _path$node4 === void 0 ? void 0 : _path$node4.openingElement.name;
      const name = getNames(openingElementName);
      if (name && jutroPlatformSpecifiersList.includes(name)) {
        var _path$node5;
        const componentProps = getProps((_path$node5 = path.node) === null || _path$node5 === void 0 ? void 0 : _path$node5.openingElement);
        return {
          component: name,
          props: componentProps
        };
      }
    }
    return undefined;
  };
  const jutroPlatformAPIFilter = path => {
    if (path.isCallExpression()) {
      var _path$node6;
      const calleeObject = (_path$node6 = path.node) === null || _path$node6 === void 0 ? void 0 : _path$node6.callee;
      const name = getCalleeName(calleeObject);
      if (name && jutroPlatformSpecifiersList.includes(name)) {
        return name;
      }
    }
    return undefined;
  };
  const externalLibAPIFilter = path => {
    if (path.isCallExpression()) {
      var _path$node7, _calleeObject$propert, _getCalleeName;
      const calleeObject = (_path$node7 = path.node) === null || _path$node7 === void 0 ? void 0 : _path$node7.callee;
      const memberExpressionCalleeName = calleeObject === null || calleeObject === void 0 ? void 0 : (_calleeObject$propert = calleeObject.property) === null || _calleeObject$propert === void 0 ? void 0 : _calleeObject$propert.name;
      const name = (_getCalleeName = getCalleeName(calleeObject)) !== null && _getCalleeName !== void 0 ? _getCalleeName : memberExpressionCalleeName;
      if (name && externalLibSpecifiersList.includes(name)) {
        for (const _ref of Object.entries(externalLibImportsList)) {
          var _ref2 = (0, _slicedToArray2.default)(_ref, 2);
          const key = _ref2[0];
          const value = _ref2[1];
          if (value.includes(name)) {
            return {
              import: key,
              api: name
            };
          }
        }
      }
    }
    return undefined;
  };
  const externalLibJSXFilter = path => {
    if (path.isJSXElement()) {
      var _path$node8;
      const openingElementName = (_path$node8 = path.node) === null || _path$node8 === void 0 ? void 0 : _path$node8.openingElement.name;
      const elementName = getNames(openingElementName);
      if (elementName && externalLibSpecifiersList.includes(elementName)) {
        var _path$node9;
        const componentProps = getProps((_path$node9 = path.node) === null || _path$node9 === void 0 ? void 0 : _path$node9.openingElement);
        return {
          component: elementName,
          props: componentProps
        };
      }
    }
    return undefined;
  };
  return {
    jutroJSXFilter,
    jutroAPIFilter,
    jutroPlatformJSXFilter,
    jutroPlatformAPIFilter,
    externalLibAPIFilter,
    externalLibJSXFilter
  };
};
exports.setUpFilters = setUpFilters;
const getJutroImportsList = ast => {
  const jutroImportsList = {};
  traverseTypes.default(ast, {
    ImportDeclaration(path) {
      const importName = path.node.source.value;
      if (importName.includes('@jutro')) {
        const jutroSpecifiersList = path.node.specifiers.map(specifier => {
          var _specifier$local$name, _specifier$local;
          return (_specifier$local$name = specifier === null || specifier === void 0 ? void 0 : (_specifier$local = specifier.local) === null || _specifier$local === void 0 ? void 0 : _specifier$local.name) !== null && _specifier$local$name !== void 0 ? _specifier$local$name : specifier.local.name;
        });
        jutroImportsList[importName] = jutroSpecifiersList;
      }
    }
  });
  return jutroImportsList;
};
const getJutroPlatformImportsList = ast => {
  const jutroImportsList = {};
  traverseTypes.default(ast, {
    ImportDeclaration(path) {
      const importName = path.node.source.value;
      if (_cliCommon.jutroPlatformPackages.includes(importName)) {
        const jutroSpecifiersList = path.node.specifiers.map(specifier => {
          var _specifier$local2;
          return (_specifier$local2 = specifier.local) === null || _specifier$local2 === void 0 ? void 0 : _specifier$local2.name;
        });
        jutroImportsList[importName] = jutroSpecifiersList;
      }
    }
  });
  return jutroImportsList;
};
const getExternalLibImportsList = (ast, projectPath) => {
  const externalImportsList = {};
  const packageDependencies = (0, _cliCommon.getConsumerApplicationPackage)((0, _path.join)(projectPath, 'package.json'));
  const nonJutroDependencies = packageDependencies && Object.entries({
    ...packageDependencies.dependencies,
    ...packageDependencies.devDependencies
  }).filter(_ref3 => {
    let _ref4 = (0, _slicedToArray2.default)(_ref3, 1),
      dep = _ref4[0];
    return !dep.includes('@jutro');
  }).map(_ref5 => {
    let _ref6 = (0, _slicedToArray2.default)(_ref5, 2),
      dep = _ref6[0],
      version = _ref6[1];
    return "".concat(dep, "@").concat(version);
  });
  traverseTypes.default(ast, {
    ImportDeclaration(path) {
      const importName = path.node.source.value;
      const externalPkgName = nonJutroDependencies.map(dep => dep.split('@')[0]);
      if (externalPkgName.includes(importName)) {
        const importSpecifiersList = path.node.specifiers.map(specifier => {
          var _specifier$local$name2, _specifier$local3;
          return (_specifier$local$name2 = specifier === null || specifier === void 0 ? void 0 : (_specifier$local3 = specifier.local) === null || _specifier$local3 === void 0 ? void 0 : _specifier$local3.name) !== null && _specifier$local$name2 !== void 0 ? _specifier$local$name2 : specifier.local.name;
        });
        const externalPkgIndex = (0, _indexOf.default)(externalPkgName, importName);
        externalImportsList[nonJutroDependencies[externalPkgIndex]] = importSpecifiersList;
      }
    }
  });
  return externalImportsList;
};