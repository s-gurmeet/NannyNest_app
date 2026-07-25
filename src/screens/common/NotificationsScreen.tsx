import React, {useCallback} from 'react';
import {FlatList, ListRenderItem, Pressable, StyleSheet} from 'react-native';
import {formatDistanceToNow, parseISO} from 'date-fns';
import {useNavigation} from '@react-navigation/native';
import {AppLoader, AppText} from '@atoms';
import {EmptyState} from '@molecules';
import {ScreenTemplate} from '@templates';
import {useAppTheme} from '@hooks';
import {useMarkNotificationRead, useNotifications} from '@hooks/queries';
import {NotificationItem} from '@models';
import {LIST_PERFORMANCE_PROPS, keyExtractorById} from '@utils';
import {radius, spacing} from '@theme';

export const NotificationsScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const navigation = useNavigation();
  const notificationsQuery = useNotifications();
  const markRead = useMarkNotificationRead();

  const renderItem: ListRenderItem<NotificationItem> = useCallback(
    ({item}) => (
      <Pressable
        onPress={() => {
          if (!item.read) {
            markRead.mutate(item.id);
          }
        }}
        style={[
          styles.item,
          {
            backgroundColor: item.read
              ? theme.custom.card
              : theme.custom.primaryContainer,
            borderColor: theme.custom.border,
          },
        ]}>
        <AppText variant="title">{item.title}</AppText>
        <AppText variant="bodySmall" color={theme.custom.muted}>
          {item.body}
        </AppText>
        <AppText variant="caption" color={theme.custom.muted}>
          {formatDistanceToNow(parseISO(item.createdAt), {addSuffix: true})}
        </AppText>
      </Pressable>
    ),
    [markRead, theme],
  );

  return (
    <ScreenTemplate
      title="Notifications"
      onBack={() => navigation.goBack()}
      scroll={false}
      padded={false}>
      {notificationsQuery.isLoading ? (
        <AppLoader />
      ) : (
        <FlatList
          data={notificationsQuery.data ?? []}
          keyExtractor={keyExtractorById}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <EmptyState
              icon="bell-outline"
              title="You're all caught up"
              description="Booking and message alerts will appear here."
            />
          }
          {...LIST_PERFORMANCE_PROPS}
        />
      )}
    </ScreenTemplate>
  );
};

const styles = StyleSheet.create({
  list: {
    padding: spacing.lg,
    gap: spacing.sm,
    flexGrow: 1,
  },
  item: {
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 4,
    marginBottom: spacing.sm,
  },
});
