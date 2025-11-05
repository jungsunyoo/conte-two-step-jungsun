module.exports = {
    plugins: ['html'],
    extends: 'airbnb-base',
    env: {
        browser: true,
        es2021: true,
    },
    parserOptions: {
        ecmaVersion: 2021,
    },
    rules: {
        indent: ['error', 4],
        'max-len': ['error', 160],
        camelcase: 'off',
        'no-param-reassign': 'off',
    },
    globals: {
        jsPsych: true,
        low_quality: true,
    },
};
