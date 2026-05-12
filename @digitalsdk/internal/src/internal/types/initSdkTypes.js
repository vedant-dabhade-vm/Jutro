"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AuthType = void 0;
let AuthType = exports.AuthType = function (AuthType) {
  AuthType[AuthType["Anonymous"] = 0] = "Anonymous";
  AuthType[AuthType["Basic"] = 1] = "Basic";
  AuthType[AuthType["JWT"] = 2] = "JWT";
  AuthType[AuthType["Unauthenticated"] = 3] = "Unauthenticated";
  return AuthType;
}({});