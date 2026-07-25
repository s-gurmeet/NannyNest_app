import React, {useCallback} from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  ListRenderItem,
} from 'react-native';
import {AppLoader} from '@atoms';
import {EmptyState, ErrorState, NannyCard} from '@molecules';
import {useAppDispatch, useAppSelector} from '@store';
import {toggleFavorite} from '@store/slices/favoritesSlice';
import {Nanny} from '@models';
import {LIST_PERFORMANCE_PROPS, keyExtractorById} from '@utils';
import {layout, spacing} from '@theme';

interface NannyListProps {
  data: Nanny[];
  isLoading?: boolean;
  isRefreshing?: boolean;
  isError?: boolean;
  errorMessage?: string;
  onRefresh?: () => void;
  onRetry?: () => void;
  onPressNanny: (nanny: Nanny) => void;
  ListHeaderComponent?: React.ReactElement | null;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionLabel?: string;
  onEmptyAction?: () => void;
}

export const NannyList: React.FC<NannyListProps> = ({
  data,
  isLoading,
  isRefreshing,
  isError,
  errorMessage,
  onRefresh,
  onRetry,
  onPressNanny,
  ListHeaderComponent,
  emptyTitle = 'No nannies found',
  emptyDescription = 'Try adjusting your search or filters.',
  emptyActionLabel,
  onEmptyAction,
}) => {
  const dispatch = useAppDispatch();
  const favoriteIds = useAppSelector(state => state.favorites.ids);

  const renderItem: ListRenderItem<Nanny> = useCallback(
    ({item, index}) => (
      <NannyCard
        nanny={item}
        index={index}
        onPress={() => onPressNanny(item)}
        isFavorite={favoriteIds.includes(item.id)}
        onToggleFavorite={() => dispatch(toggleFavorite(item.id))}
      />
    ),
    [dispatch, favoriteIds, onPressNanny],
  );

  if (isLoading && !data.length) {
    return <AppLoader />;
  }

  if (isError && !data.length) {
    return (
      <ErrorState description={errorMessage} onRetry={onRetry ?? onRefresh} />
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={keyExtractorById}
      renderItem={renderItem}
      contentContainerStyle={styles.content}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={
        <EmptyState
          icon="account-search-outline"
          title={emptyTitle}
          description={emptyDescription}
          actionLabel={emptyActionLabel}
          onAction={onEmptyAction}
        />
      }
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={Boolean(isRefreshing)}
            onRefresh={onRefresh}
          />
        ) : undefined
      }
      showsVerticalScrollIndicator={false}
      {...LIST_PERFORMANCE_PROPS}
    />
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: layout.screenPadding,
    paddingBottom: spacing.massive,
    flexGrow: 1,
  },
});
