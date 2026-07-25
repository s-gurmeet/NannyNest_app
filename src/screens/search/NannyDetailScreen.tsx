import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {
  AppAvatar,
  AppButton,
  AppLoader,
  AppText,
  IconButton,
} from '@atoms';
import {EmptyState, ErrorState} from '@molecules';
import {useAppTheme, useFavorites} from '@hooks';
import {useNanny, useNannyReviews} from '@hooks/queries';
import {useAppDispatch} from '@store';
import {toggleFavorite} from '@store/slices/favoritesSlice';
import {RootStackParamList} from '@navigation/types';
import {Review} from '@models';
import {formatCurrency, formatRating, fullName} from '@utils';
import {layout, radius, shadows, spacing} from '@theme';

export const NannyDetailScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'NannyDetail'>>();
  const {nannyId} = route.params;
  const dispatch = useAppDispatch();
  const {isFavorite} = useFavorites();
  const nannyQuery = useNanny(nannyId);
  const reviewsQuery = useNannyReviews(nannyId);
  const nanny = nannyQuery.data;

  if (nannyQuery.isLoading) {
    return (
      <View style={[styles.flex, {backgroundColor: theme.custom.background}]}>
        <AppLoader />
      </View>
    );
  }

  if (nannyQuery.isError || !nanny) {
    return (
      <View
        style={[
          styles.flex,
          styles.padded,
          {
            backgroundColor: theme.custom.background,
            paddingTop: insets.top,
          },
        ]}>
        {nannyQuery.isError ? (
          <ErrorState
            title="Couldn’t load profile"
            description={
              (nannyQuery.error as {message?: string})?.message ??
              'Please try again in a moment.'
            }
            onRetry={() => nannyQuery.refetch()}
          />
        ) : (
          <EmptyState
            title="Nanny not found"
            description="This profile may have been removed."
            actionLabel="Go back"
            onAction={() => navigation.goBack()}
          />
        )}
      </View>
    );
  }

  const name = fullName(nanny.firstName, nanny.lastName);
  const favorited = isFavorite(nanny.id);

  return (
    <View style={[styles.flex, {backgroundColor: theme.custom.background}]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: insets.bottom + spacing.massive}}>
        {/* Forest green header band */}
        <View
          style={[
            styles.headerBand,
            {
              backgroundColor: theme.custom.header,
              paddingTop: insets.top + spacing.sm,
            },
          ]}>
          <View style={styles.headerRow}>
            <IconButton
              name="arrow-left"
              color="#FFFFFF"
              onPress={() => navigation.goBack()}
            />
            <AppText variant="title" color="#FFFFFF">
              Profile
            </AppText>
            <IconButton
              name={favorited ? 'heart' : 'heart-outline'}
              color="#FFFFFF"
              onPress={() => dispatch(toggleFavorite(nanny.id))}
            />
          </View>
          <View style={styles.headerSpacer} />
        </View>

        {/* Overlapping profile card */}
        <View
          style={[
            styles.profileCard,
            shadows.elevated,
            {backgroundColor: theme.custom.card},
          ]}>
          <View style={styles.profileTop}>
            <AppAvatar
              uri={nanny.avatarUrl}
              firstName={nanny.firstName}
              lastName={nanny.lastName}
              size={72}
            />
            <View style={styles.profileInfo}>
              <AppText variant="headline" numberOfLines={1}>
                {name}
              </AppText>
              <AppText variant="bodySmall" color={theme.custom.muted}>
                {nanny.experienceYears}+ yrs exp · {nanny.location}
              </AppText>
              <AppText
                variant="bodySmall"
                weight="700"
                color={theme.custom.primary}
                style={styles.rateLine}>
                Hourly Rate: {formatCurrency(nanny.hourlyRate)}
              </AppText>
            </View>
            <Pressable
              onPress={() =>
                navigation.navigate('Chat', {
                  conversationId: 'conv-1',
                  title: name,
                })
              }
              style={[
                styles.msgBtn,
                {backgroundColor: theme.custom.primaryContainer},
              ]}>
              <Icon
                name="message-text-outline"
                size={20}
                color={theme.custom.primary}
              />
            </Pressable>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <AppText variant="title" weight="700">
                {nanny.reviewCount}
              </AppText>
              <AppText variant="caption" color={theme.custom.muted}>
                Reviews
              </AppText>
            </View>
            <View
              style={[styles.statDivider, {backgroundColor: theme.custom.border}]}
            />
            <View style={styles.stat}>
              <AppText variant="title" weight="700">
                {formatRating(nanny.rating)}
              </AppText>
              <AppText variant="caption" color={theme.custom.muted}>
                Rating
              </AppText>
            </View>
            <View
              style={[styles.statDivider, {backgroundColor: theme.custom.border}]}
            />
            <View style={styles.stat}>
              <AppText variant="title" weight="700">
                {nanny.experienceYears}
              </AppText>
              <AppText variant="caption" color={theme.custom.muted}>
                Years
              </AppText>
            </View>
          </View>

          <AppButton
            label="BOOK NOW"
            onPress={() =>
              navigation.navigate('CreateBooking', {nannyId: nanny.id})
            }
            style={styles.bookBtn}
          />
        </View>

        <View style={styles.body}>
          <AppText variant="headline" style={styles.sectionTitle}>
            About
          </AppText>
          <AppText variant="body" color={theme.custom.onSurfaceVariant}>
            {nanny.bio}
          </AppText>

          <AppText variant="headline" style={styles.sectionTitle}>
            Skills
          </AppText>
          <View style={styles.chips}>
            {nanny.skills.map((skill: string) => (
              <View
                key={skill}
                style={[
                  styles.chip,
                  {backgroundColor: theme.custom.primaryContainer},
                ]}>
                <AppText
                  variant="bodySmall"
                  weight="600"
                  color={theme.custom.primary}>
                  {skill}
                </AppText>
              </View>
            ))}
          </View>

          <AppText variant="headline" style={styles.sectionTitle}>
            Reviews
          </AppText>
          {(reviewsQuery.data ?? []).map((review: Review) => (
            <View
              key={review.id}
              style={[
                styles.review,
                shadows.card,
                {backgroundColor: theme.custom.card},
              ]}>
              <View style={styles.reviewHeader}>
                <AppAvatar firstName={review.parentName} size={40} />
                <View style={styles.reviewMeta}>
                  <AppText weight="600">{review.parentName}</AppText>
                  <View style={styles.stars}>
                    {Array.from({length: 5}).map((_, i) => (
                      <Icon
                        key={i}
                        name={i < review.rating ? 'star' : 'star-outline'}
                        size={14}
                        color={theme.custom.star}
                      />
                    ))}
                  </View>
                </View>
              </View>
              <AppText variant="bodySmall" color={theme.custom.muted}>
                {review.comment}
              </AppText>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1},
  padded: {padding: layout.screenPadding},
  headerBand: {
    paddingHorizontal: layout.screenPadding,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerSpacer: {
    height: 48,
  },
  profileCard: {
    marginHorizontal: layout.screenPadding,
    marginTop: -36,
    borderRadius: radius.xl,
    padding: spacing.xl,
    gap: spacing.lg,
  },
  profileTop: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  profileInfo: {
    flex: 1,
    gap: 2,
    paddingTop: 4,
  },
  rateLine: {
    marginTop: 4,
  },
  msgBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: spacing.sm,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  statDivider: {
    width: StyleSheet.hairlineWidth,
    height: 28,
  },
  bookBtn: {
    marginTop: spacing.xs,
  },
  body: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.xl,
  },
  sectionTitle: {
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  review: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  reviewHeader: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  reviewMeta: {
    flex: 1,
    gap: 4,
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
  },
});
