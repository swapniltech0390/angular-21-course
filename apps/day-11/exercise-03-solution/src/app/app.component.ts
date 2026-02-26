import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * 🎉 SOLUTION: Interactive Counter
 * 
 * Here's how to build a fully interactive counter!
 * Let's break down each part...
 */

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'})
export class AppComponent {
  // Current count value
  count: number = 0;
  
  // BONUS: Track history of changes
  history: number[] = [];

  /**
   * Increment count by 1
   * Also adds to history for tracking
   */
  increment(): void {
    this.count++;
    this.addToHistory(this.count);
  }

  /**
   * Decrement count by 1
   * Also adds to history for tracking
   */
  decrement(): void {
    this.count--;
    this.addToHistory(this.count);
  }

  /**
   * Reset count back to 0
   * Clears history as well
   */
  reset(): void {
    this.count = 0;
    this.history = [];
  }

  /**
   * BONUS: Increment by a custom amount
   * Useful for larger jumps
   */
  incrementBy(amount: number): void {
    this.count += amount;
    this.addToHistory(this.count);
  }

  /**
   * BONUS: Decrement by a custom amount
   * Useful for larger jumps
   */
  decrementBy(amount: number): void {
    this.count -= amount;
    this.addToHistory(this.count);
  }

  /**
   * Get appropriate message based on count value
   * Returns different encouraging messages
   */
  getMessage(): string {
    if (this.count === 0) {
      return "Perfect balance! ⚖️";
    } else if (this.count > 0 && this.count <= 10) {
      return "Going up! 🚀";
    } else if (this.count > 10) {
      return "Wow, that's high! 🎈";
    } else if (this.count < 0 && this.count >= -10) {
      return "Going down! 📉";
    } else {
      return "That's pretty low! 🌊";
    }
  }

  /**
   * BONUS: Add current count to history
   * Keeps track of all changes
   */
  private addToHistory(value: number): void {
    this.history.push(value);
  }

  /**
   * BONUS: Get last 5 history items
   * Prevents UI from getting too crowded
   */
  getRecentHistory(): number[] {
    return this.history.slice(-5);
  }
}

/**
 * 🎓 What We Learned:
 * 
 * 1. **Event Binding**: (click)="methodName()" to handle user interactions
 * 2. **Class Properties**: Store state in component properties
 * 3. **Methods**: Create functions to modify state
 * 4. **Conditional Classes**: [class.positive]="count > 0" for dynamic styling
 * 5. **Interpolation**: {{ count }} to display values
 * 6. **Method Calls in Template**: {{ getMessage() }} for dynamic content
 * 7. **Animations**: CSS transitions and keyframes for smooth effects
 * 
 * 💡 Key Concepts:
 * 
 * **State Management**:
 * - Component properties hold the current state
 * - Methods modify the state
 * - Template reacts to state changes automatically
 * 
 * **Event Flow**:
 * 1. User clicks button
 * 2. Event binding calls method
 * 3. Method updates property
 * 4. Angular detects change
 * 5. Template re-renders with new value
 * 
 * **Conditional Styling**:
 * - [class.className]="condition" adds class when true
 * - Can have multiple conditional classes
 * - Great for visual feedback
 * 
 * 🚀 Enhancement Ideas:
 * - Add keyboard shortcuts (arrow keys)
 * - Persist count to localStorage
 * - Add undo/redo functionality
 * - Create a goal system (reach 100!)
 * - Add animations for each change
 * - Make it a game (click as fast as you can!)
 * 
 * 💪 You Did It!
 * You've built a fully interactive component with state management,
 * event handling, and dynamic styling. That's the foundation of
 * every Angular app!
 */
