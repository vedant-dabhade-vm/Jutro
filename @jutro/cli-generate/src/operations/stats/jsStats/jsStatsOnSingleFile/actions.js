"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.increaseExternalLibApiCount = exports.increaseComponentCount = exports.increaseApiCount = void 0;
var _actionTypes = require("./actionTypes");
const increaseComponentCount = value => ({
  type: _actionTypes.INCREASE_COMPONENT_COUNT,
  payload: value
});
exports.increaseComponentCount = increaseComponentCount;
const increaseApiCount = value => ({
  type: _actionTypes.INCREASE_API_COUNT,
  payload: value
});
exports.increaseApiCount = increaseApiCount;
const increaseExternalLibApiCount = value => ({
  type: _actionTypes.INCREASE_EXTERNAL_LIB_API_COUNT,
  payload: value
});
exports.increaseExternalLibApiCount = increaseExternalLibApiCount;