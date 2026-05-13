"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
require("core-js/modules/web.dom-collections.iterator.js");
var _createClass2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/createClass"));
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/classCallCheck"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/defineProperty"));
const decodeJWTTokenPayload = token => JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
let AnonymousTokenStorage = exports.default = (0, _createClass2.default)(function AnonymousTokenStorage() {
  (0, _classCallCheck2.default)(this, AnonymousTokenStorage);
  (0, _defineProperty2.default)(this, "tokenStorage", {});
  (0, _defineProperty2.default)(this, "setAccessToken", token => {
    this.tokenStorage.accessToken = token;
  });
  (0, _defineProperty2.default)(this, "getAccessToken", () => this.tokenStorage.accessToken);
  (0, _defineProperty2.default)(this, "clear", () => {
    for (const propName of Object.getOwnPropertyNames(this.tokenStorage)) {
      delete this.tokenStorage[propName];
    }
  });
  (0, _defineProperty2.default)(this, "getAccessTokenExpiry", () => {
    if (this.tokenStorage.accessToken) {
      const _decodeJWTTokenPayloa = decodeJWTTokenPayload(this.tokenStorage.accessToken),
        exp = _decodeJWTTokenPayloa.exp;
      return exp;
    }
    return '0';
  });
});