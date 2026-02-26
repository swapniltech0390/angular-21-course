# Getting Started - Angular 21 Nx Course 🚀

Welcome! This guide will help you run the Angular applications in this course.

---

## 📋 Prerequisites

Before you start, make sure you have:

- **Node.js**: Version 18.19 or higher
- **npm**: Version 9 or higher (comes with Node.js)
- **Code Editor**: VS Code recommended

### Check Your Versions

```bash
node --version   # Should be 18.19+
npm --version    # Should be 9+
```

---

## 🔧 Installation

### 1. Navigate to the Course Directory

```bash
cd angular-21-course
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages (Angular, Nx, TypeScript, etc.). It may take a few minutes.

---

## 🚀 Running Applications

### Method 1: Using Nx Serve (Recommended)

Run any exercise using the Nx CLI:

```bash
# Run Day 1, Exercise 1 (Starter)
npx nx serve day-01-exercise-01

# Run Day 1, Exercise 1 (Solution)
npx nx serve day-01-exercise-01-solution

# Run Day 2, Exercise 2
npx nx serve day-02-exercise-02

# Run Day 5, Exercise 3 (Solution)
npx nx serve day-05-exercise-03-solution
```

The application will open at: **http://localhost:4201**

### Method 2: Using npm Scripts

```bash
# Run all Day 1 exercises
npm run serve:day-01

# Run all Day 2 exercises
npm run serve:day-02
```

### Method 3: Specify Custom Port

```bash
# Run on port 4300
npx nx serve day-01-exercise-01 --port=4300

# Run on port 5000
npx nx serve day-03-exercise-02 --port=5000
```

---

## 📁 Project Naming Convention

### Starter Apps
Format: `day-{XX}-exercise-{XX}`

Examples:
- `day-01-exercise-01` - Day 1, Exercise 1 (Starter)
- `day-05-exercise-02` - Day 5, Exercise 2 (Starter)
- `day-15-exercise-03` - Day 15, Exercise 3 (Starter)

### Solution Apps
Format: `day-{XX}-exercise-{XX}-solution`

Examples:
- `day-01-exercise-01-solution` - Day 1, Exercise 1 (Solution)
- `day-05-exercise-02-solution` - Day 5, Exercise 2 (Solution)
- `day-15-exercise-03-solution` - Day 15, Exercise 3 (Solution)

---

## 🎯 Quick Start Examples

### Day 1: TypeScript & Components

```bash
# Exercise 1: TypeScript Basics (Starter)
npx nx serve day-01-exercise-01

# Exercise 1: TypeScript Basics (Solution)
npx nx serve day-01-exercise-01-solution

# Exercise 2: Product Card (Starter)
npx nx serve day-01-exercise-02

# Exercise 3: Counter (Starter)
npx nx serve day-01-exercise-03
```

### Day 2: Signals & Reactivity

```bash
# Exercise 1: Counter with Signals
npx nx serve day-02-exercise-01

# Exercise 2: Shopping Cart
npx nx serve day-02-exercise-02

# Exercise 3: Todo List
npx nx serve day-02-exercise-03
```

### Day 5: Styling & CSS

```bash
# Exercise 1: Themed Button
npx nx serve day-05-exercise-01

# Exercise 2: Animated Card
npx nx serve day-05-exercise-02

# Exercise 3: Responsive Dashboard
npx nx serve day-05-exercise-03
```

---

## 🛠️ Building Applications

### Build for Production

```bash
# Build a specific app
npx nx build day-01-exercise-01

# Build with production configuration
npx nx build day-01-exercise-01 --configuration=production

# Build all apps
npm run build:all
```

Built files will be in: `dist/apps/day-XX-exercise-XX/`

---

## 🧪 Testing Applications

### Run Tests

```bash
# Test a specific app
npx nx test day-01-exercise-01

# Test all apps
npm run test:all

# Test with coverage
npx nx test day-01-exercise-01 --coverage
```

---

## 🔍 Linting

### Check Code Quality

```bash
# Lint a specific app
npx nx lint day-01-exercise-01

# Lint all apps
npm run lint:all

# Auto-fix linting issues
npx nx lint day-01-exercise-01 --fix
```

---

## 📊 Nx Commands Reference

### View Project Information

```bash
# Show project details
npx nx show project day-01-exercise-01

# List all projects
npx nx show projects

# View dependency graph
npx nx graph
```

### Run Multiple Projects

```bash
# Run all Day 1 projects
npx nx run-many --target=serve --projects=day-01-*

# Build all projects
npx nx run-many --target=build --all

