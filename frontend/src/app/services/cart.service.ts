import { Injectable, signal, computed } from '@angular/core';
import { OrderItem } from '../models/order.model';
import { Product } from '../models/product.model';

/**
 * Service de gestion du panier
 * Gère l'ajout, la suppression et la modification des articles du panier
 */
@Injectable({
  providedIn: 'root'
})
export class CartService {
  // Signal contenant les articles du panier
  private cartItemsSignal = signal<OrderItem[]>([]);

  /**
   * Retourne les articles du panier en lecture seule
   */
  get cartItems() {
    return this.cartItemsSignal.asReadonly();
  }

  /**
   * Calcule le nombre total d'articles dans le panier
   */
  totalItems = computed(() => {
    return this.cartItemsSignal().reduce((total, item) => total + item.quantity, 0);
  });

  /**
   * Calcule le montant total du panier
   */
  totalAmount = computed(() => {
    return this.cartItemsSignal().reduce(
      (total, item) => total + (item.product.price * item.quantity),
      0
    );
  });

  /**
   * Ajoute un produit au panier
   * Si le produit existe déjà, augmente sa quantité
   */
  addToCart(product: Product, quantity: number = 1): void {
    const currentItems = this.cartItemsSignal();
    const existingItemIndex = currentItems.findIndex(
      item => item.product.id === product.id
    );

    if (existingItemIndex !== -1) {
      // Le produit existe déjà, on augmente la quantité
      const updatedItems = [...currentItems];
      updatedItems[existingItemIndex] = {
        ...updatedItems[existingItemIndex],
        quantity: updatedItems[existingItemIndex].quantity + quantity
      };
      this.cartItemsSignal.set(updatedItems);
    } else {
      // Nouveau produit, on l'ajoute au panier
      this.cartItemsSignal.set([...currentItems, { product, quantity }]);
    }
  }

  /**
   * Retire un produit du panier
   */
  removeFromCart(productId: number): void {
    const updatedItems = this.cartItemsSignal().filter(
      item => item.product.id !== productId
    );
    this.cartItemsSignal.set(updatedItems);
  }

  /**
   * Met à jour la quantité d'un produit dans le panier
   */
  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const currentItems = this.cartItemsSignal();
    const updatedItems = currentItems.map(item =>
      item.product.id === productId
        ? { ...item, quantity }
        : item
    );
    this.cartItemsSignal.set(updatedItems);
  }

  /**
   * Vide complètement le panier
   */
  clearCart(): void {
    this.cartItemsSignal.set([]);
  }

  /**
   * Vérifie si un produit est dans le panier
   */
  isInCart(productId: number): boolean {
    return this.cartItemsSignal().some(item => item.product.id === productId);
  }

  /**
   * Récupère la quantité d'un produit dans le panier
   */
  getProductQuantity(productId: number): number {
    const item = this.cartItemsSignal().find(item => item.product.id === productId);
    return item ? item.quantity : 0;
  }
}
