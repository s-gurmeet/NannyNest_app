import React, {useMemo, useState} from 'react';
import {Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {Chip} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppButton, AppLoader, AppText} from '@atoms';
import {
  EmptyState,
  ErrorState,
  FilterIconButton,
  NannyCard,
  SearchBar,
} from '@molecules';
import {
  FilterBottomSheet,
  countActiveFilters,
  defaultSearchFilters,
} from '@organisms';
import {useAppTheme} from '@hooks';
import {useNannies} from '@hooks/queries';
import {RootStackParamList} from '@navigation/types';
import {Nanny, NannyFilters} from '@models';
import {layout, spacing} from '@theme';

const QUICK_SKILLS = ['CPR', 'Newborn Care', 'Homework Help', 'Overnight Care'];

export const SearchScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<NannyFilters>(defaultSearchFilters);
  const [sheetOpen, setSheetOpen] = useState(false);

  const featuredQuery = useNannies({availableOnly: true});
  const featured = useMemo(
    () => (featuredQuery.data?.data ?? []).slice(0, 3),
    [featuredQuery.data?.data],
  );
  const activeFilterCount = countActiveFilters(filters);

  const openResults = (overrides?: Partial<NannyFilters>) => {
    navigation.navigate('SearchResults', {
      query: query.trim() || undefined,
      filters: {...filters, ...overrides},
    });
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.custom.background,
          paddingTop: insets.top + spacing.sm,
        },
      ]}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <AppText variant="displayMedium">Find care</AppText>
          <AppText variant="body" color={theme.custom.muted}>
            Search verified nannies near you
          </AppText>
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <SearchBar
              value={query}
              onChangeText={setQuery}
              placeholder="Search by name, skill, or city…"
            />
          </View>
          <FilterIconButton
            count={activeFilterCount}
            onPress={() => setSheetOpen(true)}
          />
        </View>

        <AppButton
          label="Search nannies"
          onPress={() => openResults()}
          style={styles.searchCta}
        />

        <AppText variant="title" style={styles.sectionTitle}>
          Popular skills
        </AppText>
        <View style={styles.chips}>
          {QUICK_SKILLS.map(skill => (
            <Chip
              key={skill}
              onPress={() => {
                setQuery(skill);
                openResults({query: skill});
              }}
              style={styles.chip}>
              {skill}
            </Chip>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <AppText variant="headline">Available now</AppText>
          <Pressable onPress={() => openResults({availableOnly: true})}>
            <AppText
              variant="bodySmall"
              color={theme.custom.primary}
              weight="600">
              See all
            </AppText>
          </Pressable>
        </View>

        {featuredQuery.isLoading ? <AppLoader /> : null}
        {featuredQuery.isError ? (
          <ErrorState
            title="Couldn’t load nannies"
            onRetry={() => featuredQuery.refetch()}
          />
        ) : null}
        {!featuredQuery.isLoading &&
        !featuredQuery.isError &&
        featured.length === 0 ? (
          <EmptyState
            title="No caregivers available"
            description="Check back soon or broaden your search."
            actionLabel="Browse all"
            onAction={() => openResults()}
          />
        ) : null}

        {featured.map((nanny: Nanny, index: number) => (
          <NannyCard
            key={nanny.id}
            nanny={nanny}
            index={index}
            onPress={() =>
              navigation.navigate('NannyDetail', {nannyId: nanny.id})
            }
          />
        ))}

        <Pressable
          onPress={() => navigation.navigate('Favorites')}
          style={styles.favoritesLink}>
          <Icon name="heart-outline" size={18} color={theme.custom.primary} />
          <AppText variant="bodySmall" color={theme.custom.primary} weight="600">
            View favorites
          </AppText>
        </Pressable>
      </ScrollView>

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
  container: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: layout.screenPadding,
    paddingBottom: spacing.massive,
  },
  header: {
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  searchBar: {
    flex: 1,
  },
  searchCta: {
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    marginBottom: spacing.sm,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.xxl,
  },
  chip: {
    marginRight: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  favoritesLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.lg,
    alignSelf: 'center',
  },
});
