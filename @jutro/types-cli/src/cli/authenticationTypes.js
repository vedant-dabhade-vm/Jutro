"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SelectedMFA = exports.MFAOptions = void 0;
let MFAOptions = exports.MFAOptions = function (MFAOptions) {
  MFAOptions["NONE"] = "NONE";
  MFAOptions["CODE_ONLY"] = "CODE_ONLY";
  MFAOptions["CODE_AND_PUSH"] = "CODE_AND_PUSH";
  return MFAOptions;
}({});
let SelectedMFA = exports.SelectedMFA = function (SelectedMFA) {
  SelectedMFA["CODE"] = "code";
  SelectedMFA["PUSH"] = "push";
  return SelectedMFA;
}({});