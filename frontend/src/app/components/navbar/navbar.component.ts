import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../services/cart.service';

/**
 * Composant de navigation (barre d'en-tête)
 * Affiche les liens de navigation et le nombre d'articles dans le panier
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  private cartService = inject(CartService);

  // Accès aux données du panier
  totalItems = this.cartService.totalItems;
}
