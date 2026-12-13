# Git and deployment

Run these in the project folder. Review each part before you commit it, so you can explain it.
Commit times will be the times you actually run the commands. Some early commits will not build
on their own because App.jsx arrives later.

```bash
git init
git add package.json package-lock.json vite.config.js eslint.config.js index.html .gitignore public/favicon.svg
git commit -m "Initial React project setup"
git add src/assets screenshots src/index.css
git commit -m "Create project folder structure and base styles"
git add src/services
git commit -m "Integrate Fake Store API"
git add src/hooks/useFetch.js src/hooks/useProducts.js
git commit -m "Implement product fetching with hooks"
git add src/components/ProductCard.jsx src/components/Rating.jsx src/components/Loader.jsx src/components/ErrorMessage.jsx src/utils
git commit -m "Build reusable product components"
git add src/components/SearchBar.jsx src/components/CategoryFilter.jsx
git commit -m "Add search and category filtering"
git add src/components/SortFilter.jsx
git commit -m "Add price sorting control"
git add src/pages/Home.jsx
git commit -m "Create product listing page"
git add src/pages/ProductDetails.jsx
git commit -m "Create product details page"
git add src/context src/hooks/useCart.js src/components/AddToCartButton.jsx
git commit -m "Implement cart with Context API and persistence"
git add src/pages/Cart.jsx src/components/CartItem.jsx
git commit -m "Add cart page with quantity and remove controls"
git add src/App.jsx src/main.jsx src/components/Navbar.jsx src/components/Footer.jsx src/pages/NotFound.jsx
git commit -m "Implement routing, navbar, footer and 404 page"
git add README.md GIT_AND_DEPLOY.md HOW_TO_RUN.txt START.bat vercel.json public/_redirects
git commit -m "Add documentation and deployment config"
git status
```

## Push to GitHub
Create an empty **public** repository named `ecommerce-storefront-react`, then:

```bash
git branch -M main
git remote add origin https://github.com/<your-username>/ecommerce-storefront-react.git
git push -u origin main
```

## Deploy
**Vercel:** Add New Project → import the repository → Framework "Vite" → Deploy.

**Netlify:** Add new site → Import from Git → build command `npm run build`, publish directory `dist`.

`vercel.json` and `public/_redirects` make refreshing `/cart` or `/product/1` work.

## Screenshots
Save `desktop.png` and `mobile.png` (use browser DevTools device mode) in `screenshots/`, add the live link in README.md, then:

```bash
git add screenshots README.md
git commit -m "Add screenshots and live link"
git push
```
