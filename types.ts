
export interface Product {
  id: number;
  name: string;
  nameBn: string;
  price: number;
  unit: string;
  unitBn: string;
  category: string;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
