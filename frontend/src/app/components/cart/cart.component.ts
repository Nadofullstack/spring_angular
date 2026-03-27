import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

/**
 * Composant de gestion du panier
 * Affiche les articles du panier et permet de modifier les quantités
 */
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html'
})
export class CartComponent {
  // Injection des services
  private cartService = inject(CartService);
  private router = inject(Router);

  // Accès aux données du panier
  cartItems = this.cartService.cartItems;
  totalItems = this.cartService.totalItems;
  totalAmount = this.cartService.totalAmount;

  /**
   * Augmente la quantité d'un produit
   */
  increaseQuantity(productId: number): void {
    const currentQuantity = this.cartService.getProductQuantity(productId);
    this.cartService.updateQuantity(productId, currentQuantity + 1);
  }

  /**
   * Diminue la quantité d'un produit
   */
  decreaseQuantity(productId: number): void {
    const currentQuantity = this.cartService.getProductQuantity(productId);
    if (currentQuantity > 1) {
      this.cartService.updateQuantity(productId, currentQuantity - 1);
    }
  }

  /**
   * Retire un produit du panier
   */
  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  /**
   * Vide complètement le panier
   */
  clearCart(): void {
    if (confirm('Êtes-vous sûr de vouloir vider votre panier ?')) {
      this.cartService.clearCart();
    }
  }

  /**
   * Navigue vers la page de commande
   */
  proceedToCheckout(): void {
    this.router.navigate(['/checkout']);
  }

  /**
   * Retourne à la liste des produits
   */
  continueShopping(): void {
    this.router.navigate(['/products']);
  }

  /**
   * Calcule le sous-total pour un article
   */
  getItemSubtotal(price: number, quantity: number): number {
    return price * quantity;
  }

  /**
   * Formate le prix pour l'affichage
   */
  formatPrice(price: number): string {
    return price.toFixed(2) + ' €';
  }
}
