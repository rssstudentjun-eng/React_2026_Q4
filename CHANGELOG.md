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

## 2026-12-18 — Character list and URL-driven pagination

- **Did:** Added the Rick and Morty API request and the `useCharacters` hook. Built out `Catalog` and added `CharacterList` and `CharacterItem` to display character names. The catalog reads `page` through `useSearchParams`, replaces missing or invalid page values with page 1, and updates the URL when Next is clicked.
- **Options considered:** See the earlier router and URL state entry for the choice between query parameters and path segments.
- **Decision & justification:** Implemented the previously chosen URL-driven pagination so a shared link can reopen the same catalog page.
- **Concepts explained:** The URL supplies the page number, and `useCharacters` fetches that page and ignores stale responses after the effect is cleaned up.
- **TODO:** Connect character search to URL parameters and complete the pagination controls.
- **Skills used:** /log-decision

## 2026-12-18 — Pagination controls and loading indicator

- **Did:** Added Previous and Next controls that update `page` in the URL. Disabled the controls at the first and last pages, and added a loading indicator while the selected page is being fetched.
- **Options considered:** Place `Pagination` beside the catalog page or group it with the character UI in `views/characters`.
- **Decision & justification:** I placed `Pagination` in `views/characters/pagination` so it sits next to `CharacterList` and `CharacterItem`.
- **Concepts explained:** Pagination preserves the other query parameters when it changes `page`. The catalog displays the loading state while the request is pending.
- **TODO:** Connect search by character name to the URL.
- **Skills used:** /log-decision

## 2026-12-18 — Character links and nested detail route

- **Did:** Made character items link to `/character/:id`, added an `Outlet` inside `Catalog`, and added a `CharacterDetails` placeholder that displays the selected ID.
- **Options considered:** See the earlier router and catalog URL state entry.
- **Decision & justification:** Implemented the previously chosen nested layout. Character links preserve the current query string, which keeps the catalog page in the URL when a detail route opens.
- **Concepts explained:** The catalog stays mounted while its `Outlet` renders the matched detail route. `useParams` reads the selected character ID from the path.
- **TODO:** Fetch and display character details, handle loading and errors, and add a close control that preserves the catalog query.
- **Skills used:** /log-decision

## 2026-12-21 — Character details, SCSS, and search input

- **Did:** Added Sass as a development dependency and an SCSS module for the character card. `CharacterDetails` now fetches the selected character by ID, shows a loading message, and displays the character's name, species, and image. The close link preserves the catalog query string. Added `InputBlock` for searching by character name.
- **Options considered:** See the earlier router and catalog URL state entry for the URL-backed search decision.
- **Decision & justification:** Implemented the previously chosen URL-backed search so a shared link can restore the catalog view.
- **Concepts explained:** Submitting a search updates the `search` query parameter, resets `page` to `1`, and loads the matching characters.
- **TODO:** Show an error state when the character detail request fails.
- **Skills used:** /log-decision

## 2026-12-21 — About content and catalog URL parameter refactor

- **Did:** Added a project description, author information with a GitHub profile link, and a link to the RS School React course on the About page. Extracted URL parameter handling from `Catalog` into `useCatalogParams`.
- **Concepts explained:** `useCatalogParams` reads `page` and `search` from the URL, normalizes missing or invalid page values, and resets the page to `1` when a search is submitted.
- **Skills used:** /log-decision

## 2026-12-21 — 404 page and fallback route

- **Did:** Added a `NotFound` page with a clear 404 message and a link back to the catalog. Registered it as the `*` route inside the shared layout.
- **Concepts explained:** React Router renders the wildcard route when the URL does not match any of the defined page routes.
- **Skills used:** /log-decision

## 2026-12-21 — Test scenario priorities

- **Did:** Set the order for the first three test scenarios.
- **Options considered:** Discussed route navigation, pagination, character details, search, and the 404 page across Vitest with React Testing Library and Playwright. See the testing links in `docs/README.md`.
- **Decision & justification:** I will test navigation between pages first, then catalog pagination, and finally opening and closing a character card. The reason for this order remains open.
- **Concepts explained:** Test visible page content and URL changes as a result of user actions.
- **TODO:** Choose how to mock the network and organize the E2E specs. Cover search and the 404 flow in the E2E suite.
- **Skills used:** /test-ideas, /log-decision

## 2026-12-21 — Playwright end-to-end tests

- **Did:** Added four Playwright scenarios in `e2e/example.spec.ts`: moving between catalog pages, opening and closing a character card while keeping page 2 selected, searching from page 2 and returning to page 1, and returning to the catalog from the 404 page.
- **Options considered:** Discussed inline locators and page object helpers during test planning.
- **Decision & justification:** The tests use inline locators and the live API. The reasons for those choices have yet to be recorded.
- **Concepts explained:** The tests check both URL changes and the content a user sees after navigation.
- **Skills used:** /log-decision

## 2026-12-21 — Why these E2E scenarios were chosen

- **Did:** Documented what each of the four Playwright scenarios verifies.
- **Options considered:** See the earlier test scenario priorities and Playwright entries.
- **Decision & justification:** I chose these scenarios because I want to check that the URL matches what the user sees. Playwright lets me verify both in a browser against the built app.
- **Concepts explained:** Next and Previous update the URL and the visible list. Opening a character shows the selected name alongside the list, and closing the card keeps page 2 selected. Searching from page 2 places the query in the URL, resets pagination to page 1, and shows matching results. Opening an unknown URL directly shows the 404 message and a link back to the catalog.
- **TODO:** Record the reasons for using inline locators and the live API.
- **Skills used:** /log-decision

## 2026-12-21 — Global CSS reset and catalog styling

- **Did:** Added a global CSS reset and base styles in `src/styles/index.css` and imported it in `src/main.tsx`. Added SCSS module styles for the app layout, header navigation, character list and details, search controls, pagination, About page, and 404 page.
- **Concepts explained:** The entry-point import applies the CSS reset across all routes. SCSS modules keep page and component classes scoped.
- **Skills used:** /log-decision
