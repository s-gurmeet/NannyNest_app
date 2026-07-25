import React, {useCallback} from 'react';
import {FlatList, ListRenderItem, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {AppLoader, AppText} from '@atoms';
import {ConversationItem, EmptyState, ErrorState} from '@molecules';
import {useAppTheme} from '@hooks';
import {getErrorMessage, useConversations} from '@hooks/queries';
import {RootStackParamList} from '@navigation/types';
import {Conversation} from '@models';
import {LIST_PERFORMANCE_PROPS, fullName, keyExtractorById} from '@utils';
import {layout, spacing} from '@theme';

export const MessagesScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const conversationsQuery = useConversations();

  const renderItem: ListRenderItem<Conversation> = useCallback(
    ({item}) => (
      <ConversationItem
        conversation={item}
        onPress={() =>
          navigation.navigate('Chat', {
            conversationId: item.id,
            title: fullName(
              item.participant.firstName,
              item.participant.lastName,
            ),
          })
        }
      />
    ),
    [navigation],
  );

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.custom.background,
          paddingTop: insets.top + spacing.sm,
        },
      ]}>
      <View style={styles.header}>
        <AppText variant="displayMedium">Messages</AppText>
        <AppText color={theme.custom.muted}>Chat with your caregivers</AppText>
      </View>

      {conversationsQuery.isLoading ? (
        <AppLoader />
      ) : conversationsQuery.isError ? (
        <ErrorState
          title="Couldn’t load messages"
          description={getErrorMessage(conversationsQuery.error)}
          onRetry={() => conversationsQuery.refetch()}
        />
      ) : (
        <FlatList
          data={conversationsQuery.data ?? []}
          keyExtractor={keyExtractorById}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          refreshing={conversationsQuery.isRefetching}
          onRefresh={() => conversationsQuery.refetch()}
          ListEmptyComponent={
            <EmptyState
              icon="message-outline"
              title="No conversations"
              description="Message a nanny from their profile or booking."
            />
          }
          {...LIST_PERFORMANCE_PROPS}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {
    paddingHorizontal: layout.screenPadding,
    marginBottom: spacing.md,
    gap: 4,
  },
  list: {
    paddingBottom: spacing.massive,
    flexGrow: 1,
  },
});
