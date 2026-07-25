import {FlatListProps} from 'react-native';

/** Shared FlatList defaults for smoother scrolling on long lists. */
export const LIST_PERFORMANCE_PROPS = {
  initialNumToRender: 8,
  maxToRenderPerBatch: 8,
  updateCellsBatchingPeriod: 50,
  windowSize: 7,
  removeClippedSubviews: true,
} as const satisfies Partial<FlatListProps<unknown>>;

export const keyExtractorById = <T extends {id: string}>(item: T) => item.id;
