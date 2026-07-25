module.exports = {
  preset: 'react-native',
  moduleNameMapper: {
    '^@atoms(.*)$': '<rootDir>/src/atoms$1',
    '^@molecules(.*)$': '<rootDir>/src/molecules$1',
    '^@organisms(.*)$': '<rootDir>/src/organisms$1',
    '^@templates(.*)$': '<rootDir>/src/templates$1',
    '^@screens(.*)$': '<rootDir>/src/screens$1',
    '^@navigation(.*)$': '<rootDir>/src/navigation$1',
    '^@store(.*)$': '<rootDir>/src/store$1',
    '^@services(.*)$': '<rootDir>/src/services$1',
    '^@hooks(.*)$': '<rootDir>/src/hooks$1',
    '^@theme(.*)$': '<rootDir>/src/theme$1',
    '^@utils(.*)$': '<rootDir>/src/utils$1',
    '^@models(.*)$': '<rootDir>/src/types$1',
    '^@constants(.*)$': '<rootDir>/src/constants$1',
    '^@storage(.*)$': '<rootDir>/src/storage$1',
    '^@app(.*)$': '<rootDir>/src/app$1',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation|react-native-reanimated|react-native-gesture-handler|react-native-screens|react-native-safe-area-context|react-native-paper|react-native-vector-icons|react-native-mmkv|react-native-responsive-screen|@react-native-community)/)',
  ],
};
