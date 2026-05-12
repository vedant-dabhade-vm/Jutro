const { createPlugin, utils } = require('stylelint');

const ruleName = 'sh-waqar/declaration-use-variable';

const messages = utils.ruleMessages(ruleName, {
    expected: function expected(property) {
        return `Expected variable for "${property}".`;
    },
    expectedPresent: function expectedPresent(property, variable) {
        return `Expected variable ${variable} for "${property}".`;
    },
});

// Store the variables in object
const variables = {};

/**
 * Returns boolean whether a string should be parsed as regex or not
 *
 * @param  {string} string
 * @returns {boolean}
 */
function isStringRegex(string) {
    return string[0] === '/' && string[string.length - 1] === '/';
}

/**
 * Returns RegExp object for string like "/reg/"
 *
 * @param  {string} string
 * @returns {RegExp}
 */
function toRegex(string) {
    return new RegExp(string.slice(1, -1));
}

/**
 * Compares the declaration with regex pattern
 * to verify the usage of variable
 *
 * @param {string} val
 * @param {Array} exceptions
 * @returns {boolean}
 */
function checkValue(val, exceptions = []) {
    // Regex for checking
    // scss variable starting with '$'
    // map-get function in scss
    // less variable starting with '@'
    // custom properties starting with '--' or 'var'
    const regEx = /^(\$)|(map-get)|(@)|(--)|(var)/g;

    for (const exception of exceptions) {
        if (isStringRegex(exception)) {
            if (toRegex(exception).test(val)) {
                return true;
            }
        } else if (exception === val) {
            return true;
        }
    }

    return regEx.test(val);
}

/**
 * Checks the value and if its present in variables object
 * returns the respective variable
 *
 * @param {string} val
 * @returns {string|boolean}
 */
function checkPresentVariable(val) {
    return variables[val] ? variables[val] : false;
}

/**
 * Checks the defined property in (css|scss|less) with the
 * test string or regex defined in stylelint config
 *
 * @param {string} prop
 * @param {string} value
 * @param {string|RegExp} comparison
 * @returns {boolean}
 */
function testAgainstString(prop, value, comparison) {
    // if prop is a variable do not run check
    // and add it in the variables object for later check
    // and return, since it would be a variable declaration
    // not a style property declaration
    if (checkValue(prop)) {
        variables[value] = prop;

        return undefined;
    }

    if (isStringRegex(comparison)) {
        return new RegExp(comparison.slice(1, -1)).test(prop);
    }

    return prop === comparison;
}

/**
 * Checks the test expression with css declaration
 *
 * @param {string} prop
 * @param {string} value
 * @param {(string|RegExp)[]} targets
 * @returns {boolean}
 */
function checkProp(prop, value, targets) {
    for (const target of targets) {
        if (testAgainstString(prop, value, target)) {
            return true;
        }
    }

    return false;
}

/**
 * Checks the test expression with css declaration
 *
 * @param  {string|Array} options
 * @returns {object}
 */
function parseOptions(options) {
    const parsed = { targets: [], ignoreValues: ['/color\\(/'] };

    if (Array.isArray(options)) {
        const last = options[options.length - 1];

        if (typeof last === 'object') {
            parsed.targets = options.slice(0, options.length - 1);

            if (last.ignoreValues) {
                parsed.ignoreValues = parsed.ignoreValues.concat(
                    last.ignoreValues
                );
            }
        } else {
            parsed.targets = options;
        }
    } else {
        parsed.targets = [options];
    }

    return parsed;
}

const plugin = createPlugin(ruleName, config => {
    const options = parseOptions(config || []);

    return (root, result) => {
        const validOptions = utils.validateOptions({
            ruleName,
            result,
            actual: options,
        });

        if (!validOptions) {
            return;
        }

        root.walkDecls(statement => {
            if (
                checkProp(statement.prop, statement.value, options.targets) &&
                checkPresentVariable(statement.value) &&
                !checkValue(statement.value, options.ignoreValues)
            ) {
                utils.report({
                    ruleName,
                    result,
                    node: statement,
                    message: messages.expectedPresent(
                        statement.prop,
                        checkPresentVariable(statement.value)
                    ),
                });
            } else if (
                checkProp(statement.prop, statement.value, options.targets) &&
                !checkValue(statement.value, options.ignoreValues)
            ) {
                utils.report({
                    ruleName,
                    result,
                    node: statement,
                    message: messages.expected(statement.prop),
                });
            }
        });
    };
});

plugin.ruleName = ruleName;
plugin.messages = messages;

module.exports = plugin;
