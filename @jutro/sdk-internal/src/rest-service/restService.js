"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createRestService = void 0;
var _transportHeadless = require("@jutro/transport-headless");
const createRestService = initSdkParamObject => {
  const sdkConfig = {
    enableStickySession: true,
    ...initSdkParamObject
  };
  const restService = new _transportHeadless.AxiosRestService(sdkConfig.auth, [sdkConfig.backendUrl], sdkConfig.enableStickySession);
  return restService;
};
exports.createRestService = createRestService;