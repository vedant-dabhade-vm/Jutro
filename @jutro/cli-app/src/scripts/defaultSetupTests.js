"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/createClass"));
const React = require('react');
const crypto = require('crypto');
const utils = require('util');
if (typeof window !== 'undefined') {
  global.dom = global;
  global.__PROD__ = false;
  global.__DEV__ = false;
  global.__TEST__ = true;
  global.__BUILD_PARAMS__ = false;
  global.__FULL_ENV__ = process.env;
  global.__non_webpack_require__ = require;
  Object.defineProperty(global, 'crypto', {
    value: {
      getRandomValues: array => crypto.randomBytes(array.length)
    }
  });
  Object.defineProperty(global, 'TextEncoder', {
    value: utils.TextEncoder
  });
  Object.defineProperty(global, 'TextDecoder', {
    value: utils.TextDecoder
  });
  Object.defineProperty(document, 'currentScript', {
    value: document.createElement('script')
  });
  Object.defineProperty(window, 'alert', {
    value: msg => window.console.log('Alert:', msg)
  });
  Object.defineProperty(window, 'scrollTo', {
    value: (x, y) => window.console.log('ScrollTo X:', x, ' Y:', y)
  });
  Object.defineProperty(global, 'ResizeObserver', {
    value: function () {
      function value() {
        (0, _classCallCheck2.default)(this, value);
      }
      (0, _createClass2.default)(value, [{
        key: "observe",
        value: function observe() {}
      }, {
        key: "unobserve",
        value: function unobserve() {}
      }, {
        key: "disconnect",
        value: function disconnect() {}
      }]);
      return value;
    }()
  });
  global.window.jutroRouter = {};
  const _window = window,
    getComputedStyle = _window.getComputedStyle;
  window.getComputedStyle = (elt, pseudoElt) => pseudoElt ? '' : getComputedStyle(elt);
}
if (typeof window === 'undefined') {
  React.useLayoutEffect = React.useEffect;
}