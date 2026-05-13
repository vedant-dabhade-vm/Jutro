"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createFilter = createFilter;
const makeFilter = property => function (metadata) {
  let propertyToFilter = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  if (!metadata[property]) {
    return false;
  }
  return metadata[property].toLowerCase() === propertyToFilter.toLowerCase();
};
function createFilter(_ref, additionalFilterFn) {
  let type = _ref.type,
    component = _ref.component,
    datatype = _ref.datatype;
  return metadata => {
    const metadataTypeChecker = metadata.type && metadata.type === type;
    const componentChecker = makeFilter('component')(metadata, component);
    const dataTypeChecker = makeFilter('datatype')(metadata, datatype);
    const isFloorPlan = type === 'floorplan';
    const additionalFilterCheck = additionalFilterFn ? additionalFilterFn(metadata) : true;
    return !!metadataTypeChecker && (!!componentChecker || !!dataTypeChecker || !!isFloorPlan) && !!additionalFilterCheck;
  };
}