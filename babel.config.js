const isProd =
  process.env.BABEL_ENV === 'production' ||
  process.env.NODE_ENV === 'production';

const plugins = [
  [
    'module-resolver',
    {
      root: ['./'],
      extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
      alias: {
        '@atoms': './src/atoms',
        '@molecules': './src/molecules',
        '@organisms': './src/organisms',
        '@templates': './src/templates',
        '@screens': './src/screens',
        '@navigation': './src/navigation',
        '@store': './src/store',
        '@services': './src/services',
        '@hooks': './src/hooks',
        '@theme': './src/theme',
        '@utils': './src/utils',
        '@models': './src/types',
        '@constants': './src/constants',
        '@storage': './src/storage/index',
        '@storage/*': './src/storage/*',
        '@app': './src/app',
        '@app/*': './src/app/*',
      },
    },
  ],
];

if (isProd) {
  plugins.push(['transform-remove-console', {exclude: ['error', 'warn']}]);
}

// Must remain last.
plugins.push('react-native-reanimated/plugin');

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins,
};
