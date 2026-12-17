# Decision log — Character Catalog (Task 2)

## 2026-12-17 — Router and catalog URL state

- **Did:** Chose the router, its mode, and how search and pagination will be represented in the URL.
- **Options considered:** React Router and TanStack Router, declarative and data modes in React Router, and query parameters versus path segments for catalog state. See Getting Started, URL values, and Hooks in `docs/router.md`.
- **Decision & justification:** I chose React Router in declarative mode because I find it intuitive to see the layout, catalog, and nested detail routes in one JSX tree. I'll use `useSearchParams` for search and pagination and parse both values in one shared validation function. TanStack Router can type these parameters at the route level, but for this project a shared validator and a declarative route schema are sufficient.
- **Concepts explained:** URL parameters let a shared link reproduce the catalog's search and page.
- **TODO:** Define the detail route path and the rules for missing or invalid query values before wiring the catalog.
- **Skills used:** /log-decision

## 2026-12-17 — Basic routing and navigation

- **Did:** Set up declarative React Router routes with `BrowserRouter` and a shared `App` layout. Added an `Outlet`, a `Header` with navigation links, and starter pages for Catalog (`/`) and About (`/about`).
- **Options considered:** See the router and URL state entry above.
- **Decision & justification:** Implemented the previously chosen declarative layout so the shared layout and its child routes are visible in one JSX tree.
- **Concepts explained:** `Outlet` renders the matched child route inside the shared layout.
- **TODO:** Add the character detail route and the 404 page.
- **Skills used:** /log-decision
