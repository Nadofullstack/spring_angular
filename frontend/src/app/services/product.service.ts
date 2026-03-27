import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

/**
 * Service de gestion des produits
 * Gère la liste des produits disponibles et leur récupération
 */
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  // Signal contenant la liste des produits
  private productsSignal = signal<Product[]>(this.getMockProducts());

  /**
   * Retourne la liste des produits sous forme de signal
   */
  get products() {
    return this.productsSignal.asReadonly();
  }

  /**
   * Récupère un produit par son ID
   */
  getProductById(id: number): Product | undefined {
    return this.productsSignal().find(product => product.id === id);
  }

  /**
   * Filtre les produits par catégorie
   */
  getProductsByCategory(category: string): Product[] {
    return this.productsSignal().filter(product => product.category === category);
  }

  /**
   * Retourne toutes les catégories disponibles
   */
  getCategories(): string[] {
    const categories = this.productsSignal().map(product => product.category);
    return [...new Set(categories)];
  }

  /**
   * Données de démonstration - À remplacer par un appel API réel
   */
  private getMockProducts(): Product[] {
    return [
      {
        id: 1,
        name: 'Pizza Margherita',
        description: 'Tomate, mozzarella, basilic frais',
        price: 12.50,
        imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
        category: 'Pizzas',
        inStock: true
      },
      {
        id: 2,
        name: 'Pizza 4 Fromages',
        description: 'Mozzarella, gorgonzola, parmesan, chèvre',
        price: 15.00,
        imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
        category: 'Pizzas',
        inStock: true
      },
      {
        id: 3,
        name: 'Burger Classic',
        description: 'Steak haché, salade, tomate, oignon, sauce maison',
        price: 13.50,
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
        category: 'Burgers',
        inStock: true
      },
      {
        id: 4,
        name: 'Burger Bacon',
        description: 'Steak haché, bacon croustillant, cheddar, sauce BBQ',
        price: 15.50,
        imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400',
        category: 'Burgers',
        inStock: true
      },
      {
        id: 5,
        name: 'Salade César',
        description: 'Laitue romaine, poulet grillé, parmesan, croûtons',
        price: 11.00,
        imageUrl: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
        category: 'Salades',
        inStock: true
      },
      {
        id: 6,
        name: 'Salade Grecque',
        description: 'Tomates, concombre, feta, olives, oignon rouge',
        price: 10.50,
        imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
        category: 'Salades',
        inStock: true
      },
      {
        id: 7,
        name: 'Pâtes Carbonara',
        description: 'Spaghetti, lardons, crème, parmesan, œuf',
        price: 13.00,
        imageUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400',
        category: 'Pâtes',
        inStock: true
      },
      {
        id: 8,
        name: 'Pâtes Bolognaise',
        description: 'Spaghetti, sauce tomate, viande hachée, parmesan',
        price: 12.50,
        imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400',
        category: 'Pâtes',
        inStock: true
      },
      {
        id: 9,
        name: 'Tiramisu',
        description: 'Biscuits imbibés de café, mascarpone, cacao',
        price: 6.50,
        imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
        category: 'Desserts',
        inStock: true
      },
      {
        id: 10,
        name: 'Tarte au Citron',
        description: 'Pâte sablée, crème au citron, meringue',
        price: 6.00,
        imageUrl: 'https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=400',
        category: 'Desserts',
        inStock: true
      }
    ];
  }
}
