import React from 'react';
import {StyleSheet, View} from 'react-native';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AppButton, AppLoader, AppText} from '@atoms';
import {BookingSummaryCard, ErrorState} from '@molecules';
import {ScreenTemplate} from '@templates';
import {useAppTheme} from '@hooks';
import {useNanny} from '@hooks/queries';
import {RootStackParamList} from '@navigation/types';
import {formatCurrency} from '@utils';
import {spacing} from '@theme';

export const BookingSummaryScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'BookingSummary'>>();
  const {draft} = route.params;
  const nannyQuery = useNanny(draft.nannyId);

  if (nannyQuery.isLoading) {
    return <AppLoader />;
  }

  if (nannyQuery.isError) {
    return (
      <ScreenTemplate title="Booking summary" onBack={() => navigation.goBack()}>
        <ErrorState onRetry={() => nannyQuery.refetch()} />
      </ScreenTemplate>
    );
  }

  return (
    <ScreenTemplate
      title="Booking summary"
      subtitle="Review before payment"
      onBack={() => navigation.goBack()}
      largeHeader>
      <BookingSummaryCard draft={draft} nanny={nannyQuery.data} />

      <View
        style={[
          styles.notice,
          {backgroundColor: theme.custom.primaryContainer},
        ]}>
        <AppText variant="bodySmall" color={theme.custom.primary}>
          You’ll pay securely via Razorpay. The caregiver is notified after
          payment succeeds.
        </AppText>
      </View>

      <AppButton
        label={`Pay ${formatCurrency(draft.total)}`}
        onPress={() => navigation.navigate('Payment', {draft})}
      />
      <AppButton
        label="Edit details"
        mode="text"
        onPress={() => navigation.goBack()}
        style={styles.edit}
      />
    </ScreenTemplate>
  );
};

const styles = StyleSheet.create({
  notice: {
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  edit: {
    marginTop: spacing.sm,
  },
});
