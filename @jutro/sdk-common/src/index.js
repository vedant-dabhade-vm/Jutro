import { CustomApi } from './api';
export { CustomApi } from './api';
export { apiDelete, apiGet, apiGetArray, apiGetList, apiPatch, apiPatchDocument, apiPost, apiPostArray, apiPostBulk, apiPostCreate, apiPostCreateDocument, apiPostList } from './crud';
export { createGenericAction, unwrap, wrapInclusions } from './utils';
export const initCustomSdk = restService => {
  const customSdk = new CustomApi(restService);
  return {
    customSdk
  };
};