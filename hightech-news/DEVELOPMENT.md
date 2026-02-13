# HighTech News - Development Guide

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
ng serve
```

### 3. Open in Browser
Navigate to `http://localhost:4200`

---

## 📁 Key Files to Edit

### Adding New Components
```bash
# Generate new component
ng generate component features/new-feature/my-component

# Files created:
# - my-component.ts (logic)
# - my-component.html (template)
# - my-component.css (styles)
# - my-component.spec.ts (tests)
```

### Adding New Routes
**File:** `src/app/app-routing.module.ts`

```typescript
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'new-page', component: NewPageComponent },
];
```

### Modify NewsService
**File:** `src/app/core/services/news.service.ts`

Add new methods for API calls:
```typescript
getNewsByTag(tag: string): Observable<News[]> {
  return this.http.get<News[]>(`${this.apiUrl}?tag=${tag}`);
}
```

### Update Mock Data
**File:** `src/assets/data/news.json`

Add/update article entries:
```json
{
  "id": "11",
  "title": "New Article Title",
  "description": "Article description",
  ...
}
```

---

## 🎨 Styling Guidelines

### Component CSS Structure
```css
/* Container/Parent Styles */
.component-container {
  display: flex;
  gap: 20px;
}

/* Child Elements */
.component-element {
  flex: 1;
  padding: 20px;
}

/* Hover States */
.component-element:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

/* Responsive */
@media (max-width: 768px) {
  .component-container {
    flex-direction: column;
  }
}
```

### Color Palette
- Primary Gradient: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- Background: `#f5f5f5`
- Text Primary: `#333`
- Text Secondary: `#666`
- Borders: `#e0e0e0`
- Error: `#c33`

---

## 🔧 Configuration Files

### Angular Configuration
**File:** `angular.json`

### TypeScript Configuration
**File:** `tsconfig.json`

### Build Configuration
**File:** `.angular-cli.json` or `angular.json`

---

## 📊 Component Checklist

When creating new components:

- [ ] Create `.ts` file with proper typing
- [ ] Create `.html` file with template
- [ ] Create `.css` file with styles
- [ ] Add `@Component` decorator with selector, template, styles
- [ ] Implement `OnInit` if needed
- [ ] Implement `OnDestroy` for cleanup
- [ ] Add JSDoc comments for methods
- [ ] Add error handling
- [ ] Make responsive
- [ ] Test locally

---

## 🧪 Testing Commands

```bash
# Run unit tests
ng test

# Run tests with coverage
ng test --code-coverage

# Run e2e tests
ng e2e

# Build and test
ng build && npm test
```

---

## 🔍 Debugging

### Browser DevTools
1. Open Chrome DevTools (F12)
2. Go to "Sources" tab
3. Find your TypeScript files (under webpack:// folder)
4. Set breakpoints and debug

### Angular DevTools
1. Install Angular DevTools browser extension
2. Open DevTools → Angular tab
3. Inspect component tree
4. View component properties

---

## 📦 Package Management

### Install New Package
```bash
npm install package-name
```

### Update All Packages
```bash
npm update
```

### Uninstall Package
```bash
npm uninstall package-name
```

---

## 🚀 Deployment Checklist

Before deploying:

- [ ] Run `ng build --configuration production`
- [ ] Test production build: `ng serve --configuration production`
- [ ] Check bundle sizes
- [ ] Verify all routes work
- [ ] Test on mobile devices
- [ ] Check performance metrics
- [ ] Review console for errors
- [ ] Verify API endpoints
- [ ] Check environment variables

---

## 🆘 Common Issues

### Issue: Module not found
**Solution:** 
- Check import path spelling
- Verify file exists at that location
- Run `npm install` again

### Issue: Port 4200 already in use
**Solution:**
```bash
ng serve --port 4300
```

### Issue: Build fails
**Solution:**
```bash
rm -rf node_modules dist
npm install
ng build
```

---

## 📞 Development Tips

1. Use Angular DevTools for debugging
2. Keep components small and focused
3. Use meaningful variable names
4. Add comments for complex logic
5. Test as you code
6. Follow Angular style guide
7. Use TypeScript strict mode
8. Handle errors gracefully
9. Keep CSS organized
10. Use Git for version control

---

**Happy Coding! 🎉**
