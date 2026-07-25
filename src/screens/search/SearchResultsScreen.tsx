import React, {useMemo, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AppText} from '@atoms';
import {FilterIconButton, SearchBar} from '@molecules';
import {
  FilterBottomSheet,
  NannyList,
  ScreenHeader,
  countActiveFilters,
  defaultSearchFilters,
} from '@organisms';
import {useAppTheme} from '@hooks';
import {useNannies} from '@hooks/queries';
import {RootStackParamList} from '@navigation/types';
import {NannyFilters} from '@models';
import {layout, spacing} from '@theme';

export const SearchResultsScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'SearchResults'>>();

  const [query, setQuery] = useState(route.params?.query ?? '');
  const [filters, setFilters] = useState<NannyFilters>({
    ...defaultSearchFilters,
    ...route.params?.filters,
  });
  const [sheetOpen, setSheetOpen] = useState(false);

  const requestFilters = useMemo(
    () => ({
      ...filters,
      query: query.trim() || undefined,
    }),
    [filters, query],
  );

  const nanniesQuery = useNannies(requestFilters);
  const data = nanniesQuery.data?.data ?? [];
  const activeFilterCount = countActiveFilters(filters);
  const errorMessage =
    (nanniesQuery.error as {message?: string} | null)?.message ??
    'We couldn’t load search results.';

  return (
    <View style={[styles.container, {backgroundColor: theme.custom.background}]}>
      <ScreenHeader
        title="Search results"
        onBack={() => navigation.goBack()}
        rightAction={
          <FilterIconButton
            count={activeFilterCount}
            size={40}
            onPress={() => setSheetOpen(true)}
          />
        }
      />

      <View style={styles.searchWrap}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Refine by name, skill, or city…"
        />
        <AppText variant="bodySmall" color={theme.custom.muted}>
          {nanniesQuery.isLoading
            ? 'Searching…'
            : `${data.length} caregiver${data.length === 1 ? '' : 's'} found`}
        </AppText>
      </View>

      <NannyList
        data={data}
        isLoading={nanniesQuery.isLoading}
        isRefreshing={nanniesQuery.isRefetching}
        isError={nanniesQuery.isError}
        errorMessage={errorMessage}
        onRefresh={() => nanniesQuery.refetch()}
        onRetry={() => nanniesQuery.refetch()}
        onPressNanny={nanny =>
          navigation.navigate('NannyDetail', {nannyId: nanny.id})
        }
        emptyTitle="No matches"
        emptyDescription="Try a different keyword or clear some filters."
        emptyActionLabel="Clear filters"
        onEmptyAction={() => {
          setFilters({...defaultSearchFilters});
          setQuery('');
        }}
      />

      <FilterBottomSheet
        visible={sheetOpen}
        initialFilters={filters}
        onClose={() => setSheetOpen(false)}
        onApply={next => setFilters(next)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  searchWrap: {
    paddingHorizontal: layout.screenPadding,
    marginBottom: spacing.sm,
    gap: spacing.xs,
  },
});
