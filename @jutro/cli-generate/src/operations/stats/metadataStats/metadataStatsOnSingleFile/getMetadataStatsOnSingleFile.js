"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getMetadataStatsOnSingleFile = void 0;
var _immer = require("immer");
var _isEmpty = _interopRequireDefault(require("lodash/isEmpty"));
var _metrics = require("./metrics");
var _reducer = require("./reducer");
function traverse(metadataReport, metadataFromFile) {
  if (typeof metadataFromFile === 'object' && !(0, _isEmpty.default)(metadataFromFile)) {
    for (const prop in metadataFromFile) {
      if (typeof metadataFromFile[prop] === 'object' && metadataFromFile[prop]) {
        (0, _metrics.metrics)().forEach(_ref => {
          let filterKey = _ref.filterKey,
            filterValue = _ref.filterValue,
            actions = _ref.actions,
            section = _ref.section;
          const metadataSection = metadataReport[section] || {};
          if (typeof filterKey === 'function' && filterKey(prop)) {
            actions.forEach(action => {
              metadataReport[section] = (0, _reducer.reducer)(metadataSection, action(prop));
            });
          }
          if (typeof filterValue === 'function' && filterValue(metadataFromFile[prop])) {
            actions.forEach(action => {
              metadataReport[section] = (0, _reducer.reducer)(metadataSection, action(metadataFromFile[prop]));
            });
          }
        });
        traverse(metadataReport, metadataFromFile[prop]);
      }
    }
  }
  return metadataReport;
}
const getMetadataStatsOnSingleFile = (initialState, metadata) => (0, _immer.produce)(initialState, draftState => traverse(draftState, metadata));
exports.getMetadataStatsOnSingleFile = getMetadataStatsOnSingleFile;