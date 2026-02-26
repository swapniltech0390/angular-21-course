# Course Structure Documentation

## Overview

This Nx monorepo contains a complete Angular 21 course with 15 days of content, organized for easy navigation, execution, and maintenance.

## Directory Structure

### `/apps` - Exercise Applications

Each exercise is a standalone Angular application organized by day.

**Folder Structure**: `apps/day-{XX}/exercise-{XX}[-solution]`

Examples:
- `apps/day-01/exercise-01/` - Starter code
- `apps/day-01/exercise-01-solution/` - Complete solution

**Structure per day**:
```
apps/day-01/
├── exercise-01/
│   ├── src/
│   │   ├── app/
│   │   │   ├── app.component.ts
│   │   │   ├── app.component.html
│   │   │   ├── app.component.css
│   │   │   └── app.config.ts
│   │   ├── index.html
│   │   └── main.ts
│   ├── project.json
│   └── tsconfig.app.json
├── exercise-01-solution/
│   └── ... (same structure)
├── exercise-02/
├── exercise-02-solution/
├── exercise-03/
└── exercise-03-solution/
```

### `/libs` - Shared Libraries

Reusable code shared across exercises.

#### `libs/shared/ui`
Shared UI components (buttons, cards, modals, etc.)

#### `libs/shared/data-access`
Shared services, models, and API clients

#### `libs/shared/utils`
Utility functions, pipes, directives

**Structure**:
```
libs/shared/ui/
├── src/
│   ├── lib/
│   │   ├── button/
│   │   ├── card/
│   │   └── modal/
│   └── index.ts
├── project.json
└── tsconfig.lib.json
```

### `/docs` - Course Documentation

All course content, organized by day.

**Structure per day**:
```
docs/day-01/
├── README.md              # Day overview
├── lecture-notes.md       # Comprehensive content (30-40 pages)
├── exercises.md           # Exercise descriptions
├── solutions.md           # Detailed solutions
├── qa.md                  # Q&A (15-20 pairs)
└── video-script.md        # Full video scripts
```

### `/docs/resources` - Shared Resources

```
docs/resources/
├── setup-guide.md
├── official-docs.md
├── troubleshooting.md
└── glossary.md
```

## Exercise Organization

### Day Structure

Each day has 3 exercises (reduced from 6 for efficiency):
- Exercise 1: Basic concept
- Exercise 2: Intermediate application
- Exercise 3: Advanced/real-world scenario

### Starter vs Solution

**Starter Apps**:
- Contain TODO comments
- Basic structure provided
- Students fill in implementation

**Solution Apps**:
- Complete, working code
- Detailed comments
- Best practices demonstrated

## Running Exercises

### Single Exercise
```bash
# From workspace root
nx serve day-01-exercise-01

# Or navigate to day folder
cd apps/day-01/exercise-01
nx serve
```

### All Exercises for a Day
```bash
nx run-many --target=serve --projects=day-01-*
```

### Build for Production
```bash
nx build day-01-exercise-01 --configuration=production
```

## Documentation Organization

### Lecture Notes Structure

Each `lecture-notes.md` follows this structure:
1. Introduction
2. Core Concepts
3. Code Examples
4. Practical Applications
5. Best Practices
6. Common Mistakes
7. Summary

**Length**: 30-40 pages (reduced from 50 for efficiency)

### Exercise Documentation

**exercises.md** contains:
- Exercise description
- Requirements
- Starter code location
- Hints
- Expected outcome

**solutions.md** contains:
- Complete solution
- Step-by-step explanation
- Alternative approaches
- Best practices

### Q&A Documentation

**qa.md** contains:
- 15-20 Q&A pairs (reduced from 20-25)
- Conceptual questions
- Technical questions
- Troubleshooting questions

### Video Scripts

**video-script.md** contains:
- Full-length scripts (maintained for quality)
- Timestamps
- Code examples
- Visual cues
- Recording notes

