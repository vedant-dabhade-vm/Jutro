"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createOnAuthHandler = void 0;
const createOnAuthHandler = getAccessToken => async () => {
  const accessToken = await getAccessToken();
  return {
    headers: {
      Authorization: "Bearer ".concat(accessToken)
    }
  };
};
exports.createOnAuthHandler = createOnAuthHandler;