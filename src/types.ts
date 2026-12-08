export type CategorySlug = 'dresses' | 'outerwear' | 'knitwear' | 'tailoring';

export type PageRoute =
  | 'home'
  | 'product'
  | 'wishlist'
  | 'cart'
  | 'checkout'
  | 'auth'
  | 'profile';

export type ProfileSection =
  | 'account-details'
  | 'order-history'
  | 'saved-addresses'
  | 'payment-methods';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  title: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  description: string;
  composition: string;
  fitNotes: string;
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  unavailableSizes?: string[];
  isNewArrival?: boolean;
}

export interface BagItem {
  id: string;
  productId: string;
  title: string;
  category: string;
  price: number;
  color: string;
  size: string;
  qty: number;
  imageUrl: string;
}

export interface WishlistItem {
  id: string;
  productId: string;
  title: string;
  category: string;
  price: number;
  selectedSize: string;
  unavailableSizes?: string[];
  imageUrl: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  memberSince: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  firstName: string;
  lastName: string;
  address: string;
  apartment?: string;
  city: string;
  country: string;
  postal: string;
  phone: string;
  isDefault: boolean;
}

export interface SavedPaymentMethod {
  id: string;
  brand: 'VISA' | 'MC' | 'AMEX';
  last4: string;
  expiry: string;
  cardholder: string;
  isDefault: boolean;
}

export type OrderStatus = 'Confirmed' | 'In Transit' | 'Delivered' | 'Returned';

export interface OrderLineItem {
  id: string;
  productId: string;
  title: string;
  price: number;
  color: string;
  size: string;
  qty: number;
  imageUrl: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  dateLabel: string;
  itemsSummary: string;
  itemCount: number;
  subtotal: number;
  shippingCost: number;
  discountAmount: number;
  taxAmount: number;
  total: number;
  status: OrderStatus;
  shippingName: string;
  shippingAddress: string;
  deliveryMethod: string;
  paymentSummary: string;
  items?: OrderLineItem[];
}
