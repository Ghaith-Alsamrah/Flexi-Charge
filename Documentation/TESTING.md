# Testing Strategy

Description of the testing approach for this repo. Explain what types of tests are used and why.

---

## Unit Tests

- Framework: <PyTest, XCTest, JUnit, other>
- Covered: <modules/components tested>
- Coverage target: <XX%>
- Notes: <special setup/mocks, dependencies required>

## Integration Tests

- Purpose: <list connected subsystems>
- Components: <list components/squads>
- Test scenarios: <list integration test cases>
- Notes: <special setup/mocks, dependencies required>


#### Test for the List Component.

Purpose: 
Verify integration between List component, StationsProvider (context), and mocked API responses.

Components: 
List, StationsProvider, Overlay, Window

Test scenarios:

-Renders station list fetched from API
-Displays correct station names and number of available chargers
-Handles mock components correctly (overlay, window)

Notes:

-Uses @testing-library/react and vitest with jsdom environment.
-Mocks are defined for Overlay and Window to simplify the DOM tree.
-Data fetching is stubbed or intercepted through the provider.



## End-to-End Tests

- Performed with: <Stimulator, manual, automated>
- Validates: <user stories or requirements tested>
- Known gaps: <untested/edge cases>
- Notes: <special setup/mocks, dependencies required>

---

## How to Run Tests

```bash
# commands or scripts to run (examples below)
npm run test
npm run test:integration
npm run test:e2e
```
