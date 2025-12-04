
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  brand: string;
  specs?: string[];
  featured?: boolean;
  discount?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface RepairService {
  id: string;
  name: string;
  description: string;
  estimatedPrice: number;
  estimatedTime: string;
  category: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'yape' | 'plin' | 'bank_transfer' | 'cash';
  icon: string;
  details?: string;
}
