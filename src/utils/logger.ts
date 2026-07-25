const isDev = typeof __DEV__ !== 'undefined' ? __DEV__ : false;

type LogArgs = unknown[];

export const logger = {
  info: (...args: LogArgs) => {
    if (isDev) {
      console.log(...args);
    }
  },
  warn: (...args: LogArgs) => {
    if (isDev) {
      console.warn(...args);
    }
  },
  error: (...args: LogArgs) => {
    // Always surface errors; crash reporters can hook here later.
    console.error(...args);
  },
};
