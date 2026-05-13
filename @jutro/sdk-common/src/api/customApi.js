import _classCallCheck from "@babel/runtime-corejs3/helpers/classCallCheck";
import _createClass from "@babel/runtime-corejs3/helpers/createClass";
import _defineProperty from "@babel/runtime-corejs3/helpers/defineProperty";
import { apiDelete, apiGet, apiPatch, apiPost } from '../crud';
let CustomApi = function () {
  function CustomApi(restService, baseUrl) {
    _classCallCheck(this, CustomApi);
    _defineProperty(this, "baseUrl", void 0);
    _defineProperty(this, "restService", void 0);
    if (baseUrl) {
      const sanitisedBaseUrl = baseUrl.endsWith('/') ? baseUrl : "".concat(baseUrl, "/");
      this.baseUrl = sanitisedBaseUrl;
    } else {
      this.baseUrl = '';
    }
    this.restService = restService;
  }
  _createClass(CustomApi, [{
    key: "sanitiseEndpoint",
    value: function sanitiseEndpoint(endpoint) {
      return endpoint.startsWith('/') ? endpoint.substring(1) : endpoint;
    }
  }, {
    key: "getRequest",
    value: function getRequest(endpoint, opts) {
      const sanitisedEndpoint = this.sanitiseEndpoint(endpoint);
      const getUrl = "".concat(this.baseUrl).concat(sanitisedEndpoint);
      return apiGet(this.restService, getUrl, opts);
    }
  }, {
    key: "postRequest",
    value: function postRequest(endpoint, body, opts) {
      const sanitisedEndpoint = this.sanitiseEndpoint(endpoint);
      const postUrl = "".concat(this.baseUrl).concat(sanitisedEndpoint);
      return apiPost(this.restService, postUrl, body, opts);
    }
  }, {
    key: "patchRequest",
    value: function patchRequest(endpoint, body, opts) {
      const sanitisedEndpoint = this.sanitiseEndpoint(endpoint);
      const patchUrl = "".concat(this.baseUrl).concat(sanitisedEndpoint);
      return apiPatch(this.restService, patchUrl, body, opts);
    }
  }, {
    key: "deleteRequest",
    value: function deleteRequest(endpoint, opts) {
      const sanitisedEndpoint = this.sanitiseEndpoint(endpoint);
      const deleteUrl = "".concat(this.baseUrl).concat(sanitisedEndpoint);
      return apiDelete(this.restService, deleteUrl, opts);
    }
  }]);
  return CustomApi;
}();
export { CustomApi as default };