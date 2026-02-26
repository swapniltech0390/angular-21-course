import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * 🎯 Exercise 3: Interactive Counter
 * 
 * Time to build something interactive! You're going to create a counter app
 * that responds to user clicks. Think of it like a tally counter, but cooler! 😎
 * 
 * 🎓 What You'll Practice:
 * - Event binding with (click)
 * - Class properties to store state
 * - Methods to update data
 * - Conditional styling with [class]
 * - String interpolation
 * 
 * 🎯 Your Mission:
 * Create a counter that can:
 * 1. Increment (go up by 1)
 * 2. Decrement (go down by 1)
 * 3. Reset to 0
 * 4. Show different colors based on value (positive = green, negative = red, zero = gray)
 * 5. Display a message based on the count
 * 
 * 💡 Hints:
 * - You'll need a property to store the current count
 * - Create methods for increment(), decrement(), and reset()
 * - Use [class.positive], [class.negative] for conditional styling
 * - Use *ngIf or ternary operators for conditional messages
 * 
 * 🚀 Bonus Challenges:
 * - Add buttons to increment/decrement by 5 or 10
 * - Add a history of all changes
 * - Prevent going below 0 (or above 100)
 * - Add sound effects (just kidding... unless? 🔊)
 */

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'})
export class AppComponent {
  // TODO: Add a property to store the current count
  // Hint: count: number = 0;
  
  // TODO: Create an increment method
  // This should increase count by 1
  
  // TODO: Create a decrement method
  // This should decrease count by 1
  
  // TODO: Create a reset method
  // This should set count back to 0
  
  // TODO: Create a method to get the appropriate message
  // Return different messages based on count value
  // Examples:
  // - count === 0: "Perfect balance! ⚖️"
  // - count > 0: "Going up! 🚀"
  // - count < 0: "Going down! 📉"
  
  // 🚀 BONUS: Create methods for larger increments
  // incrementBy(amount: number) { ... }
  // decrementBy(amount: number) { ... }
}

/**
 * 📚 Need Help? Here's the approach:
 * 
 * 1. Start by adding the count property
 * 2. Create the three basic methods (increment, decrement, reset)
 * 3. Wire up the buttons using (click)="methodName()"
 * 4. Display the count using {{ count }}
 * 5. Add conditional classes using [class.positive]="count > 0"
 * 6. Create a getMessage() method and display it
 * 
 * 💡 Remember:
 * - Methods need parentheses: increment() not increment
 * - Event binding uses parentheses: (click)
 * - Property binding uses square brackets: [class.positive]
 * - Interpolation uses double curly braces: {{ count }}
 * 
 * You got this! 💪
 */
