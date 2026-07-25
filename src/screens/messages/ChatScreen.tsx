import React, {useCallback, useState} from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  ListRenderItem,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import {TextInput} from 'react-native-paper';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {AppLoader, AppText, IconButton} from '@atoms';
import {ScreenHeader} from '@organisms';
import {useAuth, useAppTheme} from '@hooks';
import {useMessages, useSendMessage} from '@hooks/queries';
import {RootStackParamList} from '@navigation/types';
import {Message} from '@models';
import {LIST_PERFORMANCE_PROPS, keyExtractorById} from '@utils';
import {radius, spacing} from '@theme';

export const ChatScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'Chat'>>();
  const {user} = useAuth();
  const [text, setText] = useState('');
  const messagesQuery = useMessages(route.params.conversationId);
  const sendMessage = useSendMessage(route.params.conversationId);

  const onSend = async () => {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }
    setText('');
    await sendMessage.mutateAsync(trimmed);
  };

  const renderItem: ListRenderItem<Message> = useCallback(
    ({item}) => {
      const mine = item.senderId === user?.id;
      return (
        <View
          style={[
            styles.bubble,
            mine ? styles.mine : styles.theirs,
            {
              backgroundColor: mine
                ? theme.custom.secondary
                : theme.custom.surfaceVariant,
            },
          ]}>
          <AppText
            variant="body"
            color={mine ? theme.custom.onSecondary : theme.custom.onSurface}>
            {item.text}
          </AppText>
        </View>
      );
    },
    [theme, user?.id],
  );

  return (
    <KeyboardAvoidingView
      style={[styles.flex, {backgroundColor: theme.custom.background}]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}>
      <ScreenHeader
        title={route.params.title}
        onBack={() => navigation.goBack()}
      />

      {messagesQuery.isLoading ? (
        <AppLoader />
      ) : (
        <FlatList
          data={messagesQuery.data ?? []}
          keyExtractor={keyExtractorById}
          contentContainerStyle={styles.messages}
          renderItem={renderItem}
          {...LIST_PERFORMANCE_PROPS}
        />
      )}

      <View
        style={[
          styles.composer,
          {
            borderTopColor: theme.custom.border,
            paddingBottom: insets.bottom + spacing.sm,
            backgroundColor: theme.custom.surface,
          },
        ]}>
        <TextInput
          mode="outlined"
          value={text}
          onChangeText={setText}
          placeholder="Write a message…"
          style={styles.input}
          outlineStyle={styles.outline}
          dense
        />
        <IconButton
          name="send"
          color={theme.custom.primary}
          onPress={onSend}
          background
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1},
  messages: {
    padding: spacing.lg,
    gap: spacing.sm,
    flexGrow: 1,
  },
  bubble: {
    maxWidth: '78%',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.xl,
    marginBottom: spacing.sm,
  },
  mine: {
    alignSelf: 'flex-end',
    borderBottomRightRadius: 6,
  },
  theirs: {
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 6,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  input: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  outline: {
    borderRadius: radius.full,
  },
});
