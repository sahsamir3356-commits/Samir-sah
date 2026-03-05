export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
  isFavorite?: boolean;
}

export interface Category {
  id: string;
  name: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  subtotal: number;
  deliveryFee: number;
  status: 'pending' | 'verified' | 'delivered' | 'cancelled';
  paymentProofUrl?: string;
  createdAt: string;
}
