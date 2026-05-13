"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.reducer = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _get = _interopRequireDefault(require("lodash/get"));
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _isObject = _interopRequireDefault(require("lodash/isObject"));
var _isUndefined = _interopRequireDefault(require("lodash/isUndefined"));
var _get2 = _interopRequireDefault(require("lodash/fp/get"));
var _identity = _interopRequireDefault(require("lodash/fp/identity"));
var _actionTypes = require("./actionTypes");
var _sections = require("./sections");
const increaseCount = (state, payload, getKey, type) => {
  if ((0, _isUndefined.default)(payload) || (0, _isEmpty.default)(payload)) {
    return {
      ...state
    };
  }
  if ((0, _isObject.default)(payload) && type === _sections.JUTRO_COMPONENT_USED) {
    const oldStateProps = (0, _get.default)(state, [payload === null || payload === void 0 ? void 0 : payload.component, 'props'], []);
    const currentPayloadProps = payload.componentProps;
    const formattedCurrentProps = (0, _isUndefined.default)(currentPayloadProps) || (0, _isEmpty.default)(currentPayloadProps) ? 'NO_PROPS_USED' : currentPayloadProps;
    const combinedStateProps = [...oldStateProps, formattedCurrentProps];
    return {
      ...state,
      [payload.component]: {
        props: combinedStateProps
      }
    };
  }
  return {
    ...state,
    [getKey(payload)]: (0, _get.default)(state, [getKey(payload)], 0) + 1
  };
};
const reducer = (state, _ref) => {
  let payload = _ref.payload,
    type = _ref.type;
  switch (type) {
    case _actionTypes.INCREASE_COMPONENT_COUNT:
      return increaseCount(state, payload, (0, _get2.default)('component'), _sections.JUTRO_COMPONENT_USED);
    case _actionTypes.INCREASE_DATATYPE_COUNT:
      return increaseCount(state, payload, (0, _get2.default)('datatype'));
    case _actionTypes.INCREASE_METADATA_TYPE_COUNT:
      return increaseCount(state, payload, (0, _get2.default)('type'));
    case _actionTypes.INCREASE_CONTENT_FEATURE_COUNT:
      return increaseCount(state, payload, _identity.default);
    case _actionTypes.INCREASE_CONTENT_LAYOUT_FEATURE_COUNT:
      return increaseCount(state, payload, _identity.default);
    case _actionTypes.INCREASE_CLASSNAME_FEATURE_COUNT:
      return increaseCount(state, payload, () => 'className');
    case _actionTypes.INCREASE_CALLBACK_FEATURE_COUNT:
      return increaseCount(state, payload, () => 'callback');
    default:
      return state;
  }
};
exports.reducer = reducer;