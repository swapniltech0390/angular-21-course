import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * 🎉 SOLUTION: Product Card Component
 * 
 * This is what your completed component should look like!
 * Let's break down what we did and why...
 */

// Product interface - defines the shape of our product data
interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  inStock: boolean;
  rating: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'})
export class AppComponent {
  // Our product catalog
  products: Product[] = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 79.99,
      description: 'Premium sound quality with active noise cancellation. Perfect for music lovers!',
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
      inStock: true,
      rating: 4.5
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: 199.99,
      description: 'Track your fitness, get notifications, and stay connected on the go.',
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
      inStock: true,
      rating: 4.8
    },
    {
      id: 3,
      name: 'Laptop Stand',
      price: 49.99,
      description: 'Ergonomic aluminum stand for better posture and productivity.',
      imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop',
      inStock: false,
      rating: 4.2
    },
    {
      id: 4,
      name: 'Mechanical Keyboard',
      price: 129.99,
      description: 'RGB backlit with tactile switches. A developer\'s dream!',
      imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop',
      inStock: true,
      rating: 4.9
    }
  ];

  // Shopping cart to store selected products
  cartItems: Product[] = [];

  /**
   * Add a product to the cart
   * This method gets called when user clicks "Add to Cart"
   */
  addToCart(product: Product): void {
    this.cartItems.push(product);
    console.log(`Added ${product.name} to cart! 🎉`);
  }

  /**
   * Calculate total price of all items in cart
   * Uses reduce() to sum up all product prices
   */
  getCartTotal(): number {
    return this.cartItems.reduce((total, item) => total + item.price, 0);
  }

  /**
   * Format price as currency
   * Converts number to USD format with 2 decimal places
   */
  formatPrice(price: number): string {
    return `$${price.toFixed(2)}`;
  }

  /**
   * Convert rating number to star emojis
   * Full stars for whole numbers, half star for decimals
   */
  getStars(rating: number): string {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    let stars = '⭐'.repeat(fullStars);
    if (hasHalfStar) {
      stars += '✨';
    }
    
    return stars;
  }
}

/**
 * 🎓 What We Learned:
 * 
 * 1. **Interfaces**: Define the structure of our data (Product interface)
 * 2. **Property Binding**: [src], [alt], [disabled], [class.disabled]
 * 3. **Event Binding**: (click) to handle user interactions
 * 4. **Interpolation**: {{ }} to display data in template
 * 5. **Structural Directives**: *ngFor to loop, *ngIf for conditional rendering
 * 6. **Methods**: Helper functions to format data and handle logic
 * 7. **Arrays**: Managing lists of products and cart items
 * 
 * 💡 Pro Tips:
 * - Always define interfaces for complex data structures
 * - Use meaningful method names (formatPrice, not fp)
 * - Keep template logic simple, move complex stuff to methods
 * - Add comments to explain "why", not just "what"
 * 
 * 🚀 Next Steps:
 * - Try adding a "Remove from Cart" feature
 * - Add quantity controls
 * - Implement a search/filter feature
 * - Add product categories
 */
