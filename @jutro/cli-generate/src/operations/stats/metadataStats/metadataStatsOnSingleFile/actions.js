"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.increaseMetadataTypeCount = exports.increaseDatatypeCount = exports.increaseContentLayoutFeatureCount = exports.increaseContentFeatureCount = exports.increaseComponentCount = exports.increaseClassNameFeatureCount = exports.increaseCallbackFeatureCount = void 0;
var _actionTypes = require("./actionTypes");
const increaseClassNameFeatureCount = value => ({
  type: _actionTypes.INCREASE_CLASSNAME_FEATURE_COUNT,
  payload: value
});
exports.increaseClassNameFeatureCount = increaseClassNameFeatureCount;
const increaseComponentCount = value => ({
  type: _actionTypes.INCREASE_COMPONENT_COUNT,
  payload: value
});
exports.increaseComponentCount = increaseComponentCount;
const increaseMetadataTypeCount = value => ({
  type: _actionTypes.INCREASE_METADATA_TYPE_COUNT,
  payload: value
});
exports.increaseMetadataTypeCount = increaseMetadataTypeCount;
const increaseDatatypeCount = value => ({
  type: _actionTypes.INCREASE_DATATYPE_COUNT,
  payload: value
});
exports.increaseDatatypeCount = increaseDatatypeCount;
const increaseContentFeatureCount = value => ({
  type: _actionTypes.INCREASE_CONTENT_FEATURE_COUNT,
  payload: value
});
exports.increaseContentFeatureCount = increaseContentFeatureCount;
const increaseContentLayoutFeatureCount = value => ({
  type: _actionTypes.INCREASE_CONTENT_LAYOUT_FEATURE_COUNT,
  payload: value
});
exports.increaseContentLayoutFeatureCount = increaseContentLayoutFeatureCount;
const increaseCallbackFeatureCount = value => ({
  type: _actionTypes.INCREASE_CALLBACK_FEATURE_COUNT,
  payload: value
});
exports.increaseCallbackFeatureCount = increaseCallbackFeatureCount;