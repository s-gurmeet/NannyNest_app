module.exports = {
  root: true,
  extends: '@react-native',
  rules: {
    // React Navigation screenOptions callbacks legitimately return elements.
    'react/no-unstable-nested-components': ['warn', {allowAsProps: true}],
    '@typescript-eslint/no-unused-vars': [
      'error',
      {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
      },
    ],
  },
};
