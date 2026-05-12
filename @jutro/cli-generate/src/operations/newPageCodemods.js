"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.componentMapCodemod = exports.addPageToAppRoutesMetadata = void 0;
var _jscodeshift = _interopRequireDefault(require("jscodeshift"));
var _concat = _interopRequireDefault(require("lodash/concat"));
var _get = _interopRequireDefault(require("lodash/get"));
var _cliCommon = require("@jutro/cli-common");
const APP_FLOOR_PLAN = 'AppFloorPlan';
const COMPONENT_MAP = 'componentMap';
const isAppFloorPlanDefined = source => source.find(_jscodeshift.default.JSXOpeningElement).some(_ref => {
  let value = _ref.value;
  return (0, _get.default)(value, ['name', 'name'], '').includes(APP_FLOOR_PLAN);
});
const componentMapCodemod = _ref2 => {
  let name = _ref2.name,
    pathToNewComponent = _ref2.pathToNewComponent;
  return [{
    description: "add ".concat(name, " to componentMap"),
    action: source => {
      var _componentMapRef3;
      const handleUpdate = _ref3 => {
        let value = _ref3.value;
        const objectValue = _jscodeshift.default.identifier(name);
        const objectKey = _jscodeshift.default.identifier(name);
        const newProperty = _jscodeshift.default.objectProperty(objectKey, objectValue);
        newProperty.shorthand = true;
        value.properties.push(newProperty);
      };
      if (!isAppFloorPlanDefined(source)) {
        (0, _cliCommon.logWarn)("unable to find component ".concat(APP_FLOOR_PLAN, ", make sure to add your new page to the app level ").concat(COMPONENT_MAP, " if needed"));
        return source;
      }
      let componentMapRef = {};
      source.find(_jscodeshift.default.JSXOpeningElement).filter(_ref4 => {
        let value = _ref4.value;
        return (0, _get.default)(value, ['name', 'name'], '').includes(APP_FLOOR_PLAN);
      }).some(_ref5 => {
        var _value$attributes, _componentMapRef, _value$attributes2, _componentMapRef2;
        let value = _ref5.value;
        const variableDefinedReference = value === null || value === void 0 ? void 0 : (_value$attributes = value.attributes) === null || _value$attributes === void 0 ? void 0 : _value$attributes.find(_ref6 => {
          let attributeValue = _ref6.value;
          return attributeValue.expression.name === COMPONENT_MAP;
        });
        componentMapRef = {
          ref: variableDefinedReference
        };
        if ((_componentMapRef = componentMapRef) !== null && _componentMapRef !== void 0 && _componentMapRef.ref) {
          return true;
        }
        const inlineObjectReference = value === null || value === void 0 ? void 0 : (_value$attributes2 = value.attributes) === null || _value$attributes2 === void 0 ? void 0 : _value$attributes2.find(_ref7 => {
          let objectName = _ref7.name;
          return objectName.name === COMPONENT_MAP;
        });
        componentMapRef = {
          ref: inlineObjectReference,
          isInline: true
        };
        if ((_componentMapRef2 = componentMapRef) !== null && _componentMapRef2 !== void 0 && _componentMapRef2.ref) {
          return true;
        }
        return false;
      });
      if ((_componentMapRef3 = componentMapRef) !== null && _componentMapRef3 !== void 0 && _componentMapRef3.ref && componentMapRef.isInline) {
        var _componentMapRef4, _componentMapRef4$ref, _componentMapRef4$ref2, _componentMapRef4$ref3;
        return source.find(_jscodeshift.default.ObjectExpression, {
          start: (_componentMapRef4 = componentMapRef) === null || _componentMapRef4 === void 0 ? void 0 : (_componentMapRef4$ref = _componentMapRef4.ref) === null || _componentMapRef4$ref === void 0 ? void 0 : (_componentMapRef4$ref2 = _componentMapRef4$ref.value) === null || _componentMapRef4$ref2 === void 0 ? void 0 : (_componentMapRef4$ref3 = _componentMapRef4$ref2.expression) === null || _componentMapRef4$ref3 === void 0 ? void 0 : _componentMapRef4$ref3.start
        }).forEach(handleUpdate);
      }
      if (componentMapRef.ref && !componentMapRef.isInline) {
        return source.find(_jscodeshift.default.ObjectExpression).filter(_ref8 => {
          let parentPath = _ref8.parentPath;
          return (0, _get.default)(parentPath, ['value', 'id', 'name'], '') === componentMapRef.ref.value.expression.name;
        }).forEach(handleUpdate);
      }
      return source.find(_jscodeshift.default.JSXOpeningElement).filter(_ref9 => {
        let value = _ref9.value;
        return (0, _get.default)(value, ['name', 'name'], '').includes(APP_FLOOR_PLAN);
      }).forEach(_ref10 => {
        var _value$attributes3;
        let value = _ref10.value;
        const componentMapPropName = _jscodeshift.default.jsxIdentifier(COMPONENT_MAP);
        const componentMapPropValueAndKey = _jscodeshift.default.identifier(name);
        const newProperty = _jscodeshift.default.objectProperty(componentMapPropValueAndKey, componentMapPropValueAndKey);
        newProperty.shorthand = true;
        const newObjectExpression = _jscodeshift.default.objectExpression([newProperty]);
        const newExpressionContainer = _jscodeshift.default.jsxExpressionContainer(newObjectExpression);
        const newProp = _jscodeshift.default.jsxAttribute(componentMapPropName, newExpressionContainer);
        value === null || value === void 0 ? void 0 : (_value$attributes3 = value.attributes) === null || _value$attributes3 === void 0 ? void 0 : _value$attributes3.push(newProp);
      });
    },
    applyTo: 'app'
  }, {
    description: "add import for ".concat(name),
    action: source => {
      if (!isAppFloorPlanDefined(source)) {
        return source;
      }
      return source.insertImportSpecifier(name, pathToNewComponent);
    },
    applyTo: 'app'
  }];
};
exports.componentMapCodemod = componentMapCodemod;
const addPageToAppRoutesMetadata = name => [{
  description: 'add page to metadata routes',
  action: source => {
    if (source.type === 'floorplan' && source.routes) {
      source.routes = (0, _concat.default)(source.routes, {
        title: {
          id: "jutro-app.Pages.".concat(name, ".title"),
          defaultMessage: name
        },
        path: "/".concat(name),
        exact: !name.includes('Wizard'),
        component: name
      });
      return source;
    }
    return null;
  },
  applyTo: 'app'
}];
exports.addPageToAppRoutesMetadata = addPageToAppRoutesMetadata;