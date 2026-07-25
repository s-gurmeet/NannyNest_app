import React, {useMemo, useState} from 'react';
import {StyleSheet} from 'react-native';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AppButton, AppLoader, AppText} from '@atoms';
import {
  AvailabilityCalendar,
  CouponSection,
  FormField,
  TimeSlotPicker,
} from '@molecules';
import {ScreenTemplate} from '@templates';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {z} from 'zod';
import {useAppTheme} from '@hooks';
import {useNanny} from '@hooks/queries';
import {RootStackParamList} from '@navigation/types';
import {buildBookingDraft, formatCurrency, fullName} from '@utils';
import {
  getAvailableDates,
  getTimeSlotsForDate,
} from '../../services/mock/booking';
import {spacing} from '@theme';

const addressSchema = z.object({
  address: z.string().min(5, 'Enter a full address'),
  notes: z.string().optional(),
});

type AddressForm = z.infer<typeof addressSchema>;

export const CreateBookingScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'CreateBooking'>>();
  const nannyQuery = useNanny(route.params.nannyId);
  const nanny = nannyQuery.data;

  const availableDates = useMemo(
    () => getAvailableDates(route.params.nannyId),
    [route.params.nannyId],
  );

  const [date, setDate] = useState(availableDates[0] ?? '');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [couponCode, setCouponCode] = useState<string | undefined>();
  const [couponError, setCouponError] = useState<string | undefined>();
  const [discountAmount, setDiscountAmount] = useState(0);
  const [formError, setFormError] = useState<string | null>(null);

  const slots = useMemo(
    () => getTimeSlotsForDate(route.params.nannyId, date),
    [date, route.params.nannyId],
  );

  const {control, handleSubmit, getValues} = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      address: '214 Valencia St, San Francisco',
      notes: '',
    },
  });

  const preview = useMemo(() => {
    if (!nanny || !date || !startTime || !endTime) {
      return null;
    }
    return buildBookingDraft({
      nannyId: route.params.nannyId,
      date,
      startTime,
      endTime,
      address: getValues('address') || 'Address pending',
      hourlyRate: nanny.hourlyRate,
      couponCode,
    });
  }, [
    couponCode,
    date,
    endTime,
    getValues,
    nanny,
    route.params.nannyId,
    startTime,
  ]);

  const onContinue = handleSubmit(values => {
    setFormError(null);
    if (!date || !startTime || !endTime) {
      setFormError('Select a date and time slot');
      return;
    }
    if (!nanny) {
      setFormError('Caregiver unavailable');
      return;
    }
    const draft = buildBookingDraft({
      nannyId: route.params.nannyId,
      date,
      startTime,
      endTime,
      address: values.address,
      notes: values.notes,
      hourlyRate: nanny.hourlyRate,
      couponCode,
    });
    if (draft.couponError) {
      setCouponError(draft.couponError);
      return;
    }
    navigation.navigate('BookingSummary', {draft});
  });

  if (nannyQuery.isLoading) {
    return <AppLoader />;
  }

  return (
    <ScreenTemplate
      title="Book a sitting"
      subtitle={nanny ? fullName(nanny.firstName, nanny.lastName) : undefined}
      onBack={() => navigation.goBack()}
      largeHeader>
      {nanny ? (
        <AppText color={theme.custom.muted} style={styles.rate}>
          {formatCurrency(nanny.hourlyRate)}/hr
        </AppText>
      ) : null}

      <AppText variant="title" style={styles.section}>
        Availability calendar
      </AppText>
      <AvailabilityCalendar
        availableDates={availableDates}
        selectedDate={date}
        onSelectDate={next => {
          setDate(next);
          setStartTime('');
          setEndTime('');
        }}
      />

      <AppText variant="title" style={styles.section}>
        Date & time
      </AppText>
      <TimeSlotPicker
        slots={slots}
        selectedStart={startTime}
        selectedEnd={endTime}
        onSelect={slot => {
          setStartTime(slot.startTime);
          setEndTime(slot.endTime);
        }}
      />

      <AppText variant="title" style={styles.section}>
        Location
      </AppText>
      <FormField control={control} name="address" label="Address" />
      <FormField
        control={control}
        name="notes"
        label="Notes (optional)"
        multiline
        numberOfLines={3}
      />

      <CouponSection
        appliedCode={couponCode}
        discountAmount={discountAmount}
        error={couponError}
        onApply={code => {
          if (!nanny || !startTime || !endTime) {
            setCouponError('Select a time slot first');
            return;
          }
          const draft = buildBookingDraft({
            nannyId: route.params.nannyId,
            date,
            startTime,
            endTime,
            address: getValues('address') || 'Address',
            hourlyRate: nanny.hourlyRate,
            couponCode: code,
          });
          if (draft.couponError) {
            setCouponCode(undefined);
            setDiscountAmount(0);
            setCouponError(draft.couponError);
            return;
          }
          setCouponCode(draft.couponCode);
          setDiscountAmount(draft.discountAmount);
          setCouponError(undefined);
        }}
        onClear={() => {
          setCouponCode(undefined);
          setDiscountAmount(0);
          setCouponError(undefined);
        }}
      />

      {preview ? (
        <AppText color={theme.custom.muted} style={styles.preview}>
          Estimated total: {formatCurrency(preview.total)}
          {preview.discountAmount > 0
            ? ` (saved ${formatCurrency(preview.discountAmount)})`
            : ''}
        </AppText>
      ) : null}

      {formError ? (
        <AppText color={theme.custom.error} style={styles.error}>
          {formError}
        </AppText>
      ) : null}

      <AppButton label="Book Appointment →" onPress={onContinue} />
    </ScreenTemplate>
  );
};

const styles = StyleSheet.create({
  rate: {
    marginBottom: spacing.md,
  },
  section: {
    marginBottom: spacing.sm,
  },
  preview: {
    marginBottom: spacing.md,
  },
  error: {
    marginBottom: spacing.md,
  },
});
