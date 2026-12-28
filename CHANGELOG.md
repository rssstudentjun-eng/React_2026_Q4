# Decision log — Mini-shop (Task 3)

## 2026-12-23 — State management library

- **Did:** Chose Redux Toolkit for the Mini-shop store.
- **Options considered:** Redux Toolkit and Zustand. Compared store structure, selective subscriptions, and testing. See Questions to weigh in `docs/state-management.md`.
- **Decision & justification:** I chose Redux Toolkit because I have more experience with it and prefer its structured approach and consistent architecture.
- **Concepts explained:** Both libraries support selective subscriptions. Redux Toolkit pairs with RTK Query for Task 4, and Zustand pairs with TanStack Query.
- **TODO:** Decide which data the store should hold, what a cart item should contain, and which values selectors should derive.
- **Skills used:** /log-decision

## 2026-12-23 — Product data source

- **Did:** Selected the catalog data source.
- **Options considered:** FakeStore API and local `products.json`. Compared initial requests, loading states, and network error handling.
- **Decision & justification:** I chose local `products.json` because it requires me to write less code.
- **Concepts explained:** A static JSON import makes products available at startup. Loading JSON with `fetch` is asynchronous even when the file is served locally.
- **TODO:** Decide how the cart will reference products.

## 2026-12-23 — Catalog and cart state

- **Did:** Defined the responsibilities of the catalog and the Redux store.
- **Options considered:** A single `cartSlice` or separate `productsSlice` and `cartSlice`. Considered product updates, actions, and subscriptions. See `docs/state-management.md`.
- **Decision & justification:** I chose to use only `cartSlice` because the products in `products.json` will stay unchanged. The cart can read names and prices from the catalog.
- **Concepts explained:** A selector can match a cart item to a catalog product by ID.
- **TODO:** Define the cart item fields and decide how to handle missing products after a reload.

## 2026-12-23 — Cart item collection

- **Did:** Chose how to organize cart items in Redux.
- **Options considered:** An array or an object keyed by product ID. Considered adding, removing, updating, and selecting individual items.
- **Decision & justification:** I chose an array for cart items. My reason is still to be recorded.
- **Concepts explained:** A selector can look up the quantity of a single product by ID.
- **TODO:** Record the reason for choosing an array.

## 2026-12-23 — Cart item fields and array rationale

- **Did:** Clarified the collection choice and revised the plan for product details in the cart.
- **Options considered:** Store a product ID and quantity or keep all product fields alongside the quantity. Considered how the cart gets names and prices after a reload.
- **Decision & justification:** I chose an array because I find it easier to work with. I also chose to keep all product fields in each cart item. The reason for keeping all fields is still open.
- **Concepts explained:** A saved product snapshot can retain an older price if the catalog changes.
- **TODO:** Explain why each cart item should include all product fields.

## 2026-12-23 — Confirmed cart item structure

- **Did:** Confirmed which fields each item in the cart array will contain.
- **Options considered:** A full product with quantity or a product ID with quantity. Compared storage size, catalog lookups, and how price changes affect saved items.
- **Decision & justification:** I kept my original choice of storing the full product and its quantity because the assignment does not prescribe a specific cart item structure.
- **Concepts explained:** A cart can retain the price at the time of selection or use the current catalog price.
- **TODO:** Define the product and cart item types.

## 2026-12-24 — Cart reducers and basic shop components

- **Did:** Added Redux Toolkit reducers to add and remove items, clear the cart, and change item quantities. Added the initial `Cart`, `CartItem`, `ShopItemsList`, and `ShopItem` components. The product list reads from `products.json`.
- **Options considered:** See the earlier entries on the state library and cart item structure.
- **Decision & justification:** Implemented the previously chosen Redux Toolkit cart structure, with full product data and a quantity in each array entry.
- **Concepts explained:** Adding the same product increases its existing quantity. Quantity stays at or above one, and a separate action removes the item.
- **TODO:** Add the cart summary with item count and total price.
- **Skills used:** /log-decision

## 2026-12-28 — Theme switching and cart totals

- **Did:** Added light and dark themes through `ThemeProvider` and a switch in `Header`. Connected the global stylesheet and applied the theme via a class on `App`. Added `CartSummary` to `Header` to show the total quantity and price. Updated the existing product-list test to render inside `ThemeProvider`, added `clsx` for theme button styles, and disabled the optional `@parcel/watcher` install script.
- **Options considered:** Calculate cart totals in the summary component or in Redux selectors. Place the summary inside `Cart` or in the shared header.
- **Decision & justification:** The current implementation calculates totals in `CartSummary` and renders it in `Header`. The reasons for that placement and for the Context versus Redux split are still open.
- **Concepts explained:** The total quantity sums the item quantities. The total price sums each unit price multiplied by its quantity. Both values are derived from the cart items.
- **TODO:** Record the Context versus Redux rationale, add accessible names to the theme buttons, and test theme switching and cart totals.
- **Skills used:** /log-decision

## 2026-12-28 — Context and Redux Toolkit rationale

- **Did:** Documented why the theme uses React Context and the cart uses Redux Toolkit in [README.md](./README.md#why-the-theme-uses-context-and-the-cart-uses-redux).
- **Options considered:** React Context and Redux Toolkit for shared state.
- **Decision & justification:** I used Context for the theme because it rarely changes and is shared across the app. The header and `App` can access it without passing props through intermediate components. I used Redux Toolkit for the cart because several components read or update it, and separate actions make additions, removals, and quantity changes easy to follow.
- **Concepts explained:** Product buttons dispatch cart actions, and `CartSummary` reads the cart through a selector to calculate total quantity and price.
- **Skills used:** /log-decision

## 2026-12-28 — Cart and theme persistence

- **Did:** Added `localStorage` persistence for cart items and the selected theme. Redux loads the cart as preloaded state and saves it through a store subscription. `ThemeProvider` reads the saved theme when it initializes and writes it from an effect when the theme changes.
- **Concepts explained:** Restoring both values during initialization lets the app use the saved cart and theme on the first render after a reload. The defaults are an empty cart and the light theme.
- **Skills used:** /log-decision

## 2026-12-28 — Unit tests for the cart and theme

- **Did:** Added Vitest and React Testing Library tests for cart updates and totals, adding the same product twice without creating a duplicate row, restoring cart items from `localStorage`, and switching between light and dark themes while saving the selection.
- **Concepts explained:** The reducer test checks the resulting cart state directly. The component tests check what the user sees after changing the cart or switching the theme.
- **Skills used:** /log-decision

## 2026-12-28 — Mini-shop UI styles

- **Did:** Added SCSS module styles for the header, cart summary, cart items and controls, and product list. Updated product cards to show prices and use product images as backgrounds.
- **Skills used:** /log-decision

## 2026-12-28 — End-to-end tests

- **Did:** Added Playwright E2E tests for adding a product to the cart, changing product quantity, restoring the cart after a page reload, and toggling the theme.
- **Options considered:** Tested the main user journeys as separate independent scenarios. Used a reload to verify persistence because the current application has no navigation between separate pages; kept the tests without extra page-object abstractions because the project is small.
- **Decision & justification:** I chose these scenarios because they cover the main user flows required by Task 3: cart interaction, Redux state updates reflected in the UI, `localStorage` persistence with Redux rehydration, and theme changes through React Context. Separate tests make failures easier to identify and allow independent execution.
- **Concepts explained:** E2E tests verify user-visible behavior in the browser across the UI and application state layers, rather than testing Redux or Context implementation details directly.
- **TODO:** Keep the E2E suite deterministic and run it against the built application before submission.
- **Skills used:** /log-decision
