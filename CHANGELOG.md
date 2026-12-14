# Decision log — Weather Dashboard (Task 1)

## 2026-05-09 — Reusable UI and controlled city input

- **Did:** Created reusable `Button` and `Input` components. Connected the city search input to `useState` in `App` so typing updates `inputValue`.
- **Options considered:** No alternatives discussed for this step.
- **Decision & justification:** Extracted `Button` and `Input` as reusable components and used `useState` for the search field, as required by the task.
- **Concepts explained:** A controlled input receives its current value from React state and updates that state through a callback.
- **TODO:** Add the units selector and the search submit flow.
- **Skills used:** /log-decision

## 2026-05-09 — Review of the city search input

- **Did:** Reviewed the current changes. Lint and build passed. The starter heading test failed, and Oxfmt flagged six files.
- **Options considered:** No design options discussed in this review.
- **Decision & justification:** Unresolved (not student's call yet) — awaiting the student's choice of which finding to address first.
- **Concepts explained:** A behavior test should describe what the user can see or do. A controlled input can also have an accessible name.
- **TODO:** Address the review findings for the test, formatting, and input props.
- **Skills used:** /review

## 2026-05-09 — Search form state and submitted search

- **Did:** Stored the city input and selected units in separate `useState` values. The form starts with an empty city and metric units. Clicking Search trims the city, skips empty input, and captures and displays the submitted city and units. Added an Open-Meteo helper that looks up coordinates and requests current temperature and weather code.
- **Options considered:** Separate state values for city and units or one object for both. Compared the callback types and how each approach preserves the other field during an update. See Basic Hooks in `docs/hooks.md`.
- **Decision & justification:** Chose separate `useState` values for the form. The student's reason is still open.
- **Concepts explained:** The form values change as the user edits them. The submitted search captures both values when Search is clicked.
- **TODO:** Connect the submitted search to the weather request through `useEffect`, align the response type with `current`, and display loading, errors, and results.
- **Skills used:** /log-decision
- **Skills used:** /review

## 2026-05-09 — Review of the connected weather search

- **Did:** Reviewed the new search form, weather effect, and result display. Lint passed. Formatting flagged four files. Build and coverage could not be verified in the review environment.
- **Options considered:** No design decisions were made in this review.
- **Decision & justification:** Open — the student has yet to choose which finding to address first.
- **Concepts explained:** The result should identify the submitted city, especially when the form clears the input.
- **TODO:** Verify the search behavior, including the result label and error states, and pass the formatting check.
- **Skills used:** /review

## 2026-05-09 — Details of commit `06d1511`

- **Did:** Added `UnitsSelector` with °C and °F options and moved the Search button from `Input` to `App`. Updated `Input` to report text changes through `changeValue`. Added an `OutputField` placeholder and TypeScript types for the Open-Meteo responses. Search submission captured and displayed the city and units. The Open-Meteo helper was added separately from the submit flow.
- **Options considered:** See the earlier entry on search form state.
- **Decision & justification:** Separate `useState` values were used for the city and units. The student's reason is still open.
- **Concepts explained:** A submitted search captures the form values at the moment of submission.
- **TODO:** At this commit, wiring the weather request to the UI and updating the response type for `current` were still pending.
- **Skills used:** /log-decision

## 2026-05-09 — State for saved locations

- **Did:** Chose the state model for the saved-locations list.
- **Options considered:** `useState` with pure update functions or `useReducer` with actions. Compared how each handles adding, removing, updating one city's status, and testing the update logic in isolation. See Basic Hooks and Advanced Hooks in `docs/hooks.md`.
- **Decision & justification:** I want to use `useReducer` because it lets me keep the rules for adding and removing cities and updating each city's weather in one pure function.
- **Concepts explained:** The reducer updates state from an action. Weather requests run through `useEffect`.
- **TODO:** Define the reducer actions and start with adding and removing saved locations.
- **Skills used:** /log-decision

## 2026-05-09 — Saved-location persistence

- **Did:** Chose how to connect the saved-locations reducer to `localStorage`.
- **Options considered:** Keep the list in `useReducer` and synchronize it through `useLocalStorage`, or let `useLocalStorage` own the list state. See Custom Hooks in `docs/hooks.md`.
- **Decision & justification:** I chose to keep the list in `useReducer` and use `useLocalStorage` for persistence because this separates their responsibilities.
- **Concepts explained:** The reducer stays pure. The hook handles reading and writing storage.
- **TODO:** Restore the saved list on initialization and verify that additions and deletions survive a reload.
- **Skills used:** /log-decision

## 2026-05-09 — Small UI refactor

- **Did:** Simplified the shared `Button` and `Input` components, reused the shared `Units` type in `SearchForm`, made the saved-city check in `App` explicit, and corrected the `CountryItem` folder name.

## 2026-05-09 — Refresh weather for a saved location

- **Did:** Implemented `useLocationRefresh` to request weather for the selected saved location.
- **Decision & justification:** I extracted the refresh logic into a custom hook because it has its own flow. This keeps the logic separate from the JSX, which handles rendering.
- **Verified:** I checked that clicking Refresh sets the status to `loading` and that `useEffect` starts the request. I then tested the flow manually in the browser.
- **Skills used:** /log-decision

## 2026-05-09 — Error Boundary for search results

- **Did:** Added an `ErrorBoundary` around the weather result, a test error button, and a fallback with a Try again button.
- **Options considered:** Wrap the entire dashboard or just the search result. Recover by reloading the page or retrying from the fallback.
- **Decision & justification:** I wrapped the search result because it renders API data and can throw if expected fields are missing. The search form and saved cities remain usable if that block fails.
- **Concepts explained:** The test button triggers a render error. Try again resets `hasError` and re-renders the result block.
- **Verified:** I clicked Trigger test error and saw “Could not display the weather result.” and a Try again button. The search form and saved cities remained accessible.
- **TODO:** Verify that the boundary logs the test error and add a test for the fallback and retry.
- **Skills used:** /log-decision

## 2026-05-09 — Weather dashboard tests and coverage

- **Did:** Added tests for search, saved-location actions and refresh, `useLocalStorage`, the saved-locations reducer, and the Error Boundary fallback and retry.
- **Options considered:** Mock the API module, stub `fetch` with Vitest, or intercept requests with MSW.
- **Decision & justification:** I stubbed `fetch` for predictable responses without a real network. The application still builds the request URL, so I can check that refreshing Batumi sends Batumi's coordinates and `temperature_unit=fahrenheit`. A fixed mock response alone would hide mistakes in those parameters.
- **Concepts explained:** An enabled Refresh button confirms that the user can retry. A successful retry also needs an updated temperature and a cleared error. Valid JSON such as `null` or `{}` can still have the wrong shape, and a TypeScript cast does not validate it at runtime.
- **Verified:** My local V8 report showed 93.83% statements, 85.39% branches, 95.83% functions, and 96.21% lines.
- **TODO:** Test a successful retry after an HTTP 503. Validate restored storage data and test that `null` and `{}` fall back to the initial state.
- **Skills used:** /test-ideas, /review, /log-decision

## 2026-05-09 — Dashboard styles and shared button appearance

- **Did:** Updated the dashboard layout and styled the search form, weather result, and saved-location cards.
- **Options considered:** Reuse the button styles from `SearchForm.module.scss` or move the shared styles into a separate file.
- **Decision & justification:** I reused the styles from `SearchForm.module.scss` because I wanted most buttons in the project to look the same. I did not add responsive layouts in this step because the task did not explicitly require them.
- **Concepts explained:** Several components can share a visual style. Keeping that style in a form-specific module makes those components depend on the form's stylesheet.
- **TODO:** Consider moving the shared button styles into a separate file. Keyboard focus still needs verification.
- **Skills used:** /review, /log-decision
