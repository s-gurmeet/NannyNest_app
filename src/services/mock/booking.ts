import {Coupon, TimeSlot} from '@models';
import {
  addDays,
  eachDayOfInterval,
  format,
  isBefore,
  parseISO,
  startOfDay,
} from 'date-fns';

export const mockCoupons: Coupon[] = [
  {
    code: 'NEST10',
    label: '10% off',
    description: 'Save 10% on any sitting of 3+ hours',
    percentOff: 10,
    minHours: 3,
  },
  {
    code: 'FIRSTSIT',
    label: '$15 off',
    description: 'Welcome offer for your first booking',
    amountOff: 15,
  },
  {
    code: 'WEEKEND5',
    label: '$5 off',
    description: 'Flat $5 off weekend care',
    amountOff: 5,
  },
];

const BASE_SLOTS: TimeSlot[] = [
  {id: 'morning', startTime: '09:00', endTime: '13:00', label: 'Morning · 9–1'},
  {id: 'afternoon', startTime: '13:00', endTime: '17:00', label: 'Afternoon · 1–5'},
  {id: 'evening', startTime: '17:00', endTime: '21:00', label: 'Evening · 5–9'},
  {id: 'fullday', startTime: '09:00', endTime: '17:00', label: 'Full day · 9–5'},
];

/** Available dates for the next ~5 weeks (dummy). */
export const getAvailableDates = (nannyId: string): string[] => {
  const today = startOfDay(new Date());
  const days = eachDayOfInterval({
    start: addDays(today, 1),
    end: addDays(today, 35),
  });

  // Vary availability by nanny id hash so calendars feel different
  const seed = nannyId.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);

  return days
    .filter((day, index) => {
      const dow = day.getDay();
      if (dow === 0) {
        return seed % 2 === 0;
      }
      if (dow === 6) {
        return seed % 3 !== 0;
      }
      return (index + seed) % 4 !== 0;
    })
    .map(day => format(day, 'yyyy-MM-dd'));
};

export const getTimeSlotsForDate = (
  nannyId: string,
  date: string,
): TimeSlot[] => {
  if (!date) {
    return [];
  }
  const seed = (nannyId + date)
    .split('')
    .reduce((acc, c) => acc + c.charCodeAt(0), 0);

  return BASE_SLOTS.filter((_, index) => (seed + index) % 5 !== 0);
};

export const parseHours = (startTime: string, endTime: string): number => {
  const [sh, sm] = startTime.split(':').map(Number);
  const [eh, em] = endTime.split(':').map(Number);
  const start = sh * 60 + (sm || 0);
  const end = eh * 60 + (em || 0);
  return Math.max((end - start) / 60, 0);
};

export const applyCoupon = (
  code: string | undefined,
  subtotal: number,
  hours: number,
): {discount: number; coupon?: Coupon; error?: string} => {
  if (!code?.trim()) {
    return {discount: 0};
  }
  const coupon = mockCoupons.find(
    item => item.code.toUpperCase() === code.trim().toUpperCase(),
  );
  if (!coupon) {
    return {discount: 0, error: 'Invalid coupon code'};
  }
  if (coupon.minHours && hours < coupon.minHours) {
    return {
      discount: 0,
      coupon,
      error: `Needs at least ${coupon.minHours} hours`,
    };
  }
  let discount = 0;
  if (coupon.percentOff) {
    discount = Math.round((subtotal * coupon.percentOff) / 100);
  } else if (coupon.amountOff) {
    discount = coupon.amountOff;
  }
  return {discount: Math.min(discount, subtotal), coupon};
};

export const isPastDate = (date: string): boolean => {
  try {
    return isBefore(parseISO(date), startOfDay(new Date()));
  } catch {
    return true;
  }
};
