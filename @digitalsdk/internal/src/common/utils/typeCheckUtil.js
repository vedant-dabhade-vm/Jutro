"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isBulkResponses = isBulkResponses;
exports.isGetListResponse = isGetListResponse;
exports.isGetResponse = isGetResponse;
exports.isPatchResponse = isPatchResponse;
exports.isPostListResponse = isPostListResponse;
exports.isPostResponse = isPostResponse;
exports.isPutListResponse = isPutListResponse;
exports.isPutResponse = isPutResponse;
function isGetResponse(value) {
  return typeof value === 'object' && value !== null && !('count' in value);
}
function isPatchResponse(value) {
  return typeof value === 'object' && value !== null && !('count' in value);
}
function isGetListResponse(value) {
  return typeof value === 'object' && value !== null && 'count' in value;
}
function isPostResponse(value) {
  return typeof value === 'object' && value !== null && !('count' in value);
}
function isPostListResponse(value) {
  return typeof value === 'object' && value !== null && 'count' in value;
}
function isPutResponse(value) {
  return typeof value === 'object' && value !== null && !('count' in value);
}
function isPutListResponse(value) {
  return typeof value === 'object' && value !== null && 'count' in value;
}
function isBulkResponses(value) {
  return typeof value === 'object' && value !== null && ('responses' in value || 'selections' in value);
}