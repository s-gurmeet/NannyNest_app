import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Animated, {FadeInUp} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppAvatar, AppText, Badge} from '@atoms';
import {useAppTheme} from '@hooks';
import {Nanny} from '@models';
import {formatCurrency, formatRating, fullName} from '@utils';
import {radius, shadows, spacing} from '@theme';

interface NannyCardProps {
  nanny: Nanny;
  index?: number;
  onPress: () => void;
  onToggleFavorite?: () => void;
  isFavorite?: boolean;
}

export const NannyCard: React.FC<NannyCardProps> = React.memo(
  ({nanny, index = 0, onPress, onToggleFavorite, isFavorite}) => {
    const {theme} = useAppTheme();

    return (
      <Animated.View entering={FadeInUp.delay(index * 50).springify()}>
        <Pressable
          onPress={onPress}
          style={({pressed}) => [
            styles.card,
            shadows.card,
            {
              backgroundColor: theme.custom.card,
              opacity: pressed ? 0.94 : 1,
              transform: [{scale: pressed ? 0.985 : 1}],
            },
          ]}>
          <AppAvatar
            uri={nanny.avatarUrl}
            firstName={nanny.firstName}
            lastName={nanny.lastName}
            size={68}
          />
          <View style={styles.content}>
            <View style={styles.row}>
              <AppText variant="title" style={styles.name} numberOfLines={1}>
                {fullName(nanny.firstName, nanny.lastName)}
              </AppText>
              {onToggleFavorite ? (
                <Pressable
                  onPress={onToggleFavorite}
                  hitSlop={12}
                  style={[
                    styles.favBtn,
                    {backgroundColor: theme.custom.surfaceVariant},
                  ]}>
                  <Icon
                    name={isFavorite ? 'heart' : 'heart-outline'}
                    size={18}
                    color={
                      isFavorite ? theme.custom.secondary : theme.custom.muted
                    }
                  />
                </Pressable>
              ) : null}
            </View>
            <AppText
              variant="bodySmall"
              color={theme.custom.muted}
              numberOfLines={1}>
              {nanny.location} · {nanny.city}
            </AppText>
            <View style={styles.meta}>
              <View style={styles.rating}>
                <Icon name="star" size={15} color={theme.custom.star} />
                <AppText variant="bodySmall" weight="700">
                  {formatRating(nanny.rating)}
                </AppText>
                <AppText variant="caption" color={theme.custom.muted}>
                  ({nanny.reviewCount})
                </AppText>
              </View>
              <AppText
                variant="bodySmall"
                weight="700"
                color={theme.custom.primary}>
                {formatCurrency(nanny.hourlyRate)}/hr
              </AppText>
            </View>
            <View style={styles.badges}>
              {nanny.verified ? <Badge label="Verified" tone="success" /> : null}
              <Badge
                label={nanny.available ? 'Available' : 'Busy'}
                tone={nanny.available ? 'primary' : 'muted'}
              />
            </View>
          </View>
        </Pressable>
      </Animated.View>
    );
  },
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.xl,
    marginBottom: spacing.md,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  name: {
    flex: 1,
  },
  favBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
});
