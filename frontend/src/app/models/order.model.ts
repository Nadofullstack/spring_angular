import { Product } from './product.model';

/**
 * Modèle représentant un article dans le panier
 */
export interface OrderItem {
  product: Product;
  quantity: number;
}

/**
 * Modèle représentant une commande
 */
export interface Order {
  id?: number;
  items: OrderItem[];
  totalAmount: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  orderDate: Date;
  status: OrderStatus;
}

/**
 * Statuts possibles d'une commande
 */
export enum OrderStatus {
  PENDING = 'EN_ATTENTE',
  CONFIRMED = 'CONFIRMEE',
  DELIVERED = 'LIVREE',
  CANCELLED = 'ANNULEE'
}
