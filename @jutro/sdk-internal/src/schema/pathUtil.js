"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.convertUrlToLodashPath = void 0;
require("core-js/modules/es.string.replace.js");
var _toPath = _interopRequireDefault(require("lodash/toPath"));
const convertUrlToLodashPath = function (url) {
  let pathToData = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  const urlComponents = url.replace('/jobs/{jobId}/', '').split('/').filter(comp => comp !== '');
  if (urlComponents.length > 0) {
    const lodashPathToData = (0, _toPath.default)(pathToData);
    const newPath = urlComponents.reduce((accumulator, urlComponent, index) => {
      if (index === urlComponents.length - 1) {
        const dataAccessor = isField(url) ? "data.".concat(urlComponent) : urlComponent;
        return accumulator === '' ? dataAccessor : "".concat(accumulator, ".").concat(dataAccessor);
      }
      if (urlComponent.endsWith('}')) {
        const pathElement = lodashPathToData[index];
        const parsed = Number(pathElement);
        if (Number.isNaN(parsed)) {
          throw new Error("could not generate path for url: ".concat(url, ". Expected to find number at ").concat(accumulator));
        }
        const isSameElementType = lodashPathToData[index - 1] === urlComponents[index - 1];
        if (!isSameElementType) {
          throw new Error("could not generate path for url: ".concat(url, ". Expected to find ").concat(accumulator, " but received ").concat(pathToData));
        }
        return "".concat(accumulator, "[").concat(pathElement, "]");
      }
      return accumulator === '' ? urlComponent : "".concat(accumulator, ".").concat(urlComponent);
    }, '');
    return newPath;
  }
  return undefined;
};
exports.convertUrlToLodashPath = convertUrlToLodashPath;
const isField = url => !url.includes('/coverages/');