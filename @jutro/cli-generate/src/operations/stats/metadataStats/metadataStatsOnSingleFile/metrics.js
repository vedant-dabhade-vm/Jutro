"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.metrics = void 0;
var _fsExtra = require("fs-extra");
var _path = require("path");
var _actions = require("./actions");
var _filters = require("./filters");
var _sections = require("./sections");
const metrics = () => {
  const componentsMapJSON = (0, _fsExtra.readJsonSync)((0, _path.join)(require.resolve('@jutro/uiconfig'), '../render/componentMap.json5'));
  return [{
    section: _sections.JUTRO_DATATYPES_USED,
    filterValue: (0, _filters.datatypeFilter)(componentsMapJSON),
    actions: [_actions.increaseDatatypeCount]
  }, {
    section: _sections.JUTRO_COMPONENT_USED,
    filterValue: (0, _filters.componentFilter)(componentsMapJSON),
    actions: [_actions.increaseComponentCount]
  }, {
    section: _sections.CUSTOM_COMPONENTS_USED,
    filterValue: (0, _filters.customComponentFilter)(componentsMapJSON),
    actions: [_actions.increaseComponentCount]
  }, {
    section: _sections.METADATA_TYPES_USED,
    filterValue: _filters.metadataTypeFilter,
    actions: [_actions.increaseMetadataTypeCount]
  }, {
    section: _sections.METADATA_FEATURES_USED,
    filterKey: _filters.metadataContentFeatureFilter,
    actions: [_actions.increaseContentFeatureCount]
  }, {
    section: _sections.METADATA_FEATURES_USED,
    filterKey: _filters.metadataContentLayoutFeatureFilter,
    actions: [_actions.increaseContentLayoutFeatureCount]
  }, {
    section: _sections.METADATA_FEATURES_USED,
    filterValue: _filters.classNameFilter,
    actions: [_actions.increaseClassNameFeatureCount]
  }, {
    section: _sections.METADATA_FEATURES_USED,
    filterValue: _filters.callbackFilter,
    actions: [_actions.increaseCallbackFeatureCount]
  }];
};
exports.metrics = metrics;