type Primitive = string | number | boolean;

class MemoryStorage {
  private data = new Map<string, Primitive>();

  set(key: string, value: Primitive) {
    this.data.set(key, value);
  }

  getString(key: string): string | undefined {
    const value = this.data.get(key);
    return typeof value === 'string' ? value : undefined;
  }

  getBoolean(key: string): boolean | undefined {
    const value = this.data.get(key);
    return typeof value === 'boolean' ? value : undefined;
  }

  getNumber(key: string): number | undefined {
    const value = this.data.get(key);
    return typeof value === 'number' ? value : undefined;
  }

  delete(key: string) {
    this.data.delete(key);
  }

  clearAll() {
    this.data.clear();
  }
}

type StorageLike = {
  set: (key: string, value: Primitive) => void;
  getString: (key: string) => string | undefined;
  getBoolean: (key: string) => boolean | undefined;
  delete: (key: string) => void;
  clearAll: () => void;
};

let storageInstance: StorageLike | null = null;

const getStorage = (): StorageLike => {
  if (storageInstance) {
    return storageInstance;
  }

  try {
    // Lazy require avoids crashing the JS bundle if the native module
    // is not ready during the first import cycle.
    const {MMKV} = require('react-native-mmkv') as typeof import('react-native-mmkv');
    storageInstance = new MMKV({id: 'nannynest-storage'});
  } catch (error) {
    if (__DEV__) {
      console.warn('[NannyNest] MMKV unavailable, using memory storage', error);
    }
    storageInstance = new MemoryStorage();
  }

  return storageInstance;
};

export const storage = {
  set(key: string, value: Primitive) {
    getStorage().set(key, value);
  },
  getString(key: string) {
    return getStorage().getString(key);
  },
  getBoolean(key: string) {
    return getStorage().getBoolean(key);
  },
  delete(key: string) {
    getStorage().delete(key);
  },
  clearAll() {
    getStorage().clearAll();
  },
};
