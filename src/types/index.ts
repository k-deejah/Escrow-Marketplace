export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'buyer' | 'seller' | 'admin';
  rating: number;
  reviewCount: number;
  joinedDate: string;
  location: string;
  verified: boolean;
  totalTransactions: number;
  bio?: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  images: string[];
  category: Category;
  condition: 'new' | 'like-new' | 'good' | 'fair' | 'poor';
  seller: User;
  location: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  views: number;
  likes: number;
  inEscrow: boolean;
  status: 'active' | 'sold' | 'pending' | 'draft';
  featured?: boolean;
  badge?: 'hot' | 'new' | 'sale' | 'featured';
  discount?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  slug: string;
  productCount: number;
  color: string;
}

export interface Transaction {
  id: string;
  product: Product;
  buyer: User;
  seller: User;
  amount: number;
  currency: string;
  status: TransactionStatus;
  escrowStatus: EscrowStatus;
  createdAt: string;
  updatedAt: string;
  deliveryMethod: string;
  trackingNumber?: string;
  notes?: string;
  escrowFee: number;
  paymentMethod: string;
}

export type TransactionStatus =
  | 'pending'
  | 'payment_received'
  | 'in_escrow'
  | 'shipped'
  | 'delivered'
  | 'completed'
  | 'disputed'
  | 'refunded'
  | 'cancelled';

export type EscrowStatus =
  | 'awaiting_payment'
  | 'funds_held'
  | 'released'
  | 'disputed'
  | 'refunded';

export interface Notification {
  id: string;
  userId: string;
  type: 'transaction' | 'message' | 'system' | 'promotion';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
  avatar?: string;
}

export interface Review {
  id: string;
  reviewer: User;
  reviewee: User;
  rating: number;
  comment: string;
  createdAt: string;
  transactionId: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
  read: boolean;
  transactionId?: string;
}

export interface FilterOptions {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  condition?: string;
  location?: string;
  sortBy?: 'newest' | 'price-asc' | 'price-desc' | 'popular';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
