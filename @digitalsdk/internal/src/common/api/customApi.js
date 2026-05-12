"use strict";

var _interopRequireDefault = require("@babel/runtime-corejs3/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/createClass"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime-corejs3/helpers/defineProperty"));
var _crud = require("../crud");
let CustomApi = exports.default = function () {
  function CustomApi(restService, baseUrl) {
    (0, _classCallCheck2.default)(this, CustomApi);
    (0, _defineProperty2.default)(this, "baseUrl", void 0);
    (0, _defineProperty2.default)(this, "restService", void 0);
    if (baseUrl) {
      const sanitisedBaseUrl = baseUrl.endsWith('/') ? baseUrl : "".concat(baseUrl, "/");
      this.baseUrl = sanitisedBaseUrl;
    } else {
      this.baseUrl = '';
    }
    this.restService = restService;
  }
  (0, _createClass2.default)(CustomApi, [{
    key: "sanitiseEndpoint",
    value: function sanitiseEndpoint(endpoint) {
      return endpoint.startsWith('/') ? endpoint.substring(1) : endpoint;
    }
  }, {
    key: "getRequest",
    value: function getRequest(endpoint, opts) {
      const sanitisedEndpoint = this.sanitiseEndpoint(endpoint);
      const getUrl = "".concat(this.baseUrl).concat(sanitisedEndpoint);
      return (0, _crud.apiGet)(this.restService, getUrl, opts);
    }
  }, {
    key: "postRequest",
    value: function postRequest(endpoint, body, opts) {
      const sanitisedEndpoint = this.sanitiseEndpoint(endpoint);
      const postUrl = "".concat(this.baseUrl).concat(sanitisedEndpoint);
      return (0, _crud.apiPost)(this.restService, postUrl, body, opts);
    }
  }, {
    key: "patchRequest",
    value: function patchRequest(endpoint, body, opts) {
      const sanitisedEndpoint = this.sanitiseEndpoint(endpoint);
      const patchUrl = "".concat(this.baseUrl).concat(sanitisedEndpoint);
      return (0, _crud.apiPatch)(this.restService, patchUrl, body, opts);
    }
  }, {
    key: "deleteRequest",
    value: function deleteRequest(endpoint, opts) {
      const sanitisedEndpoint = this.sanitiseEndpoint(endpoint);
      const deleteUrl = "".concat(this.baseUrl).concat(sanitisedEndpoint);
      return (0, _crud.apiDelete)(this.restService, deleteUrl, opts);
    }
  }]);
  return CustomApi;
}();