// Day 1 - Exercise 1: TypeScript Basics - STARTER
import { Component } from '@angular/core';

// TODO: Create BlogPost interface with:
// - id (number)
// - title (string)
// - content (string)
// - author (string)
// - publishedDate (Date)
// - tags (array of strings)
// - isPublished (boolean)

interface BlogPost {
  // Your code here
}

// TODO: Create createBlogPost function
function createBlogPost(
  title?: string,
  content?: string,
  author?: string
): BlogPost {
  // Your implementation
  return {} as BlogPost;
}

// TODO: Create publishPost function
function publishPost(post: BlogPost): BlogPost {
  // Your implementation
  return post;
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'})
export class AppComponent {
  testResults = 'Click "Run Tests" to test your implementation';

  runTests() {
    try {
      // Test your implementation
      const post = createBlogPost(
        'My First Post',
        'This is the content',
        'John Doe'
      );

      const published = publishPost(post);

      this.testResults = `
Test 1: Create Post
${JSON.stringify(post, null, 2)}

Test 2: Publish Post
${JSON.stringify(published, null, 2)}

✅ All tests passed!
      `;
    } catch (error) {
      this.testResults = `❌ Error: ${error}`;
    }
  }
}
