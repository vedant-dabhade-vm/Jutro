export function isGetResponse(value) {
  return typeof value === 'object' && value !== null && !('count' in value);
}
export function isPatchResponse(value) {
  return typeof value === 'object' && value !== null && !('count' in value);
}
export function isGetListResponse(value) {
  return typeof value === 'object' && value !== null && 'count' in value;
}
export function isPostResponse(value) {
  return typeof value === 'object' && value !== null && !('count' in value);
}
export function isPostListResponse(value) {
  return typeof value === 'object' && value !== null && 'count' in value;
}
export function isPutResponse(value) {
  return typeof value === 'object' && value !== null && !('count' in value);
}
export function isPutListResponse(value) {
  return typeof value === 'object' && value !== null && 'count' in value;
}
export function isBulkResponses(value) {
  return typeof value === 'object' && value !== null && ('responses' in value || 'selections' in value);
}