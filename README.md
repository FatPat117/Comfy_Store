# Comfy Store

React storefront built with Vite, React Router, TanStack Query and Redux Toolkit. The [Axios client](src/utils/index.js) points to `https://strapi-store-server.onrender.com/api`. Catalog, login and orders depend on that external service.

## Run locally

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Use `npm run build` and `npm run preview` for the production bundle. The API URL is set in source. Use an isolated API for tests that create users or submit orders.

## Try the catalog

1. Open `/products?order=low`, then `/products?order=high`. The [filter form](src/components/Filters.jsx) writes URL parameters. The [loader](src/pages/Products.jsx) includes search, category, company, order, price, shipping and page in the query key.
2. Switch between list and grid. [ProductsContainer](src/components/ProductsContainer.jsx) keeps the layout in component state. Both views use the loaded result.
3. Add a product and open `/cart`. The [cart reducer](src/features/cart.js) persists the cart in local storage. For a subtotal of 2,000 cents, tax is 200 and shipping is 500, yielding $27.00.
4. [CheckoutForm](src/components/CheckoutForm.jsx) posts to `/orders` and redirects to the orders page after success.

See [App.jsx](src/App.jsx) for routes and [store.js](src/store.js) for state configuration.
