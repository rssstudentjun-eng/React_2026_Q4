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
