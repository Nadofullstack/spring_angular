import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

/**
 * Composant d'affichage de la liste des produits
 * Permet de visualiser les produits et de les ajouter au panier
 */
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html'
})
export class ProductListComponent {
  // Injection des services
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  // Signaux pour la gestion de l'état
  products = this.productService.products;
  categories = signal<string[]>(this.productService.getCategories());
  selectedCategory = signal<string>('Tous');
  
  // Signal pour les produits filtrés
  filteredProducts = signal<Product[]>(this.products());

  constructor() {
    // Initialiser les produits filtrés
    this.updateFilteredProducts();
  }

  /**
   * Filtre les produits par catégorie
   */
  filterByCategory(category: string): void {
    this.selectedCategory.set(category);
    this.updateFilteredProducts();
  }

  /**
   * Met à jour la liste des produits filtrés
   */
  private updateFilteredProducts(): void {
    const category = this.selectedCategory();
    if (category === 'Tous') {
      this.filteredProducts.set(this.products());
    } else {
      this.filteredProducts.set(
        this.products().filter(p => p.category === category)
      );
    }
  }

  /**
   * Ajoute un produit au panier
   */
  addToCart(product: Product): void {
    this.cartService.addToCart(product, 1);
  }

  /**
   * Vérifie si un produit est dans le panier
   */
  isInCart(productId: number): boolean {
    return this.cartService.isInCart(productId);
  }

  /**
   * Récupère la quantité d'un produit dans le panier
   */
  getQuantityInCart(productId: number): number {
    return this.cartService.getProductQuantity(productId);
  }

  /**
   * Formate le prix pour l'affichage
   */
  formatPrice(price: number): string {
    return price.toFixed(2) + 'FCFA';
  }
}
