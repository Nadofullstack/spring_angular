import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Order, OrderStatus } from '../../models/order.model';

/**
 * Composant de confirmation de commande
 * Permet de saisir les informations de livraison et de valider la commande
 */
@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {
  // Injection des services
  private cartService = inject(CartService);
  private router = inject(Router);

  // Accès aux données du panier
  cartItems = this.cartService.cartItems;
  totalAmount = this.cartService.totalAmount;

  // Signaux pour la gestion du formulaire
  customerName = signal('');
  customerEmail = signal('');
  customerPhone = signal('');
  deliveryAddress = signal('');
  
  // État du formulaire
  isSubmitting = signal(false);
  orderConfirmed = signal(false);
  orderNumber = signal<number | null>(null);

  /**
   * Valide et soumet la commande
   */
  submitOrder(): void {
    // Validation basique
    if (!this.isFormValid()) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (this.cartItems().length === 0) {
      alert('Votre panier est vide');
      return;
    }

    this.isSubmitting.set(true);

    // Création de la commande
    const order: Order = {
      items: this.cartItems(),
      totalAmount: this.totalAmount(),
      customerName: this.customerName(),
      customerEmail: this.customerEmail(),
      customerPhone: this.customerPhone(),
      deliveryAddress: this.deliveryAddress(),
      orderDate: new Date(),
      status: OrderStatus.PENDING
    };

    // Simulation d'un appel API
    setTimeout(() => {
      // Génération d'un numéro de commande aléatoire
      const orderNum = Math.floor(Math.random() * 900000) + 100000;
      this.orderNumber.set(orderNum);
      
      // Confirmation de la commande
      this.orderConfirmed.set(true);
      this.isSubmitting.set(false);
      
      // Vider le panier
      this.cartService.clearCart();
      
      console.log('Commande créée:', order);
    }, 1500);
  }

  /**
   * Vérifie si le formulaire est valide
   */
  private isFormValid(): boolean {
    return !!(
      this.customerName().trim() &&
      this.customerEmail().trim() &&
      this.customerPhone().trim() &&
      this.deliveryAddress().trim()
    );
  }

  /**
   * Retourne à la page d'accueil
   */
  goToHome(): void {
    this.router.navigate(['/products']);
  }

  /**
   * Retourne au panier
   */
  goToCart(): void {
    this.router.navigate(['/cart']);
  }

  /**
   * Formate le prix pour l'affichage
   */
  formatPrice(price: number): string {
    return price.toFixed(2) + ' €';
  }
}
