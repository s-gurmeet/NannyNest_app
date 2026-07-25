import {BookingDraft, Coupon} from '@models';
import {applyCoupon, parseHours} from '../services/mock/booking';

export const buildBookingDraft = (input: {
  nannyId: string;
  date: string;
  startTime: string;
  endTime: string;
  address: string;
  notes?: string;
  hourlyRate: number;
  couponCode?: string;
}): BookingDraft & {couponError?: string; coupon?: Coupon} => {
  const hours = parseHours(input.startTime, input.endTime);
  const subtotal = Math.round(hours * input.hourlyRate);
  const {discount, coupon, error} = applyCoupon(
    input.couponCode,
    subtotal,
    hours,
  );
  const total = Math.max(subtotal - discount, 0);

  return {
    nannyId: input.nannyId,
    date: input.date,
    startTime: input.startTime,
    endTime: input.endTime,
    address: input.address,
    notes: input.notes,
    couponCode: error ? undefined : input.couponCode?.trim().toUpperCase(),
    discountAmount: error ? 0 : discount,
    hourlyRate: input.hourlyRate,
    hours,
    subtotal,
    total,
    couponError: error,
    coupon: error ? undefined : coupon,
  };
};
