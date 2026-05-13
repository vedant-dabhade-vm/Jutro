module.exports = {
    extends: ['stylelint-config-standard-scss'],
    plugins: ['./stylelint-declaration-use-variable'],
    rules: {
        'selector-pseudo-class-no-unknown': [
            true,
            {
                ignorePseudoClasses: ['global'],
            },
        ],
        'property-no-unknown': [
            true,
            {
                ignoreProperties: ['composes'],
            },
        ],
        'sh-waqar/declaration-use-variable': [
            [
                '/color/',
                'font-size',
                {
                    ignoreValues: ['transparent', 'inherit', 'currentcolor'],
                },
            ],
        ],
        'alpha-value-notation': 'number',
        'color-function-notation': 'legacy',
        'media-feature-range-notation': 'prefix',
        'custom-property-pattern': null,
        'keyframes-name-pattern': null,
        'media-feature-name-no-vendor-prefix': null,
        'no-descending-specificity': null,
        'scss/at-mixin-pattern': null,
        'scss/dollar-variable-pattern': null,
        'scss/no-global-function-names': null,
        'scss/operator-no-newline-after': null,
        'selector-class-pattern': null,
    },
};
