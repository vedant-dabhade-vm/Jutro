"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.xgwRequireValidationTemplate = exports.xgwForbiddenValidation = exports.xgwMinimumValidation = exports.xgwMaximumValidation = void 0;
const ajv_1 = require("ajv");
exports.xgwMaximumValidation = {
    keyword: 'x-gw-maximum',
    type: 'string',
    code(cxt) {
        const { schema, parentSchema, data } = cxt;
        cxt.setParams({ maximum: schema });
        if (parentSchema.format === 'gw-bigdecimal') {
            cxt.fail((0, ajv_1._) `(!isNaN(Number(${data})) && (Number(${data}) > Number(${schema}))) || isNaN(Number(${data}))`);
        }
        else if (parentSchema.format === 'date-time') {
            cxt.fail((0, ajv_1._) `isNaN(Date.parse(${data})) || Date.parse(${data}) > Date.parse(${schema})`);
        }
    },
    metaSchema: {
        type: 'string',
    },
    error: {
        message: ({ params: { maximum } }) => `must be <= '${maximum}'`,
        params: ({ params: { maximum } }) => (0, ajv_1._) `{ comparison: '<=', limit: ${maximum}}`,
    },
};
exports.xgwMinimumValidation = {
    keyword: 'x-gw-minimum',
    type: 'string',
    code(cxt) {
        const { schema, parentSchema, data } = cxt;
        cxt.setParams({ minimum: schema });
        if (parentSchema.format === 'gw-bigdecimal') {
            cxt.fail((0, ajv_1._) `!isNaN(Number(${data})) && (Number(${data}) < Number(${schema})) || isNaN(Number(${data}))`);
        }
        else if (parentSchema.format === 'date-time') {
            cxt.fail((0, ajv_1._) `isNaN(Date.parse(${data})) || Date.parse(${data}) < Date.parse(${schema})`);
        }
    },
    metaSchema: {
        type: 'string',
    },
    error: {
        message: ({ params: { minimum } }) => `must be >= '${minimum}'`,
        params: ({ params: { minimum } }) => (0, ajv_1._) `{ comparison: '>=', limit: ${minimum}}`,
    },
};
function isTypeListOption(forbiddenOption) {
    return forbiddenOption.code !== undefined;
}
// https://github.com/ajv-validator/ajv/blob/master/docs/keywords.md
exports.xgwForbiddenValidation = {
    keyword: 'x-gw-forbidden',
    type: 'object',
    code(cxt) {
        const { data, schema } = cxt;
        schema.forEach(forbiddenProperty => {
            if (isTypeListOption(forbiddenProperty)) {
                cxt.setParams({ forbidden: forbiddenProperty.code });
                cxt.fail((0, ajv_1._) `${data}.code === ${forbiddenProperty.code}`);
            }
            else {
                cxt.setParams({ forbidden: forbiddenProperty });
                cxt.fail((0, ajv_1._) `${data}.hasOwnProperty(${forbiddenProperty})`);
            }
        });
    },
    metaSchema: {
        type: 'array',
        items: { type: 'string' },
    },
    error: {
        message: ({ params: { forbidden } }) => `must NOT have forbidden property '${forbidden}'`,
        params: ({ params: { forbidden } }) => (0, ajv_1._) `{ forbiddenProperty: ${forbidden}}`,
    },
};
const xgwRequireValidationTemplate = (keyword) => ({
    keyword,
    type: 'object',
    code(cxt) {
        const { data, schema } = cxt;
        schema.forEach(requiredProperty => {
            cxt.setParams({ required: requiredProperty });
            cxt.fail((0, ajv_1._) `void 0 === ${data}[${requiredProperty}]`);
        });
    },
    metaSchema: {
        type: 'array',
        items: { type: 'string' },
    },
    error: {
        message: ({ params: { required } }) => `must have required property '${required}'`,
        params: ({ params: { required } }) => (0, ajv_1._) `{ missingProperty: ${required}}`,
    },
});
exports.xgwRequireValidationTemplate = xgwRequireValidationTemplate;