## Shared Libraries Usage

### Importing Shared Code

```typescript
// Import from shared UI
import { ButtonComponent } from '@course/shared/ui';

// Import from shared data-access
import { UserService } from '@course/shared/data-access';

// Import from shared utils
import { formatDate } from '@course/shared/utils';
```

### Adding to Shared Libraries

```bash
# Generate component in shared UI
nx generate @nx/angular:component button --project=shared-ui

# Generate service in shared data-access
nx generate @nx/angular:service user --project=shared-data-access

# Generate utility in shared utils
nx generate @nx/angular:pipe format-date --project=shared-utils
```

## Nx Commands Reference

### Development
```bash
# Serve app
nx serve <app-name>

# Serve with port
nx serve <app-name> --port=4201

# Serve all day apps
nx run-many --target=serve --projects=day-XX-*
```

### Building
```bash
# Build single app
nx build <app-name>

# Build all apps
nx run-many --target=build --all

# Production build
nx build <app-name> --configuration=production
```

### Testing
```bash
# Test single app
nx test <app-name>

# Test all apps
nx run-many --target=test --all

# Test with coverage
nx test <app-name> --coverage
```

### Linting
```bash
# Lint single app
nx lint <app-name>

# Lint all
nx run-many --target=lint --all

# Fix linting issues
nx lint <app-name> --fix
```

### Code Generation
```bash
# Generate new app
nx generate @nx/angular:application day-XX-exercise-XX

# Generate component
nx generate @nx/angular:component my-component --project=<app-name>

# Generate service
nx generate @nx/angular:service my-service --project=<app-name>
```

## Maintenance Guidelines

### Adding New Day

1. Create documentation folder:
   ```bash
   mkdir -p docs/day-XX
   ```

2. Create documentation files:
   - README.md
   - lecture-notes.md
   - exercises.md
   - solutions.md
   - qa.md
   - video-script.md

3. Create exercise app folders:
   ```bash
   mkdir -p apps/day-XX/exercise-01
   mkdir -p apps/day-XX/exercise-01-solution
   mkdir -p apps/day-XX/exercise-02
   mkdir -p apps/day-XX/exercise-02-solution
   mkdir -p apps/day-XX/exercise-03
   mkdir -p apps/day-XX/exercise-03-solution
   ```

4. Copy template apps from day-01 and customize

5. Update main README.md

### Updating Existing Content

1. **Documentation**: Edit files in `docs/day-XX/`
2. **Code**: Edit files in `apps/day-XX-exercise-XX/`
3. **Shared Code**: Edit files in `libs/shared/`

### Best Practices

1. **Consistent Naming**: Follow naming conventions
2. **Documentation**: Keep docs in sync with code
3. **Testing**: Add tests for all exercises
4. **Comments**: Add helpful comments in code
5. **README**: Update main README when adding content

## File Naming Conventions

### Applications
- `apps/day-{XX}/exercise-{XX}/` - Starter
- `apps/day-{XX}/exercise-{XX}-solution/` - Solution

### Documentation
- `README.md` - Overview
- `lecture-notes.md` - Content
- `exercises.md` - Exercise descriptions
- `solutions.md` - Solutions
- `qa.md` - Q&A
- `video-script.md` - Video scripts

### Components
- `my-component.component.ts`
- `my-component.component.html`
- `my-component.component.css`
- `my-component.component.spec.ts`

## Extensibility

### Adding New Features

The structure supports:
- ✅ Adding new days
- ✅ Adding more exercises per day
- ✅ Adding shared libraries
- ✅ Adding new documentation sections
- ✅ Adding video content
- ✅ Adding interactive demos

### Future Enhancements

Planned additions:
- Interactive code playgrounds
- Video hosting integration
- Progress tracking
- Certification system
- Community forum integration

---

**Maintained by**: Course Team  
**Last Updated**: 2024  
**Version**: 1.0.0
