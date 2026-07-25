import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {formatDistanceToNow, parseISO} from 'date-fns';
import {AppAvatar, AppText} from '@atoms';
import {useAppTheme} from '@hooks';
import {Conversation} from '@models';
import {fullName} from '@utils';
import {radius, spacing} from '@theme';

interface ConversationItemProps {
  conversation: Conversation;
  onPress: () => void;
}

export const ConversationItem: React.FC<ConversationItemProps> = React.memo(
  ({conversation, onPress}) => {
  const {theme} = useAppTheme();
  const {participant, lastMessage, unreadCount} = conversation;

  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.row,
        {
          backgroundColor: pressed ? theme.custom.surfaceVariant : 'transparent',
        },
      ]}>
      <AppAvatar
        uri={participant.avatarUrl}
        firstName={participant.firstName}
        lastName={participant.lastName}
        size={52}
      />
      <View style={styles.content}>
        <View style={styles.top}>
          <AppText variant="title" style={styles.name} numberOfLines={1}>
            {fullName(participant.firstName, participant.lastName)}
          </AppText>
          {lastMessage ? (
            <AppText variant="caption" color={theme.custom.muted}>
              {formatDistanceToNow(parseISO(lastMessage.createdAt), {
                addSuffix: true,
              })}
            </AppText>
          ) : null}
        </View>
        <View style={styles.bottom}>
          <AppText
            variant="bodySmall"
            color={unreadCount ? theme.custom.onSurface : theme.custom.muted}
            weight={unreadCount ? '600' : '400'}
            numberOfLines={1}
            style={styles.preview}>
            {lastMessage?.text ?? 'No messages yet'}
          </AppText>
          {unreadCount > 0 ? (
            <View style={[styles.badge, {backgroundColor: theme.custom.primary}]}>
              <AppText variant="caption" color={theme.custom.onPrimary} weight="700">
                {unreadCount}
              </AppText>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
},
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: 4,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  name: {
    flex: 1,
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  preview: {
    flex: 1,
  },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
});
