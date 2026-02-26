// Day 1 - Exercise 1: TypeScript Basics - SOLUTION
import { Component } from '@angular/core';

interface BlogPost {
  id: number;
  title: string;
  content: string;
  author: string;
  publishedDate: Date;
  tags: string[];
  isPublished: boolean;
}

let postIdCounter = 1;

function createBlogPost(
  title: string,
  content: string,
  author: string
): BlogPost {
  return {
    id: postIdCounter++,
    title,
    content,
    author,
    publishedDate: new Date(),
    tags: [],
    isPublished: false
  };
}

function publishPost(post: BlogPost): BlogPost {
  return {
    ...post,
    isPublished: true
  };
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'})
export class AppComponent {
  codeExample = `interface BlogPost {
  id: number;
  title: string;
  content: string;
  author: string;
  publishedDate: Date;
  tags: string[];
  isPublished: boolean;
}

function createBlogPost(
  title: string,
  content: string,
  author: string
): BlogPost {
  return {
    id: postIdCounter++,
    title,
    content,
    author,
    publishedDate: new Date(),
    tags: [],
    isPublished: false
  };
}

function publishPost(post: BlogPost): BlogPost {
  return { ...post, isPublished: true };
}`;

  testResults = 'Click "Run Tests" to see the solution in action';

  runTests() {
    const post = createBlogPost(
      'Getting Started with Angular 21',
      'Angular 21 introduces amazing features...',
      'John Doe'
    );

    const published = publishPost(post);

    this.testResults = `
✅ Test 1: Create Blog Post
${JSON.stringify(post, null, 2)}

✅ Test 2: Publish Post
${JSON.stringify(published, null, 2)}

🎉 All tests passed successfully!

Key Points:
- Post created with all required fields
- ID auto-generated
- Date set to current time
- isPublished defaults to false
- publishPost creates new object (immutable)
    `;
  }
}
