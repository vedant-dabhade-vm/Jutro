"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createAnonymousTokenResponseHandler = void 0;
const createAnonymousTokenResponseHandler = anonymousTokenStorage => response => {
  const tokenValue = response.headers['gw-access-token'];
  if (tokenValue) {
    anonymousTokenStorage.setAccessToken(tokenValue);
  }
  return response;
};
exports.createAnonymousTokenResponseHandler = createAnonymousTokenResponseHandler;