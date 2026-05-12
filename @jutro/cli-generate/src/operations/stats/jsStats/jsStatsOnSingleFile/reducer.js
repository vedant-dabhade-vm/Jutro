"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.reducer = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _immer = require("immer");
var _get = _interopRequireDefault(require("lodash/get"));
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _isObject = _interopRequireDefault(require("lodash/isObject"));
var _actionTypes = require("./actionTypes");
const increaseCount = (state, payload) => {
  if (payload) {
    if ((0, _isObject.default)(payload)) {
      const currentState = (0, _immer.current)(payload);
      const oldStateProps = (0, _get.default)(state, [currentState.component, 'props'], []);
      const previousChildrenList = (0, _get.default)(state, [currentState.component, 'children'], []);
      const currentPayloadProps = (0, _immer.current)(payload).props;
      const _current = (0, _immer.current)(payload),
        children = _current.children;
      const formattedCurrentProps = currentPayloadProps && Object.keys(currentPayloadProps).length === 0 ? 'NO_PROPS_USED' : currentPayloadProps;
      const combinedStateProps = [...oldStateProps, formattedCurrentProps];
      let combinedChildren = !(0, _isEmpty.default)(children) ? [...previousChildrenList, children] : [...previousChildrenList];
      combinedChildren = combinedChildren.length > 0 ? combinedChildren : ['NO_CHILDREN'];
      return {
        ...state,
        [payload.component]: {
          props: combinedStateProps,
          children: combinedChildren
        }
      };
    }
    return {
      ...state,
      [payload]: (0, _get.default)(state, payload, 0) + 1
    };
  }
  return state;
};
const increaseExternalLibCount = (state, payload) => {
  if (payload) {
    const importParts = payload.import.split('@');
    const importName = importParts[0];
    const importVersion = importParts[1];
    return {
      ...state,
      [importName]: {
        ...state[importName],
        version: importVersion,
        _usages: (0, _get.default)(state, [importName, '_usages'], 0) + 1,
        [payload.api]: (0, _get.default)(state, [importName, payload.api], 0) + 1
      }
    };
  }
  return state;
};
const reducer = exports.reducer = (0, _immer.produce)(function (_ref) {
  let payload = _ref.payload,
    type = _ref.type;
  let state = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  switch (type) {
    case _actionTypes.INCREASE_COMPONENT_COUNT:
      return increaseCount(state, payload);
    case _actionTypes.INCREASE_API_COUNT:
      return increaseCount(state, payload);
    case _actionTypes.INCREASE_EXTERNAL_LIB_API_COUNT:
      {
        return (0, _isObject.default)(payload) && increaseExternalLibCount(state, payload);
      }
    default:
      return state;
  }
});