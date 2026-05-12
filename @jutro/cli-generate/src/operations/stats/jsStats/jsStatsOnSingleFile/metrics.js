"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getMetrics = void 0;
var _actions = require("./actions");
var _filters = require("./filters");
var _sections = require("./sections");
const getMetrics = (ast, projectPath) => {
  const _setUpFilters = (0, _filters.setUpFilters)(ast, projectPath),
    jutroJSXFilter = _setUpFilters.jutroJSXFilter,
    jutroAPIFilter = _setUpFilters.jutroAPIFilter,
    jutroPlatformAPIFilter = _setUpFilters.jutroPlatformAPIFilter,
    jutroPlatformJSXFilter = _setUpFilters.jutroPlatformJSXFilter,
    externalLibAPIFilter = _setUpFilters.externalLibAPIFilter,
    externalLibJSXFilter = _setUpFilters.externalLibJSXFilter;
  return [{
    section: _sections.JUTRO_COMPONENT_USED,
    filterValue: jutroJSXFilter,
    actions: [_actions.increaseComponentCount]
  }, {
    section: _sections.JUTRO_API_USED,
    filterValue: jutroAPIFilter,
    actions: [_actions.increaseApiCount]
  }, {
    section: _sections.JUTRO_PLATFORM_COMPONENT_USED,
    filterValue: jutroPlatformJSXFilter,
    actions: [_actions.increaseComponentCount]
  }, {
    section: _sections.JUTRO_PLATFORM_API_USED,
    filterValue: jutroPlatformAPIFilter,
    actions: [_actions.increaseApiCount]
  }, {
    section: _sections.EXTERNAL_API_USED,
    filterValue: externalLibAPIFilter,
    actions: [_actions.increaseExternalLibApiCount]
  }, {
    section: _sections.EXTERNAL_COMPONENT_USED,
    filterValue: externalLibJSXFilter,
    actions: [_actions.increaseComponentCount]
  }];
};
exports.getMetrics = getMetrics;