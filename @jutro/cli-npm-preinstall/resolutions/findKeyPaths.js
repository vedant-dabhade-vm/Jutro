"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.findKeyPaths = void 0;
var _slicedToArray2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/slicedToArray"));
require("core-js/modules/web.dom-collections.iterator.js");
const findKeyPaths = (source, searchKey) => {
  const isObject = value => value && typeof value === 'object';
  const stack = [{
    path: [],
    object: source
  }];
  const visited = new WeakSet();
  const depsPaths = [];
  const pkgsPaths = [];
  while (stack.length > 0) {
    const _ref = stack.shift(),
      object = _ref.object,
      path = _ref.path;
    if (!isObject(object) || visited.has(object)) {
      continue;
    }
    visited.add(object);
    Object.entries(object).forEach(_ref2 => {
      let _ref3 = (0, _slicedToArray2.default)(_ref2, 2),
        currentKey = _ref3[0],
        value = _ref3[1];
      if (currentKey === searchKey && !path.includes('bin')) {
        depsPaths.push([...path, currentKey]);
      }
      if (currentKey.endsWith("node_modules/".concat(searchKey))) {
        pkgsPaths.push([...path, currentKey]);
      }
      stack.push({
        path: [...path, currentKey],
        object: value
      });
    });
  }
  return {
    depsPaths,
    pkgsPaths
  };
};
exports.findKeyPaths = findKeyPaths;