# Test all projects
npx nx run-many --target=test --all
```

---

## 🌐 Default Ports

Each exercise is configured with a unique port:

| Exercise | Port |
|----------|------|
| day-01-exercise-01 | 4201 |
| day-01-exercise-02 | 4202 |
| day-01-exercise-03 | 4203 |
| day-01-exercise-01-solution | 4204 |
| day-01-exercise-02-solution | 4205 |
| day-01-exercise-03-solution | 4206 |
| day-02-exercise-01 | 4207 |
| ... | ... |

---

## 🐛 Troubleshooting

### Port Already in Use

If you see "Port 4201 is already in use":

```bash
# Use a different port
npx nx serve day-01-exercise-01 --port=4300

# Or stop the running process and try again
```

### Module Not Found

If you see module errors:

```bash
# Clear Nx cache
npx nx reset

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

If you encounter build errors:

```bash
# Clear cache and rebuild
npx nx reset
npx nx build day-01-exercise-01 --skip-nx-cache
```

---

## 📚 Learning Path

### Recommended Order

1. **Start with Day 1, Exercise 1**
   ```bash
   npx nx serve day-01-exercise-01
   ```

2. **Try to complete the exercise**
   - Read the instructions in the browser
   - Write your code
   - Test your implementation

3. **Check the solution**
   ```bash
   npx nx serve day-01-exercise-01-solution
   ```

4. **Move to the next exercise**
   ```bash
   npx nx serve day-01-exercise-02
   ```

5. **Continue through all days**

---

## 💡 Tips

### Development Workflow

1. **Read Documentation First**
   - Check `docs/day-XX/README.md` for overview
   - Read `docs/day-XX/lecture-notes.md` for concepts
   - Review `docs/day-XX/exercises.md` for requirements

2. **Run Starter App**
   ```bash
   npx nx serve day-XX-exercise-XX
   ```

3. **Code in Your Editor**
   - Open `apps/day-XX/exercise-XX/src/app/`
   - Edit TypeScript, HTML, and SCSS files
   - Changes auto-reload in browser

4. **Check Solution When Stuck**
   ```bash
   npx nx serve day-XX-exercise-XX-solution
   ```

5. **Review Q&A**
   - Check `docs/day-XX/qa.md` for common questions

### Hot Reload

The dev server supports hot reload:
- Save any file
- Browser automatically refreshes
- See changes instantly

### Multiple Apps

Run multiple apps simultaneously:
```bash
# Terminal 1
npx nx serve day-01-exercise-01 --port=4201

# Terminal 2
npx nx serve day-01-exercise-01-solution --port=4202
```

Compare starter and solution side-by-side!

---

## 🎓 Course Structure

```
angular-21-course/
├── apps/                   # All exercise applications
│   ├── day-01/
│   │   ├── exercise-01/    # Starter
│   │   ├── exercise-01-solution/
│   │   ├── exercise-02/
│   │   └── ...
│   └── day-02/ ... day-15/
├── docs/                   # Course documentation
│   ├── day-01/
│   │   ├── README.md
│   │   ├── lecture-notes.md
│   │   ├── exercises.md
│   │   └── ...
│   └── day-02/ ... day-15/
└── node_modules/           # Dependencies
```

---

## 🚀 Quick Reference Card

```bash
# Install
npm install

# Run starter
npx nx serve day-01-exercise-01

# Run solution
npx nx serve day-01-exercise-01-solution

# Custom port
npx nx serve day-01-exercise-01 --port=4300

# Build
npx nx build day-01-exercise-01

# Test
npx nx test day-01-exercise-01

# Lint
npx nx lint day-01-exercise-01

# View all projects
npx nx show projects

# Clear cache
npx nx reset
```

---

## 📞 Need Help?

1. **Check Documentation**: `docs/day-XX/`
2. **Review Q&A**: `docs/day-XX/qa.md`
3. **Check Solutions**: Run solution apps
4. **Nx Documentation**: https://nx.dev
5. **Angular Documentation**: https://angular.dev

---

## ✅ Verification

Test your setup:

```bash
# 1. Check Node version
node --version

# 2. Install dependencies
npm install

# 3. Run first exercise
npx nx serve day-01-exercise-01

# 4. Open browser
# Navigate to: http://localhost:4201

# 5. You should see the exercise page!
```

---

**Ready to start learning Angular 21?** 🎉

Run your first exercise:
```bash
npx nx serve day-01-exercise-01
```

Then open http://localhost:4201 in your browser!

Happy coding! 💻✨
