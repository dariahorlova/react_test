import type { ImageSourcePropType } from 'react-native';

export interface HomeSubscription {
  id: string;
  icon: ImageSourcePropType;
  name: string;
  plan?: string;
  category?: string;
  paymentMethod?: string;
  status?: string;
  startDate?: string;
  price: number;
  currency?: string;
  billing: string;
  renewalDate?: string;
  color?: string;
}

export interface HomeUpcomingSubscription {
  id: string;
  icon: ImageSourcePropType;
  name: string;
  price: number;
  currency?: string;
  daysLeft: number;
}

export interface HomeData {
  user: { name: string };
  balance: { amount: number; nextRenewalDate: string };
  upcomingSubscriptions: HomeUpcomingSubscription[];
  subscriptions: HomeSubscription[];
}
