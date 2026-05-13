import _objectWithoutProperties from "@babel/runtime-corejs3/helpers/objectWithoutProperties";
import _slicedToArray from "@babel/runtime-corejs3/helpers/slicedToArray";
const _excluded = ["body"],
  _excluded2 = ["data"],
  _excluded3 = ["uri", "method", "refid"];
import _URLSearchParams from "@babel/runtime-corejs3/core-js-stable/url-search-params";
import "core-js/modules/web.dom-collections.iterator.js";
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
import isArray from "lodash/isArray";
import last from "lodash/last";
import startCase from "lodash/startCase";
function lookupAction(href, method, actionMap) {
  var _actionMap$href;
  return actionMap === null || actionMap === void 0 ? void 0 : (_actionMap$href = actionMap[href]) === null || _actionMap$href === void 0 ? void 0 : _actionMap$href[method];
}
function makeGenericHref() {
  let href = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
  const _href$slice$split = href.slice(1).split('/'),
    _href$slice$split2 = _slicedToArray(_href$slice$split, 2),
    one = _href$slice$split2[0],
    two = _href$slice$split2[1];
  const baseLength = one.length + (two === null || two === void 0 ? void 0 : two.length) + 2;
  const base = href.slice(baseLength);
  const parts = base.split('/');
  const newParts = parts.map(part => {
    if (part.includes(':')) {
      return '*';
    }
    return part;
  });
  return newParts.join('/');
}
export const unwrap = function (item, included, actionMap) {
  let createAction = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : createRegularAction;
  const attributes = item.attributes,
    checksum = item.checksum,
    related = item.related,
    links = item.links;
  let actions;
  if (links) {
    actions = createAction(links, actionMap);
  }
  let unwrappedItem = {
    ...attributes,
    ...(checksum ? {
      _checksum: checksum
    } : null),
    ...(actions ? {
      _actions: actions
    } : null)
  };
  if (related && included) {
    unwrappedItem = unwrapRelated(unwrappedItem, related, included, actionMap);
  }
  return unwrappedItem;
};
function createRegularAction(links, actionMap) {
  return Object.entries(links).reduce((list, _ref) => {
    let _ref2 = _slicedToArray(_ref, 2),
      linkName = _ref2[0],
      linkValue = _ref2[1];
    const genericHref = makeGenericHref(linkValue.href);
    if (linkName === 'self') {
      var _linkValue$methods;
      (_linkValue$methods = linkValue.methods) === null || _linkValue$methods === void 0 ? void 0 : _linkValue$methods.forEach(method => {
        if (method === 'get') {
          return;
        }
        list.push(lookupAction(genericHref, method, actionMap) || method);
      });
    } else {
      var _linkValue$methods2;
      (_linkValue$methods2 = linkValue.methods) === null || _linkValue$methods2 === void 0 ? void 0 : _linkValue$methods2.forEach(method => {
        if (method === 'get') {
          return;
        }
        const action = lookupAction(genericHref, method, actionMap);
        if (action) {
          list.push(action);
        }
      });
    }
    return list;
  }, []);
}
export function createGenericAction(links) {
  return Object.entries(links).reduce((list, _ref3) => {
    var _linkValue$methods3;
    let _ref4 = _slicedToArray(_ref3, 2),
      linkName = _ref4[0],
      linkValue = _ref4[1];
    (_linkValue$methods3 = linkValue.methods) === null || _linkValue$methods3 === void 0 ? void 0 : _linkValue$methods3.forEach(method => {
      let entityName;
      if (linkName === 'self') {
        var _linkValue$href;
        const hrefArray = (_linkValue$href = linkValue.href) === null || _linkValue$href === void 0 ? void 0 : _linkValue$href.split('/');
        entityName = getEntityNameFromHref(hrefArray);
        if (entityName && isSyncEndpoint(entityName)) {
          return;
        }
      } else {
        entityName = linkName;
      }
      if (isSyncEndpoint(linkName)) {
        return;
      }
      if (entityName) {
        switch (method) {
          case 'post':
            list.push("create".concat(startCase(entityName).split(' ').join('')));
            break;
          case 'patch':
            list.push("patch".concat(startCase(entityName).split(' ').join('')));
            break;
          case 'delete':
            list.push("delete".concat(startCase(entityName).split(' ').join('')));
            break;
          default:
            break;
        }
      }
    });
    return list;
  }, []);
}
export function getEntityNameFromHref(href) {
  const lastSegment = last(href);
  if (lastSegment && href && href.length >= 1) {
    if (!Number.parseInt(lastSegment, 10)) {
      return href[href.length - 1];
    }
    return getEntityNameFromHref(href.slice(0, -1));
  }
  return undefined;
}
function isSyncEndpoint(name) {
  return name.startsWith('sync');
}
export function unwrapRelated(unwrappedItem, related, included, actionMap) {
  unwrappedItem._related = {};
  const unwrappedIncluded = {};
  if (included) {
    const includedKeys = Object.keys(included);
    includedKeys.forEach(key => {
      unwrappedIncluded[key] = included[key].map(includedItem => {
        const filteredIncluded = {
          ...included
        };
        const deletedProp = filteredIncluded[key],
          rest = _objectWithoutProperties(filteredIncluded, [key].map(_toPropertyKey));
        return unwrap(includedItem, rest, actionMap);
      });
    });
  }
  Object.entries(related).forEach(_ref5 => {
    let _ref6 = _slicedToArray(_ref5, 2),
      relatedKey = _ref6[0],
      relatedValue = _ref6[1];
    if (relatedValue && relatedValue.data) {
      relatedValue.data.forEach(relatedItem => {
        const relatedId = relatedItem.id,
          relatedType = relatedItem.type;
        if (relatedType) {
          const unwrappedReference = unwrappedIncluded[relatedType].find(includedEntity => includedEntity.id === relatedId);
          if (unwrappedReference && unwrappedItem._related) {
            const otherRelated = unwrappedItem._related[relatedKey] ? unwrappedItem._related[relatedKey] : [];
            unwrappedItem._related[relatedKey] = unwrappedItem[relatedKey] && !Array.isArray(unwrappedItem[relatedKey]) ? unwrappedItem._related[relatedKey] = {
              ...unwrappedReference
            } : unwrappedItem._related[relatedKey] = [...otherRelated, unwrappedReference];
          }
        }
      });
    }
  });
  return unwrappedItem;
}
export function getSearchFromOpts(opts) {
  if (!opts) {
    return '';
  }
  const searchParams = new _URLSearchParams();
  Object.entries(opts).forEach(_ref7 => {
    let _ref8 = _slicedToArray(_ref7, 2),
      key = _ref8[0],
      value = _ref8[1];
    if (Array.isArray(value)) {
      value.forEach(arrayValue => {
        searchParams.append(key, arrayValue);
      });
    } else {
      searchParams.append(key, value);
    }
  });
  if (searchParams.get('pageSize')) {
    searchParams.set('includeTotal', 'true');
  }
  const queryString = searchParams.toString();
  return queryString.length ? "?".concat(queryString) : queryString;
}
export const unwrapWithinArray = (wrappedElements, unwrapper) => wrappedElements.map(item => {
  const body = item.body,
    restOfItem = _objectWithoutProperties(item, _excluded);
  if (body !== null && body !== void 0 && body.data && !isArray(body.data)) {
    return {
      ...{
        body: unwrap(body.data)
      },
      ...restOfItem
    };
  }
  if (body !== null && body !== void 0 && body.data && isArray(body.data)) {
    const data = body.data,
      nestedItem = _objectWithoutProperties(body, _excluded2);
    delete nestedItem.links;
    const unwrappedArrayBody = unwrapCompositeArray(data, unwrapper);
    return {
      body: {
        data: unwrappedArrayBody,
        ...nestedItem
      },
      ...restOfItem
    };
  }
  return {
    ...restOfItem
  };
});
const unwrapCompositeArray = (collectionToUnwrap, unwrapper) => collectionToUnwrap.map(item => unwrapper(item));
export const wrapInclusions = inclusions => {
  const wrappedInclusion = {};
  for (const _ref9 of Object.entries(inclusions)) {
    var _ref10 = _slicedToArray(_ref9, 2);
    const key = _ref10[0];
    const value = _ref10[1];
    wrappedInclusion[key] = [];
    value.forEach(inclusion => {
      const uri = inclusion.uri,
        method = inclusion.method,
        refid = inclusion.refid,
        rest = _objectWithoutProperties(inclusion, _excluded3);
      wrappedInclusion[key].push({
        uri,
        method,
        refid,
        attributes: rest
      });
    });
  }
  return wrappedInclusion;
};